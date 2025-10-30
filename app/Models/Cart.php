<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Str;

class Cart extends Model
{
    protected $fillable = [
        'session_id',
        'user_id',
        'cart_id',
        'total_amount',
        'expires_at'
    ];

    protected $casts = [
        'total_amount' => 'decimal:2',
        'expires_at' => 'datetime'
    ];

    public static function generateCartId(): string
    {
        return Str::uuid()->toString();
    }

    public static function getCurrentCart()
    {
        $sessionId = session()->getId();
        $userId = auth()->check() ? auth()->id() : null;
        $cartId = session('cart_id');

        // Try to find existing cart
        $cart = static::where(function ($query) use ($sessionId, $userId, $cartId) {
            if ($cartId) {
                $query->where('cart_id', $cartId);
            } else {
                $query->where('session_id', $sessionId);
                if ($userId) {
                    $query->orWhere('user_id', $userId);
                }
            }
        })->first();

        // Create new cart if none exists
        if (!$cart) {
            $cart = static::create([
                'cart_id' => static::generateCartId(),
                'session_id' => $sessionId,
                'user_id' => $userId,
                'total_amount' => 0,
                'expires_at' => now()->addWeek()
            ]);

            session(['cart_id' => $cart->cart_id]);
        }

        return $cart;
    }

    public function items(): HasMany
    {
        return $this->hasMany(CartItem::class);
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function updateTotal(): void
    {
        $this->total_amount = $this->items->sum('total_price');
        $this->save();
    }

    public function isEmpty(): bool
    {
        return $this->items()->count() === 0;
    }

    public function itemCount(): int
    {
        return $this->items()->sum('quantity');
    }

    public function hasItem($productId): bool
    {
        return $this->items()->where('product_id', $productId)->exists();
    }

    // get cart total amount formatted
    public function getFormattedTotalAmount(): string
    {
        // get all items total price multiplied by quantity
        $total = $this->items->sum(function ($item) {
            return $item->total_price;
        });

        return number_format($total, 2);
    }
}