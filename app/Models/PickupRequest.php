<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * App\Models\PickupRequest
 *
 * @property int $id
 * @property int $employee_id
 * @property int $quantity
 * @property int $month
 * @property int $year
 * @property string $status
 * @property \Illuminate\Support\Carbon $requested_at
 * @property \Illuminate\Support\Carbon|null $verified_at
 * @property int|null $verified_by
 * @property string|null $notes
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * @property-read \App\Models\Employee $employee
 * @property-read \App\Models\User|null $verifiedBy
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|PickupRequest newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|PickupRequest newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|PickupRequest query()
 * @method static \Illuminate\Database\Eloquent\Builder|PickupRequest whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PickupRequest whereEmployeeId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PickupRequest whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PickupRequest whereMonth($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PickupRequest whereNotes($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PickupRequest whereQuantity($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PickupRequest whereRequestedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PickupRequest whereStatus($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PickupRequest whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PickupRequest whereVerifiedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PickupRequest whereVerifiedBy($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PickupRequest whereYear($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PickupRequest pending()
 * @method static \Illuminate\Database\Eloquent\Builder|PickupRequest verified()
 * @method static \Database\Factories\PickupRequestFactory factory($count = null, $state = [])
 * 
 * @mixin \Eloquent
 */
class PickupRequest extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'employee_id',
        'quantity',
        'month',
        'year',
        'status',
        'requested_at',
        'verified_at',
        'verified_by',
        'notes',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'requested_at' => 'datetime',
        'verified_at' => 'datetime',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the employee that made the pickup request.
     */
    public function employee(): BelongsTo
    {
        return $this->belongsTo(Employee::class);
    }

    /**
     * Get the user who verified the pickup request.
     */
    public function verifiedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'verified_by');
    }

    /**
     * Scope a query to only include pending requests.
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopePending($query)
    {
        return $query->where('status', 'pending');
    }

    /**
     * Scope a query to only include verified requests.
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeVerified($query)
    {
        return $query->where('status', 'verified');
    }

    /**
     * Mark the pickup request as verified.
     *
     * @param int $verifiedBy
     * @return void
     */
    public function markAsVerified(int $verifiedBy): void
    {
        $this->update([
            'status' => 'verified',
            'verified_at' => now(),
            'verified_by' => $verifiedBy,
        ]);
    }
}