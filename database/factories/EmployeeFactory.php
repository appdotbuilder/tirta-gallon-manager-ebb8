<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Employee>
 */
class EmployeeFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $quotaTiers = ['G7', 'G8', 'G9', 'G10', 'G11', 'G12', 'G13'];
        $tier = fake()->randomElement($quotaTiers);
        
        return [
            'employee_id' => 'EMP' . fake()->unique()->numberBetween(1000, 9999),
            'name' => fake()->name(),
            'email' => fake()->unique()->safeEmail(),
            'phone' => fake()->phoneNumber(),
            'department' => fake()->randomElement(['Production', 'Quality Control', 'Logistics', 'Administration', 'Sales']),
            'quota_tier' => $tier,
            'monthly_quota' => \App\Models\Employee::$quotaTiers[$tier],
            'status' => fake()->randomElement(['active', 'inactive']),
        ];
    }

    /**
     * Indicate that the employee is active.
     */
    public function active(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'active',
        ]);
    }

    /**
     * Indicate that the employee is inactive.
     */
    public function inactive(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'inactive',
        ]);
    }

    /**
     * Set a specific quota tier.
     */
    public function tier(string $tier): static
    {
        return $this->state(fn (array $attributes) => [
            'quota_tier' => $tier,
            'monthly_quota' => \App\Models\Employee::$quotaTiers[$tier] ?? 7,
        ]);
    }
}