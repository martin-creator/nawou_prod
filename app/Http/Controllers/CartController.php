<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Order;
use App\Models\Product;
use App\Notifications\OrderPlaced;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Notification;
use Illuminate\Support\Facades\Auth;

class CartController extends Controller
{
    protected function getOrCreateCart()
    {
        return Cart::getCurrentCart();
    }

    public function index()
    {
        $cart = $this->getOrCreateCart();
        $cartItems = $cart->items()->with('product')->get();
        $cartAmount = $cart->getFormattedTotalAmount();
        
        return inertia('web/cart', [
            'cart' => $cart,
            'items' => $cartItems,
            'cartAmount' => $cartAmount
        ]);
    }

    public function addItem(Request $request)
    {
        $validated = $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity' => 'required|integer|min:1'
        ]);

        $cart = $this->getOrCreateCart();
        $product = Product::findOrFail($validated['product_id']);

        // Check if item already exists in cart
        $cartItem = $cart->items()->where('product_id', $product->id)->first();

        if ($cartItem) {
            // Update quantity if item exists
            $cartItem->quantity += $validated['quantity'];
            $cartItem->save();
        } else {
            // Create new cart item
            $cart->items()->create([
                'product_id' => $product->id,
                'quantity' => $validated['quantity'],
                'unit_price' => $product->price,
                'total_price' => $product->price * $validated['quantity']
            ]);
        }

        $cart->updateTotal();

        return redirect()->back()->with('success', 'Item added to cart successfully');
    }

    public function updateQuantity(Request $request, CartItem $cartItem)
    {        
        $validated = $request->validate([
            'quantity' => 'required|integer|min:1'
        ]);

        $cartItem->quantity = $validated['quantity'];
        $cartItem->save();

        $cartItem->cart->updateTotal();

        return redirect()->to('cart')->with('success', 'Cart item updated successfully');
    }

    public function removeItem(CartItem $cartItem)
    {
        $cart = $cartItem->cart;
        $cartItem->delete();
        $cart->updateTotal();

        return redirect()->back()->with('success', 'Item removed from cart');
    }

    public function clear()
    {
        $cart = $this->getOrCreateCart();
        $cart->items()->delete();
        $cart->updateTotal();

        return redirect()->back()->with('success', 'Cart cleared successfully');
    }

    public function checkout(Request $request)
    {
        $cart = $this->getOrCreateCart();
        
        if ($cart->items->isEmpty()) {
            return redirect()->back()->with('error', 'Your cart is empty');
        }

        $validated = $request->validate([
            'customer_name' => 'required|string|max:255',
            'customer_email' => 'required|email|max:255',
            'customer_phone' => 'required|string|max:20',
            'notes' => 'nullable|string'
        ]);
        

        $cart = Cart::getCurrentCart();
        
        if (!$cart || $cart->items()->count() === 0) {
            return redirect()->back()->with('error', 'Your cart is empty');
        }

        $order = Order::create([
            'order_number' => 'ORD-' . strtoupper(Str::random(10)),
            'name' => $validated['customer_name'],
            'email' => $validated['customer_email'],
            'phone' => $validated['customer_phone'],
            'notes' => $validated['notes'],
            'total_amount' => $cart->total_amount,
            'status' => 'pending'
        ]);

        // Move items from cart to order
        foreach ($cart->items as $cartItem) {
            $order->items()->create([
                'product_id' => $cartItem->product_id,
                'quantity' => $cartItem->quantity,
                'unit_price' => $cartItem->unit_price,
                'total_price' => $cartItem->total_price
            ]);
        }

        // Clear the cart
        $cart->items()->delete();
        $cart->updateTotal();
        $cart->delete();

        // Send order notification
        try {
            Notification::route('mail', $validated['customer_email'])
                ->notify(new OrderPlaced($order));
        } catch (\Exception $e) {
            Log::error('Failed to send order notification: ' . $e->getMessage());
        }

        // Clear cart session
        session()->forget('cart_id');

        return redirect()->back()->with('success', 'Orders placed successfully! Check your email for confirmation.');
    }
}
