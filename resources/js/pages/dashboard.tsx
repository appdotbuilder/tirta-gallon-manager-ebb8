import React from 'react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { router } from '@inertiajs/react';
import { Users, ClipboardList, CheckCircle, Download, TrendingUp, Droplets } from 'lucide-react';

export default function Dashboard() {
    return (
        <AppShell>
            <div className="space-y-6">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">🎯 Admin Dashboard</h1>
                    <p className="text-muted-foreground">
                        PT Tirta Investama - Gallon Water Distribution Management
                    </p>
                </div>

                {/* Quick Actions */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => router.visit(route('employees.index'))}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Employee Management
                            </CardTitle>
                            <Users className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">👥</div>
                            <p className="text-xs text-muted-foreground">
                                Manage employee profiles and quotas
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => router.visit(route('pickup-requests.pending'))}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Pending Requests
                            </CardTitle>
                            <ClipboardList className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">⏳</div>
                            <p className="text-xs text-muted-foreground">
                                Review and approve pickup requests
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => router.visit(route('pickup-requests.index'))}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Pickup History
                            </CardTitle>
                            <CheckCircle className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">📋</div>
                            <p className="text-xs text-muted-foreground">
                                View all gallon pickup records
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => router.visit(route('pickup-requests.download'))}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Export Reports
                            </CardTitle>
                            <Download className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">📊</div>
                            <p className="text-xs text-muted-foreground">
                                Download pickup history reports
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Main Features Overview */}
                <div className="grid gap-6 md:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Users className="h-5 w-5" />
                                Employee Management
                            </CardTitle>
                            <CardDescription>
                                Comprehensive employee profile management
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-3">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm">Add new employees</span>
                                    <Badge variant="secondary">✅ Available</Badge>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm">Set quota tiers (G7-G13)</span>
                                    <Badge variant="secondary">✅ Available</Badge>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm">Manage employee status</span>
                                    <Badge variant="secondary">✅ Available</Badge>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm">Department organization</span>
                                    <Badge variant="secondary">✅ Available</Badge>
                                </div>
                            </div>
                            <Button 
                                className="w-full" 
                                onClick={() => router.visit(route('employees.index'))}
                            >
                                Manage Employees
                            </Button>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Droplets className="h-5 w-5" />
                                Pickup Request Management
                            </CardTitle>
                            <CardDescription>
                                Monitor and verify gallon distribution
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-3">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm">Review pending requests</span>
                                    <Badge variant="secondary">✅ Available</Badge>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm">Approve/verify pickups</span>
                                    <Badge variant="secondary">✅ Available</Badge>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm">Track quota usage</span>
                                    <Badge variant="secondary">✅ Available</Badge>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm">Export history reports</span>
                                    <Badge variant="secondary">✅ Available</Badge>
                                </div>
                            </div>
                            <Button 
                                className="w-full" 
                                onClick={() => router.visit(route('pickup-requests.pending'))}
                            >
                                View Pending Requests
                            </Button>
                        </CardContent>
                    </Card>
                </div>

                {/* Quota Tiers Reference */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <TrendingUp className="h-5 w-5" />
                            💼 Monthly Quota Tiers
                        </CardTitle>
                        <CardDescription>
                            Standard gallon allocation by employee tier
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                            {[
                                { tier: 'G7', quota: 24, color: 'bg-blue-500', description: 'Senior Management' },
                                { tier: 'G8', quota: 24, color: 'bg-blue-500', description: 'Management' },
                                { tier: 'G9', quota: 12, color: 'bg-green-500', description: 'Supervisors' },
                                { tier: 'G10', quota: 10, color: 'bg-yellow-500', description: 'Team Leads' },
                                { tier: 'G11', quota: 7, color: 'bg-orange-500', description: 'Senior Staff' },
                                { tier: 'G12', quota: 7, color: 'bg-orange-500', description: 'Staff' },
                                { tier: 'G13', quota: 7, color: 'bg-orange-500', description: 'Junior Staff' },
                            ].map(({ tier, quota, color, description }) => (
                                <div key={tier} className="text-center">
                                    <div className={`${color} text-white p-4 rounded-lg mb-2`}>
                                        <div className="text-lg font-bold">{tier}</div>
                                        <div className="text-sm">{quota} gallons</div>
                                    </div>
                                    <p className="text-xs text-gray-600">{description}</p>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* System Info */}
                <Card>
                    <CardHeader>
                        <CardTitle>🔧 System Information</CardTitle>
                        <CardDescription>
                            Application features and capabilities
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid md:grid-cols-3 gap-6">
                            <div>
                                <h4 className="font-semibold mb-2">📱 Kiosk Features</h4>
                                <ul className="text-sm text-gray-600 space-y-1">
                                    <li>• QR code employee scanning</li>
                                    <li>• Quota checking & history</li>
                                    <li>• Gallon request submission</li>
                                    <li>• Pickup verification</li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-2">👨‍💼 Admin Features</h4>
                                <ul className="text-sm text-gray-600 space-y-1">
                                    <li>• Employee management</li>
                                    <li>• Request approval system</li>
                                    <li>• History tracking</li>
                                    <li>• CSV export reports</li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-2">🛡️ Security</h4>
                                <ul className="text-sm text-gray-600 space-y-1">
                                    <li>• Role-based access control</li>
                                    <li>• Secure authentication</li>
                                    <li>• Audit trail logging</li>
                                    <li>• Data validation</li>
                                </ul>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Quick Access */}
                <div className="text-center">
                    <p className="text-gray-600 mb-4">Quick access to kiosk interface for testing</p>
                    <Button 
                        variant="outline" 
                        onClick={() => router.visit('/')}
                        className="mr-4"
                    >
                        🖥️ View Kiosk Interface
                    </Button>
                </div>
            </div>
        </AppShell>
    );
}