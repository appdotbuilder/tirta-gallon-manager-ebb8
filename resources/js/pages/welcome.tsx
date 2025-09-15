import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { router } from '@inertiajs/react';
import { Droplets, QrCode, CheckCircle, Users, History, Download } from 'lucide-react';

interface Employee {
    id: number;
    employee_id: string;
    name: string;
    email: string;
    department: string;
    quota_tier: string;
    monthly_quota: number;
    status: string;
}

interface PickupHistory {
    id: number;
    quantity: number;
    status: string;
    requested_at: string;
    verified_at?: string;
    notes?: string;
}

interface EmployeeData {
    employee: Employee;
    remainingQuota: number;
    pickupHistory: PickupHistory[];
}

export default function Welcome() {
    const [activeSection, setActiveSection] = useState<'check' | 'request' | 'verify' | null>(null);
    const [employeeId, setEmployeeId] = useState('');
    const [employeeData, setEmployeeData] = useState<EmployeeData | null>(null);
    const [quantity, setQuantity] = useState(1);
    const [notes, setNotes] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleScanEmployee = async () => {
        if (!employeeId.trim()) {
            setError('Please enter employee ID');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const response = await fetch('/employee/scan', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': (document.querySelector('meta[name="csrf-token"]') as HTMLMetaElement)?.content || ''
                },
                body: JSON.stringify({ employee_id: employeeId })
            });

            if (response.ok) {
                const data = await response.json();
                setEmployeeData(data);
                setError('');
            } else {
                const errorData = await response.json();
                setError(errorData.error || 'Employee not found');
                setEmployeeData(null);
            }
        } catch {
            setError('Failed to scan employee. Please try again.');
            setEmployeeData(null);
        } finally {
            setLoading(false);
        }
    };

    const handleRequestPickup = () => {
        if (!employeeData) return;

        router.post('/pickup-requests', {
            employee_id: employeeData.employee.employee_id,
            quantity: quantity,
            notes: notes
        }, {
            preserveState: true,
            onSuccess: () => {
                setSuccess('Pickup request submitted successfully!');
                setEmployeeData(null);
                setEmployeeId('');
                setQuantity(1);
                setNotes('');
                // Refresh employee data
                handleScanEmployee();
            },
            onError: (errors) => {
                setError(Object.values(errors)[0] as string);
            }
        });
    };

    const resetForm = () => {
        setActiveSection(null);
        setEmployeeId('');
        setEmployeeData(null);
        setQuantity(1);
        setNotes('');
        setError('');
        setSuccess('');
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

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50">
            <div className="container mx-auto px-4 py-8">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="flex items-center justify-center mb-4">
                        <Droplets className="h-12 w-12 text-blue-600 mr-3" />
                        <h1 className="text-4xl font-bold text-gray-900">
                            💧 PT Tirta Investama
                        </h1>
                    </div>
                    <p className="text-xl text-gray-600 mb-2">Gallon Water Distribution System</p>
                    <p className="text-lg text-gray-500">Manage your monthly gallon quota with ease</p>
                </div>

                {!activeSection && (
                    <>
                        {/* Main Options */}
                        <div className="grid md:grid-cols-3 gap-8 mb-12">
                            <Card 
                                className="cursor-pointer hover:shadow-lg transition-shadow border-2 hover:border-blue-300"
                                onClick={() => setActiveSection('check')}
                            >
                                <CardHeader className="text-center">
                                    <div className="mx-auto mb-4 p-3 bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center">
                                        <History className="h-8 w-8 text-blue-600" />
                                    </div>
                                    <CardTitle className="text-xl">📊 Check Quota & History</CardTitle>
                                    <CardDescription>
                                        View your remaining monthly quota and pickup history
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="text-center">
                                    <Button className="w-full">
                                        <QrCode className="mr-2 h-4 w-4" />
                                        Scan Employee ID
                                    </Button>
                                </CardContent>
                            </Card>

                            <Card 
                                className="cursor-pointer hover:shadow-lg transition-shadow border-2 hover:border-green-300"
                                onClick={() => setActiveSection('request')}
                            >
                                <CardHeader className="text-center">
                                    <div className="mx-auto mb-4 p-3 bg-green-100 rounded-full w-16 h-16 flex items-center justify-center">
                                        <Droplets className="h-8 w-8 text-green-600" />
                                    </div>
                                    <CardTitle className="text-xl">🚰 Request Gallon</CardTitle>
                                    <CardDescription>
                                        Submit a new gallon pickup request
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="text-center">
                                    <Button className="w-full bg-green-600 hover:bg-green-700">
                                        <QrCode className="mr-2 h-4 w-4" />
                                        Scan Employee ID
                                    </Button>
                                </CardContent>
                            </Card>

                            <Card 
                                className="cursor-pointer hover:shadow-lg transition-shadow border-2 hover:border-purple-300"
                                onClick={() => setActiveSection('verify')}
                            >
                                <CardHeader className="text-center">
                                    <div className="mx-auto mb-4 p-3 bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center">
                                        <CheckCircle className="h-8 w-8 text-purple-600" />
                                    </div>
                                    <CardTitle className="text-xl">✅ Verify Pickup</CardTitle>
                                    <CardDescription>
                                        Confirm your gallon pickup
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="text-center">
                                    <Button className="w-full bg-purple-600 hover:bg-purple-700">
                                        <QrCode className="mr-2 h-4 w-4" />
                                        Scan Verification Code
                                    </Button>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Features Section */}
                        <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
                            <h2 className="text-2xl font-bold text-center mb-8">🌟 System Features</h2>
                            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                                <div className="text-center">
                                    <Users className="mx-auto h-12 w-12 text-blue-600 mb-4" />
                                    <h3 className="font-semibold mb-2">Employee Management</h3>
                                    <p className="text-gray-600 text-sm">Manage employee profiles and quota tiers</p>
                                </div>
                                <div className="text-center">
                                    <Droplets className="mx-auto h-12 w-12 text-green-600 mb-4" />
                                    <h3 className="font-semibold mb-2">Quota Tracking</h3>
                                    <p className="text-gray-600 text-sm">Track monthly gallon quotas by tier (G7-G13)</p>
                                </div>
                                <div className="text-center">
                                    <QrCode className="mx-auto h-12 w-12 text-purple-600 mb-4" />
                                    <h3 className="font-semibold mb-2">QR Code System</h3>
                                    <p className="text-gray-600 text-sm">Easy scanning for employee identification</p>
                                </div>
                                <div className="text-center">
                                    <Download className="mx-auto h-12 w-12 text-orange-600 mb-4" />
                                    <h3 className="font-semibold mb-2">Export Reports</h3>
                                    <p className="text-gray-600 text-sm">Download pickup history and analytics</p>
                                </div>
                            </div>
                        </div>

                        {/* Quota Tiers */}
                        <div className="bg-white rounded-lg shadow-lg p-8">
                            <h2 className="text-2xl font-bold text-center mb-6">💼 Monthly Quota Tiers</h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                                {[
                                    { tier: 'G7', quota: 24, color: 'bg-blue-500' },
                                    { tier: 'G8', quota: 24, color: 'bg-blue-500' },
                                    { tier: 'G9', quota: 12, color: 'bg-green-500' },
                                    { tier: 'G10', quota: 10, color: 'bg-yellow-500' },
                                    { tier: 'G11', quota: 7, color: 'bg-orange-500' },
                                    { tier: 'G12', quota: 7, color: 'bg-orange-500' },
                                    { tier: 'G13', quota: 7, color: 'bg-orange-500' },
                                ].map(({ tier, quota, color }) => (
                                    <div key={tier} className="text-center">
                                        <div className={`${color} text-white p-4 rounded-lg mb-2`}>
                                            <div className="text-lg font-bold">{tier}</div>
                                            <div className="text-sm">{quota} gallons</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Admin Login */}
                        <div className="text-center mt-12">
                            <p className="text-gray-600 mb-4">Admin access for employee management and reports</p>
                            <Button 
                                variant="outline" 
                                onClick={() => window.location.href = '/login'}
                                className="mr-4"
                            >
                                🔐 Admin Login
                            </Button>
                            <Button 
                                variant="outline" 
                                onClick={() => window.location.href = '/register'}
                            >
                                📝 Register Admin Account
                            </Button>
                        </div>
                    </>
                )}

                {/* Employee Scanning Interface */}
                {activeSection && (
                    <div className="max-w-2xl mx-auto">
                        <Card>
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <CardTitle>
                                        {activeSection === 'check' && '📊 Check Quota & History'}
                                        {activeSection === 'request' && '🚰 Request Gallon'}
                                        {activeSection === 'verify' && '✅ Verify Pickup'}
                                    </CardTitle>
                                    <Button variant="outline" onClick={resetForm}>
                                        ← Back
                                    </Button>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                {!employeeData && (
                                    <div className="space-y-4">
                                        <Label htmlFor="employeeId">Employee ID</Label>
                                        <div className="flex gap-2">
                                            <Input
                                                id="employeeId"
                                                value={employeeId}
                                                onChange={(e) => setEmployeeId(e.target.value)}
                                                placeholder="Enter or scan employee ID"
                                                className="flex-1"
                                            />
                                            <Button 
                                                onClick={handleScanEmployee}
                                                disabled={loading}
                                            >
                                                {loading ? 'Scanning...' : 'Scan'}
                                            </Button>
                                        </div>
                                        <p className="text-sm text-gray-500">
                                            📱 Use your device's camera to scan QR code or enter ID manually
                                        </p>
                                    </div>
                                )}

                                {error && (
                                    <div className="bg-red-50 text-red-700 p-4 rounded-lg">
                                        ❌ {error}
                                    </div>
                                )}

                                {success && (
                                    <div className="bg-green-50 text-green-700 p-4 rounded-lg">
                                        ✅ {success}
                                    </div>
                                )}

                                {employeeData && (
                                    <div className="space-y-6">
                                        {/* Employee Info */}
                                        <div className="bg-blue-50 p-4 rounded-lg">
                                            <h3 className="font-semibold text-lg mb-2">👤 Employee Information</h3>
                                            <div className="grid grid-cols-2 gap-4 text-sm">
                                                <div><strong>Name:</strong> {employeeData.employee.name}</div>
                                                <div><strong>ID:</strong> {employeeData.employee.employee_id}</div>
                                                <div><strong>Department:</strong> {employeeData.employee.department || 'N/A'}</div>
                                                <div><strong>Tier:</strong> 
                                                    <Badge variant="secondary" className="ml-2">
                                                        {employeeData.employee.quota_tier}
                                                    </Badge>
                                                </div>
                                                <div><strong>Monthly Quota:</strong> {employeeData.employee.monthly_quota} gallons</div>
                                                <div><strong>Remaining:</strong> 
                                                    <Badge 
                                                        variant={employeeData.remainingQuota > 0 ? "default" : "destructive"}
                                                        className="ml-2"
                                                    >
                                                        {employeeData.remainingQuota} gallons
                                                    </Badge>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Request Form */}
                                        {activeSection === 'request' && (
                                            <div className="space-y-4">
                                                <Label htmlFor="quantity">Number of Gallons</Label>
                                                <Input
                                                    id="quantity"
                                                    type="number"
                                                    min="1"
                                                    max={employeeData.remainingQuota}
                                                    value={quantity}
                                                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                                                />
                                                <Label htmlFor="notes">Notes (optional)</Label>
                                                <Textarea
                                                    id="notes"
                                                    value={notes}
                                                    onChange={(e) => setNotes(e.target.value)}
                                                    placeholder="Add any additional notes..."
                                                />
                                                <Button 
                                                    onClick={handleRequestPickup}
                                                    className="w-full"
                                                    disabled={quantity > employeeData.remainingQuota || quantity < 1}
                                                >
                                                    Submit Request ({quantity} gallons)
                                                </Button>
                                                {quantity > employeeData.remainingQuota && (
                                                    <p className="text-red-600 text-sm">
                                                        ⚠️ Requested quantity exceeds remaining quota
                                                    </p>
                                                )}
                                            </div>
                                        )}

                                        {/* Pickup History */}
                                        {(activeSection === 'check' || activeSection === 'verify') && (
                                            <div>
                                                <h3 className="font-semibold text-lg mb-4">📋 Recent Pickup History</h3>
                                                {employeeData.pickupHistory.length > 0 ? (
                                                    <div className="space-y-2">
                                                        {employeeData.pickupHistory.slice(0, 5).map((pickup) => (
                                                            <div key={pickup.id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                                                                <div>
                                                                    <span className="font-medium">{pickup.quantity} gallons</span>
                                                                    <span className="text-gray-500 text-sm ml-2">
                                                                        {formatDate(pickup.requested_at)}
                                                                    </span>
                                                                </div>
                                                                <Badge 
                                                                    variant={
                                                                        pickup.status === 'verified' ? 'default' : 
                                                                        pickup.status === 'pending' ? 'secondary' : 'destructive'
                                                                    }
                                                                >
                                                                    {pickup.status}
                                                                </Badge>
                                                            </div>
                                                        ))}
                                                    </div>
                                                ) : (
                                                    <p className="text-gray-500">No pickup history found for this month.</p>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                )}
            </div>
        </div>
    );
}