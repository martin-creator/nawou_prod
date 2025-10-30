<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\Order;
use App\Notifications\OrderPlaced;
use App\Notifications\NewOrderNotification;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Notification;
use Inertia\Inertia;

class OrderController extends Controller
{

    // index
    public function index()
    {
        $orders = Order::with('items.product')->orderBy('created_at', 'desc')->get();
        return Inertia::render('admin/orders', compact('orders'));
    }

    // updateStatus

    public function updateStatus(Request $request, $id)
    {
        $order = Order::findOrFail($request->order_id);
        $order->status = $request->status;
        $order->save();

        return redirect()->back()->with('success', 'Order status updated successfully.');
    }

    /**
     * Delete the specified order.
     */
    public function destroy(Order $order)
    {
        try {
            // Delete order items first
            $order->items()->delete();
            // Then delete the order
            $order->delete();

            return redirect()->back()->with('success', 'Order deleted successfully.');
        } catch (\Exception $e) {
            return redirect()->back()->with('error', 'Failed to delete order: ' . $e->getMessage());
        }
    }
    
}
