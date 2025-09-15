<?php

namespace App\Http\Controllers;

use App\Models\Employee;
use Illuminate\Http\Request;

class QrScanController extends Controller
{
    /**
     * Handle QR code scanning to get employee data.
     */
    public function store(Request $request)
    {
        $request->validate([
            'employee_id' => 'required|string'
        ]);

        $employee = Employee::where('employee_id', $request->employee_id)
            ->active()
            ->first();

        if (!$employee) {
            return response()->json([
                'error' => 'Employee not found or inactive'
            ], 404);
        }

        $currentMonth = now()->month;
        $currentYear = now()->year;

        return response()->json([
            'employee' => $employee,
            'remainingQuota' => $employee->getRemainingQuota($currentMonth, $currentYear),
            'pickupHistory' => $employee->getPickupHistory($currentMonth, $currentYear),
        ]);
    }
}