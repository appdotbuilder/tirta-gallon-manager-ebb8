<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * App\Models\Employee
 *
 * @property int $id
 * @property string $employee_id
 * @property string $name
 * @property string $email
 * @property string|null $phone
 * @property string|null $department
 * @property string $quota_tier
 * @property int $monthly_quota
 * @property string $status
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\PickupRequest> $pickupRequests
 * @property-read int|null $pickup_requests_count
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|Employee newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|Employee newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|Employee query()
 * @method static \Illuminate\Database\Eloquent\Builder|Employee whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Employee whereDepartment($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Employee whereEmail($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Employee whereEmployeeId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Employee whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Employee whereMonthlyQuota($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Employee whereName($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Employee wherePhone($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Employee whereQuotaTier($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Employee whereStatus($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Employee whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Employee active()
 * @method static \Database\Factories\EmployeeFactory factory($count = null, $state = [])
 * 
 * @mixin \Eloquent
 */
class Employee extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'employee_id',
        'name',
        'email',
        'phone',
        'department',
        'quota_tier',
        'monthly_quota',
        'status',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Quota tier mapping.
     *
     * @var array<string, int>
     */
    public static array $quotaTiers = [
        'G7' => 24,
        'G8' => 24,
        'G9' => 12,
        'G10' => 10,
        'G11' => 7,
        'G12' => 7,
        'G13' => 7,
    ];

    /**
     * Boot the model.
     */
    protected static function boot()
    {
        parent::boot();

        static::creating(function ($employee) {
            $employee->monthly_quota = self::$quotaTiers[$employee->quota_tier] ?? 7;
        });

        static::updating(function ($employee) {
            if ($employee->isDirty('quota_tier')) {
                $employee->monthly_quota = self::$quotaTiers[$employee->quota_tier] ?? 7;
            }
        });
    }

    /**
     * Get the pickup requests for the employee.
     */
    public function pickupRequests(): HasMany
    {
        return $this->hasMany(PickupRequest::class);
    }

    /**
     * Scope a query to only include active employees.
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeActive($query)
    {
        return $query->where('status', 'active');
    }

    /**
     * Get remaining quota for a specific month/year.
     *
     * @param int $month
     * @param int $year
     * @return int
     */
    public function getRemainingQuota(int $month, int $year): int
    {
        $usedQuota = $this->pickupRequests()
            ->where('month', $month)
            ->where('year', $year)
            ->where('status', 'verified')
            ->sum('quantity');

        return max(0, $this->monthly_quota - $usedQuota);
    }

    /**
     * Get pickup history for a specific month/year.
     *
     * @param int $month
     * @param int $year
     * @return \Illuminate\Database\Eloquent\Collection
     */
    public function getPickupHistory(int $month = null, int $year = null)
    {
        $query = $this->pickupRequests()->with('verifiedBy');

        if ($month && $year) {
            $query->where('month', $month)->where('year', $year);
        }

        return $query->orderBy('requested_at', 'desc')->get();
    }
}