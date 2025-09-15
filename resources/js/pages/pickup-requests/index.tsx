import React from 'react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { router } from '@inertiajs/react';
import { Download, CheckCircle, Clock, X } from 'lucide-react';

interface Employee {
    id: number;
    employee_id: string;
    name: string;
    department?: string;
    quota_tier: string;
}

interface VerifiedBy {
    id: number;
    name: string;
}

interface PickupRequest {
    id: number;
    employee_id: number;
    quantity: number;
    month: number;
    year: number;
    status: string;
    requested_at: string;
    verified_at?: string;
    notes?: string;
    employee: Employee;
    verified_by?: VerifiedBy;
}

interface Props {
    pickupRequests: {
        data: PickupRequest[];
        links: Record<string, unknown>;
        meta: Record<string, unknown>;
    };
    [key: string]: unknown;
}

export default function PickupRequestsIndex({ pickupRequests }: Props) {
    const handleDownload = () => {
        window.open(route('pickup-requests.download'), '_blank');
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

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'verified':
                return (
                    <Badge variant="default" className="bg-green-600">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Verified
                    </Badge>
                );
            case 'pending':
                return (
                    <Badge variant="secondary">
                        <Clock className="h-3 w-3 mr-1" />
                        Pending
                    </Badge>
                );
            case 'cancelled':
                return (
                    <Badge variant="destructive">
                        <X className="h-3 w-3 mr-1" />
                        Cancelled
                    </Badge>
                );
            default:
                return <Badge variant="outline">{status}</Badge>;
        }
    };

    return (
        <AppShell>
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">📋 Pickup History</h1>
                        <p className="text-muted-foreground">
                            Complete history of all gallon pickup requests
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" onClick={handleDownload}>
                            <Download className="h-4 w-4" />
                            Export CSV
                        </Button>
                        <Button onClick={() => router.visit(route('pickup-requests.pending'))}>
                            View Pending ({pickupRequests.data.filter(r => r.status === 'pending').length})
                        </Button>
                    </div>
                </div>

                {/* Statistics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <Card>
                        <CardContent className="p-4">
                            <div className="text-2xl font-bold">
                                {pickupRequests.data.filter(r => r.status === 'verified').length}
                            </div>
                            <p className="text-sm text-muted-foreground">Verified Requests</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-4">
                            <div className="text-2xl font-bold">
                                {pickupRequests.data.filter(r => r.status === 'pending').length}
                            </div>
                            <p className="text-sm text-muted-foreground">Pending Requests</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-4">
                            <div className="text-2xl font-bold">
                                {pickupRequests.data.reduce((sum, r) => sum + r.quantity, 0)}
                            </div>
                            <p className="text-sm text-muted-foreground">Total Gallons</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-4">
                            <div className="text-2xl font-bold">
                                {pickupRequests.data.filter(r => r.status === 'cancelled').length}
                            </div>
                            <p className="text-sm text-muted-foreground">Cancelled Requests</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Pickup Requests List */}
                <div className="grid gap-4">
                    {pickupRequests.data.map((request) => (
                        <Card key={request.id}>
                            <CardContent className="p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="font-semibold text-lg">{request.employee.name}</h3>
                                        <p className="text-sm text-muted-foreground">
                                            {request.employee.employee_id} • {request.employee.department || 'N/A'} • {request.employee.quota_tier}
                                        </p>
                                    </div>
                                    {getStatusBadge(request.status)}
                                </div>

                                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
                                    <div>
                                        <p className="text-sm font-medium text-gray-600">Quantity</p>
                                        <p className="font-semibold">{request.quantity} gallons</p>
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-600">Period</p>
                                        <p className="font-semibold">{monthNames[request.month - 1]} {request.year}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-600">Requested</p>
                                        <p className="font-semibold">{formatDate(request.requested_at)}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-600">
                                            {request.status === 'verified' ? 'Verified' : 'Status'}
                                        </p>
                                        <p className="font-semibold">
                                            {request.verified_at ? formatDate(request.verified_at) : '-'}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-600">Verified By</p>
                                        <p className="font-semibold">{request.verified_by?.name || '-'}</p>
                                    </div>
                                </div>

                                {request.notes && (
                                    <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                                        <p className="text-sm font-medium text-gray-600 mb-1">Notes</p>
                                        <p className="text-sm">{request.notes}</p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {pickupRequests.data.length === 0 && (
                    <Card>
                        <CardContent className="text-center py-12">
                            <h3 className="text-lg font-semibold mb-2">No pickup requests found</h3>
                            <p className="text-gray-600">No gallon pickup requests have been made yet.</p>
                        </CardContent>
                    </Card>
                )}
            </div>
        </AppShell>
    );
}