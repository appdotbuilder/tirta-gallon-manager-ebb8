<?php

namespace Database\Factories;

use App\Models\Employee;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\PickupRequest>
 */
class PickupRequestFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $requestedAt = fake()->dateTimeBetween('-3 months', 'now');
        $month = (int) $requestedAt->format('n');
        $year = (int) $requestedAt->format('Y');
        
        return [
            'employee_id' => Employee::factory(),
            'quantity' => fake()->numberBetween(1, 5),
            'month' => $month,
            'year' => $year,
            'status' => fake()->randomElement(['pending', 'verified']),
            'requested_at' => $requestedAt,
            'verified_at' => fake()->boolean(70) ? fake()->dateTimeBetween($requestedAt, 'now') : null,
            'verified_by' => fake()->boolean(70) ? User::factory() : null,
            'notes' => fake()->optional()->sentence(),
        ];
    }

    /**
     * Indicate that the pickup request is pending.
     */
    public function pending(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'pending',
            'verified_at' => null,
            'verified_by' => null,
        ]);
    }

    /**
     * Indicate that the pickup request is verified.
     */
    public function verified(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'verified',
            'verified_at' => fake()->dateTimeBetween($attributes['requested_at'], 'now'),
            'verified_by' => User::factory(),
        ]);
    }

    /**
     * Set a specific month and year.
     */
    public function forMonth(int $month, int $year): static
    {
        return $this->state(fn (array $attributes) => [
            'month' => $month,
            'year' => $year,
            'requested_at' => fake()->dateTimeBetween(
                "{$year}-{$month}-01",
                "{$year}-{$month}-" . date('t', mktime(0, 0, 0, $month, 1, $year))
            ),
        ]);
    }
}