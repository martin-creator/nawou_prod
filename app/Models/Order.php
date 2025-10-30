<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    // fillable fields
    protected $fillable = [
        'order_number',
        'user_id',
        'name',
        'email',
        'phone',
        'total_amount',
        'status',
        'notes'
    ];

    // relationships
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function items()
    {
        return $this->hasMany(OrderItem::class);
    }
    
}
