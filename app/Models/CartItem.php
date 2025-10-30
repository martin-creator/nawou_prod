<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CartItem extends Model
{
    // fillable fields
    protected $fillable = [
        'cart_id',
        'product_id',
        'quantity',
        'unit_price',
        'total_price'
    ];

    // relationships
    public function cart()
    {
        return $this->belongsTo(Cart::class);
    }
    public function product()
    {
        return $this->belongsTo(Product::class);
    }

    /**
     * Calculate and return the subtotal for this cart item
     */
    public function getSubtotalAttribute()
    {
        return $this->quantity * $this->unit_price;
    }

    /**
     * Update the total price based on quantity and unit price
     */
    public function updateTotalPrice()
    {
        $this->total_price = $this->subtotal;
        $this->save();
    }
}
