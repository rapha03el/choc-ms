<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Transaction extends Model
{
    use HasFactory;

    protected $fillable = [
        'type',
        'category',
        'amount',
        'payment_method',
        'transaction_date',
        'description',
        'status',
        'void_reason',
        'recorded_by',
    ];

    // Relationship to the user who recorded it
    public function user()
    {
        return $this->belongsTo(User::class, 'recorded_by');
    }
}