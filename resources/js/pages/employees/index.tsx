import React from 'react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { router } from '@inertiajs/react';
import { Plus, Edit, Trash2, Eye } from 'lucide-react';

interface Employee {
    id: number;
    employee_id: string;
    name: string;
    email: string;
    department?: string;
    quota_tier: string;
    monthly_quota: number;
    status: string;
    pickup_requests_count?: number;
    created_at: string;
    [key: string]: unknown;
}

interface Props {
    employees: {
        data: Employee[];
        links: Record<string, unknown>;
        meta: Record<string, unknown>;
    };
    [key: string]: unknown;
}

export default function EmployeeIndex({ employees }: Props) {
    const handleDelete = (employee: Employee) => {
        if (confirm(`Are you sure you want to delete ${employee.name}?`)) {
            router.delete(route('employees.destroy', employee.id));
        }
    };

    return (
        <AppShell>
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">👥 Employee Management</h1>
                        <p className="text-muted-foreground">
                            Manage employee profiles and gallon quotas
                        </p>
                    </div>
                    <Button onClick={() => router.visit(route('employees.create'))}>
                        <Plus className="h-4 w-4" />
                        Add Employee
                    </Button>
                </div>

                <div className="grid gap-6">
                    {employees.data.map((employee) => (
                        <Card key={employee.id}>
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <div>
                                        <CardTitle className="text-xl">{employee.name}</CardTitle>
                                        <CardDescription>
                                            ID: {employee.employee_id} • {employee.email}
                                        </CardDescription>
                                        {employee.department && (
                                            <p className="text-sm text-gray-600 mt-1">
                                                Department: {employee.department}
                                            </p>
                                        )}
                                    </div>
                                    <div className="flex gap-2">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => router.visit(route('employees.show', employee.id))}
                                        >
                                            <Eye className="h-4 w-4" />
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => router.visit(route('employees.edit', employee.id))}
                                        >
                                            <Edit className="h-4 w-4" />
                                        </Button>
                                        <Button
                                            variant="destructive"
                                            size="sm"
                                            onClick={() => handleDelete(employee)}
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="flex justify-between items-center">
                                    <div className="flex gap-4">
                                        <div>
                                            <span className="text-sm font-medium">Quota Tier:</span>
                                            <Badge variant="secondary" className="ml-2">
                                                {employee.quota_tier}
                                            </Badge>
                                        </div>
                                        <div>
                                            <span className="text-sm font-medium">Monthly Quota:</span>
                                            <Badge variant="default" className="ml-2">
                                                {employee.monthly_quota} gallons
                                            </Badge>
                                        </div>
                                        <div>
                                            <span className="text-sm font-medium">Status:</span>
                                            <Badge 
                                                variant={employee.status === 'active' ? 'default' : 'secondary'}
                                                className="ml-2"
                                            >
                                                {employee.status}
                                            </Badge>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm text-gray-600">
                                            Total Requests: {employee.pickup_requests_count || 0}
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            Added: {new Date(employee.created_at).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {employees.data.length === 0 && (
                    <Card>
                        <CardContent className="text-center py-12">
                            <h3 className="text-lg font-semibold mb-2">No employees found</h3>
                            <p className="text-gray-600 mb-4">Get started by adding your first employee.</p>
                            <Button onClick={() => router.visit(route('employees.create'))}>
                                <Plus className="h-4 w-4" />
                                Add Employee
                            </Button>
                        </CardContent>
                    </Card>
                )}

                {/* Pagination could be added here if needed */}
            </div>
        </AppShell>
    );
}