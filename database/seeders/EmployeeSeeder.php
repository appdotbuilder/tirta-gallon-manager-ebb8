<?php

namespace Database\Seeders;

use App\Models\Employee;
use App\Models\PickupRequest;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class EmployeeSeeder extends Seeder
{
    /**
     * Run the database seeder.
     */
    public function run(): void
    {
        // Create sample employees with different tiers
        $employees = [
            [
                'employee_id' => 'EMP001',
                'name' => 'Ahmad Sutrisno',
                'email' => 'ahmad.sutrisno@tirtainvestama.com',
                'phone' => '081234567890',
                'department' => 'Production',
                'quota_tier' => 'G7',
                'status' => 'active',
            ],
            [
                'employee_id' => 'EMP002', 
                'name' => 'Siti Nurhaliza',
                'email' => 'siti.nurhaliza@tirtainvestama.com',
                'phone' => '081234567891',
                'department' => 'Quality Control',
                'quota_tier' => 'G8',
                'status' => 'active',
            ],
            [
                'employee_id' => 'EMP003',
                'name' => 'Budi Hartono',
                'email' => 'budi.hartono@tirtainvestama.com', 
                'phone' => '081234567892',
                'department' => 'Logistics',
                'quota_tier' => 'G9',
                'status' => 'active',
            ],
            [
                'employee_id' => 'EMP004',
                'name' => 'Dewi Kusumawati',
                'email' => 'dewi.kusumawati@tirtainvestama.com',
                'phone' => '081234567893', 
                'department' => 'Administration',
                'quota_tier' => 'G10',
                'status' => 'active',
            ],
            [
                'employee_id' => 'EMP005',
                'name' => 'Rudi Setiawan',
                'email' => 'rudi.setiawan@tirtainvestama.com',
                'phone' => '081234567894',
                'department' => 'Sales',
                'quota_tier' => 'G11',
                'status' => 'active',
            ],
            [
                'employee_id' => 'EMP006',
                'name' => 'Ika Pratiwi',
                'email' => 'ika.pratiwi@tirtainvestama.com',
                'phone' => '081234567895',
                'department' => 'Sales',
                'quota_tier' => 'G12',
                'status' => 'active',
            ],
            [
                'employee_id' => 'EMP007',
                'name' => 'Joko Widodo',
                'email' => 'joko.widodo@tirtainvestama.com',
                'phone' => '081234567896', 
                'department' => 'Production',
                'quota_tier' => 'G13',
                'status' => 'active',
            ],
            [
                'employee_id' => 'EMP008',
                'name' => 'Maya Sari',
                'email' => 'maya.sari@tirtainvestama.com',
                'phone' => '081234567897',
                'department' => 'Administration',
                'quota_tier' => 'G11',
                'status' => 'inactive',
            ],
        ];

        foreach ($employees as $employeeData) {
            $employee = Employee::create($employeeData);
            
            // Create some sample pickup requests for each employee
            if ($employee->status === 'active') {
                // Create requests for current month
                $currentMonth = now()->month;
                $currentYear = now()->year;
                
                // Create 1-3 random pickup requests
                $requestCount = random_int(1, 3);
                
                for ($i = 0; $i < $requestCount; $i++) {
                    $maxQuantity = min(5, $employee->monthly_quota);
                    $quantity = random_int(1, $maxQuantity);
                    
                    $requestedAt = now()->subDays(random_int(1, 15));
                    
                    $status = fake()->randomElement(['pending', 'verified', 'verified', 'verified']); // More verified than pending
                    
                    PickupRequest::create([
                        'employee_id' => $employee->id,
                        'quantity' => $quantity,
                        'month' => $currentMonth,
                        'year' => $currentYear,
                        'status' => $status,
                        'requested_at' => $requestedAt,
                        'verified_at' => $status === 'verified' ? $requestedAt->addHours(random_int(1, 48)) : null,
                        'verified_by' => $status === 'verified' ? 1 : null, // Assuming admin user ID is 1
                        'notes' => fake()->optional(0.3)->sentence(),
                    ]);
                }
                
                // Create some requests for previous month
                $prevMonth = now()->subMonth();
                $prevRequestCount = random_int(2, 4);
                
                for ($i = 0; $i < $prevRequestCount; $i++) {
                    $maxQuantity = min(5, $employee->monthly_quota);
                    $quantity = random_int(1, $maxQuantity);
                    
                    $requestedAt = $prevMonth->addDays(random_int(1, 25));
                    
                    PickupRequest::create([
                        'employee_id' => $employee->id,
                        'quantity' => $quantity,
                        'month' => $prevMonth->month,
                        'year' => $prevMonth->year,
                        'status' => 'verified',
                        'requested_at' => $requestedAt,
                        'verified_at' => $requestedAt->addHours(random_int(1, 72)),
                        'verified_by' => 1,
                        'notes' => fake()->optional(0.2)->sentence(),
                    ]);
                }
            }
        }
    }
}