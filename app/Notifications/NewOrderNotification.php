<?php

namespace App\Notifications;

use App\Models\Order;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class NewOrderNotification extends Notification implements ShouldQueue
{
    use Queueable;

    /**
     * Create a new notification instance.
     */
    public function __construct(
        protected Order $order
    ) {}

    /**
     * Get the notification's delivery channels.
     *
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return ['mail'];
    }

    /**
     * Get the mail representation of the notification.
     */
    public function toMail(object $notifiable): MailMessage
    {
        $message = (new MailMessage)
            ->subject('New Order Received - ' . $this->order->order_number)
            ->greeting('Hello!')
            ->line('A new order has been placed.')
            ->line('Order Details:')
            ->line('Order Number: ' . $this->order->order_number)
            ->line('Customer Name: ' . $this->order->name)
            ->line('Customer Email: ' . $this->order->email)
            ->line('Customer Phone: ' . $this->order->phone)
            ->line('Total Amount: UGX ' . number_format($this->order->total_amount, 2));

        // Add order items details
        $message->line('Order Items:');
        foreach ($this->order->items as $item) {
            $message->line("- {$item->product->title} (x{$item->quantity}) @ UGX " . number_format($item->unit_price, 2) . " = UGX " . number_format($item->total_price, 2));
        }

        if ($this->order->notes) {
            $message->line('Customer Notes: ' . $this->order->notes);
        }

        return $message;
    }

    /**
     * Get the array representation of the notification.
     *
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return [
            'order_id' => $this->order->id,
            'order_number' => $this->order->order_number,
            'total_amount' => $this->order->total_amount,
        ];
    }
}