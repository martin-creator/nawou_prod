<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $fillable = [
        'title',
        'image',
        'price',
        'description',
        'stock_quantity'
    ];

    /**
     * Check if the requested quantity is available in stock
     */
    public function hasAvailableStock(int $quantity): bool
    {
        return $this->stock_quantity >= $quantity;
    }

    /**
     * Decrease stock quantity
     */
    public function decreaseStock(int $quantity): bool
    {
        if (!$this->hasAvailableStock($quantity)) {
            return false;
        }

        $this->stock_quantity -= $quantity;
        $this->save();
        return true;
    }

    /**
     * Increase stock quantity (for returns or cart removals)
     */
    public function increaseStock(int $quantity): void
    {
        $this->stock_quantity += $quantity;
        $this->save();
    }
}
