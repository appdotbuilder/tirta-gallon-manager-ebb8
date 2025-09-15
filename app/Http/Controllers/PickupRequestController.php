<?php

namespace App\Http\Controllers;

use App\Http\Requests\StorePickupRequestRequest;
use App\Models\Employee;
use App\Models\PickupRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class PickupRequestController extends Controller
{
    /**
     * Display a listing of pickup requests.
     */
    public function index(Request $request)
    {
        $query = PickupRequest::with(['employee', 'verifiedBy']);
        
        // Handle pending filter
        if ($request->get('pending')) {
            $query->pending();
        }
        
        $pickupRequests = $query->latest('requested_at')->paginate(15);
        
        // If requesting pending specifically, use pending template
        if ($request->get('pending')) {
            return Inertia::render('pickup-requests/pending', [
                'pendingRequests' => $pickupRequests
            ]);
        }

        return Inertia::render('pickup-requests/index', [
            'pickupRequests' => $pickupRequests
        ]);
    }



    /**
     * Store a newly created pickup request.
     */
    public function store(StorePickupRequestRequest $request)
    {
        $employee = Employee::where('employee_id', $request->employee_id)
            ->active()
            ->firstOrFail();

        $currentMonth = now()->month;
        $currentYear = now()->year;
        
        $remainingQuota = $employee->getRemainingQuota($currentMonth, $currentYear);
        
        if ($request->quantity > $remainingQuota) {
            return back()->withErrors([
                'quantity' => 'Requested quantity exceeds remaining quota.'
            ]);
        }

        $pickupRequest = PickupRequest::create([
            'employee_id' => $employee->id,
            'quantity' => $request->quantity,
            'month' => $currentMonth,
            'year' => $currentYear,
            'status' => 'pending',
            'requested_at' => now(),
            'notes' => $request->notes,
        ]);

        return back()->with('success', 'Pickup request submitted successfully. Waiting for admin verification.');
    }

    /**
     * Show the form for creating a new pickup request.
     */
    public function create()
    {
        //
    }

    /**
     * Display the specified pickup request.
     */
    public function show(Request $request)
    {
        // This method handles CSV download
        $query = PickupRequest::with(['employee', 'verifiedBy']);

        // Add filters if provided
        if ($request->month && $request->year) {
            $query->where('month', $request->month)
                  ->where('year', $request->year);
        }

        if ($request->status) {
            $query->where('status', $request->status);
        }

        $pickupRequests = $query->orderBy('requested_at', 'desc')->get();

        $filename = 'pickup_history_' . now()->format('Y_m_d_His') . '.csv';
        
        $headers = [
            'Content-type' => 'text/csv',
            'Content-Disposition' => "attachment; filename={$filename}",
            'Pragma' => 'no-cache',
            'Cache-Control' => 'must-revalidate, post-check=0, pre-check=0',
            'Expires' => '0'
        ];

        $callback = function() use ($pickupRequests) {
            $file = fopen('php://output', 'w');
            
            // CSV headers
            fputcsv($file, [
                'Employee ID',
                'Employee Name',
                'Department',
                'Quota Tier',
                'Quantity',
                'Month',
                'Year',
                'Status',
                'Requested At',
                'Verified At',
                'Verified By',
                'Notes'
            ]);

            foreach ($pickupRequests as $request) {
                fputcsv($file, [
                    $request->employee->employee_id,
                    $request->employee->name,
                    $request->employee->department ?? 'N/A',
                    $request->employee->quota_tier,
                    $request->quantity,
                    $request->month,
                    $request->year,
                    ucfirst($request->status),
                    $request->requested_at->format('Y-m-d H:i:s'),
                    $request->verified_at?->format('Y-m-d H:i:s') ?? 'N/A',
                    $request->verifiedBy->name ?? 'N/A',
                    $request->notes ?? 'N/A'
                ]);
            }

            fclose($file);
        };

        return response()->stream($callback, 200, $headers);
    }

    /**
     * Update the specified pickup request in storage.
     */
    public function update(Request $request, PickupRequest $pickupRequest)
    {
        $request->validate([
            'notes' => 'nullable|string|max:500'
        ]);

        if ($pickupRequest->status !== 'pending') {
            return back()->withErrors([
                'error' => 'This pickup request has already been processed.'
            ]);
        }

        $pickupRequest->markAsVerified(Auth::id());
        
        if ($request->notes) {
            $pickupRequest->update(['notes' => $request->notes]);
        }

        return back()->with('success', 'Pickup request verified successfully.');
    }

    /**
     * Remove the specified pickup request from storage.
     */
    public function destroy(PickupRequest $pickupRequest)
    {
        if ($pickupRequest->status !== 'pending') {
            return back()->withErrors([
                'error' => 'This pickup request has already been processed.'
            ]);
        }

        $pickupRequest->update(['status' => 'cancelled']);

        return back()->with('success', 'Pickup request cancelled successfully.');
    }
}