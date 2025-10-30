<?php

namespace App\Notifications;

use App\Models\Order;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class OrderPlaced extends Notification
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
        return (new MailMessage)
            ->subject('Order Confirmation - ' . $this->order->order_number)
            ->greeting('Thank you for your order!')
            ->line('We have received your order and are processing it.')
            ->line('Order Details:')
            ->line('Order Number: ' . $this->order->order_number)
            ->line('Total Amount: UGX ' . number_format($this->order->total_amount, 2))
            ->line('Order Items:')
            ->lines($this->getOrderItemsList())
            ->line('We will process your order shortly.');
    }

    /**
     * Get the array representation of the notification.
     *
     * @return array<string, mixed>
     */
    /**
     * Get the order items formatted as a list.
     *
     * @return array
     */
    protected function getOrderItemsList(): array
    {
        $items = [];
        foreach ($this->order->items as $item) {
            $items[] = "{$item->product->title} (x{$item->quantity}) @ UGX " . 
                      number_format($item->unit_price, 2) . " = UGX " . 
                      number_format($item->total_price, 2);
        }
        return $items;
    }

    public function toArray(object $notifiable): array
    {
        return [
            'order_id' => $this->order->id,
            'order_number' => $this->order->order_number
        ];
    }
}
