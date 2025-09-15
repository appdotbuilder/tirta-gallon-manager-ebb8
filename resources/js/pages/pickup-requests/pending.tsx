import React from 'react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useForm } from '@inertiajs/react';
import { CheckCircle, X, Clock } from 'lucide-react';

interface Employee {
    id: number;
    employee_id: string;
    name: string;
    department?: string;
    quota_tier: string;
}

interface PickupRequest {
    id: number;
    employee_id: number;
    quantity: number;
    month: number;
    year: number;
    status: string;
    requested_at: string;
    notes?: string;
    employee: Employee;
}

interface Props {
    pendingRequests: {
        data: PickupRequest[];
        links: Record<string, unknown>;
        meta: Record<string, unknown>;
    };
    [key: string]: unknown;
}

export default function PendingPickupRequests({ pendingRequests }: Props) {

    return (
        <AppShell>
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">⏳ Pending Pickup Requests</h1>
                    <p className="text-muted-foreground">
                        Review and approve employee gallon pickup requests
                    </p>
                </div>

                <div className="grid gap-6">
                    {pendingRequests.data.map((request) => (
                        <PickupRequestCard key={request.id} request={request} />
                    ))}
                </div>

                {pendingRequests.data.length === 0 && (
                    <Card>
                        <CardContent className="text-center py-12">
                            <Clock className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                            <h3 className="text-lg font-semibold mb-2">No pending requests</h3>
                            <p className="text-gray-600">All pickup requests have been processed.</p>
                        </CardContent>
                    </Card>
                )}
            </div>
        </AppShell>
    );
}

function PickupRequestCard({ request }: { request: PickupRequest }) {
    const { data, setData, patch, processing } = useForm({
        notes: ''
    });

    const handleVerify = () => {
        patch(route('pickup-requests.verify', request.id), {
            preserveScroll: true,
            onSuccess: () => {
                setData('notes', '');
            }
        });
    };

    const handleCancel = () => {
        if (confirm('Are you sure you want to cancel this pickup request?')) {
            patch(route('pickup-requests.cancel', request.id), {
                preserveScroll: true
            });
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];

    return (
        <Card>
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="text-xl">
                            {request.employee.name}
                        </CardTitle>
                        <CardDescription>
                            ID: {request.employee.employee_id} • {request.employee.department || 'N/A'}
                        </CardDescription>
                    </div>
                    <Badge variant="secondary">
                        {request.employee.quota_tier}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent className="space-y-6">
                {/* Request Details */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-lg">
                    <div>
                        <p className="text-sm font-medium text-gray-600">Quantity</p>
                        <p className="text-lg font-bold">{request.quantity} gallons</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-600">Period</p>
                        <p className="text-lg font-bold">{monthNames[request.month - 1]} {request.year}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-600">Requested</p>
                        <p className="text-lg font-bold">{formatDate(request.requested_at)}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-600">Status</p>
                        <Badge variant="secondary">
                            <Clock className="h-3 w-3 mr-1" />
                            Pending
                        </Badge>
                    </div>
                </div>

                {/* Employee Notes */}
                {request.notes && (
                    <div>
                        <Label className="text-sm font-medium text-gray-600">Employee Notes</Label>
                        <p className="mt-1 p-3 bg-blue-50 rounded-lg text-sm">{request.notes}</p>
                    </div>
                )}

                {/* Admin Notes */}
                <div className="space-y-2">
                    <Label htmlFor={`notes-${request.id}`}>Admin Notes (optional)</Label>
                    <Textarea
                        id={`notes-${request.id}`}
                        value={data.notes}
                        onChange={(e) => setData('notes', e.target.value)}
                        placeholder="Add verification notes or comments..."
                        className="min-h-[80px]"
                    />
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4">
                    <Button
                        onClick={handleVerify}
                        disabled={processing}
                        className="flex-1 bg-green-600 hover:bg-green-700"
                    >
                        <CheckCircle className="h-4 w-4 mr-2" />
                        {processing ? 'Verifying...' : 'Verify Pickup'}
                    </Button>
                    <Button
                        onClick={handleCancel}
                        disabled={processing}
                        variant="destructive"
                        className="flex-1"
                    >
                        <X className="h-4 w-4 mr-2" />
                        Cancel Request
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}