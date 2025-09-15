<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Create admin user
        User::factory()->create([
            'name' => 'PT Tirta Investama Admin',
            'email' => 'admin@tirtainvestama.com',
        ]);

        // Create sample employees and pickup requests
        $this->call(EmployeeSeeder::class);
    }
}
