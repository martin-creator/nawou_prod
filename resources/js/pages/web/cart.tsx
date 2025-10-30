import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { TitleBanner } from '@/components/web/title-banner';
import WebLayout from '@/layouts/web/web-layout';
import { Head, useForm } from '@inertiajs/react';
import { LucideShoppingCart } from 'lucide-react';
import React from 'react';
import { toast } from 'sonner';

interface CartItem {
    id: number;
    quantity: number;
    unit_price: number;
    subtotal: number;
    product: {
        id: number;
        title: string;
        image: string;
        price: number;
        stock_quantity: number;
    };
}

interface Cart {
    id: number;
    total_amount: number;
    items: CartItem[];
}

interface Props {
    cart: Cart;
    items: CartItem[];
    cartAmount: string;
}

export default function Cart({ cart, items, cartAmount }: Props) {
    const [isCheckoutOpen, setIsCheckoutOpen] = React.useState(false);

    const { data, setData, post, processing, errors } = useForm({
        customer_name: '',
        customer_email: '',
        customer_phone: '',
        notes: '',
    });

    const updateForm = useForm();
    const removeForm = useForm();

    const handleQuantityUpdate = (item: CartItem, quantity: number) => {
        if (quantity < 1) return;

        if (quantity > item.product.stock_quantity) {
            toast.error(`Sorry, only ${item.product.stock_quantity} items available in stock.`);
            return;
        }

        try {
            updateForm.post(route('cart.update', item.id), {
                preserveScroll: true,
                onError: (errors) => {
                    for (const key in errors) {
                        toast.error(`${key} error`, {
                            description: errors[key],
                            closeButton: true,
                            className: 'capitalize',
                        });
                    }
                },
            });
        } catch (error) {
            toast.error('An unexpected error occurred. Please try again.');
        }
    };

    const handleRemoveItem = (itemId: number) => {
        if (confirm('Are you sure you want to remove this item?')) {
            removeForm.delete(route('cart.remove', itemId), {
                onSuccess: () => {
                    toast.success('The item has been removed from your cart.');
                },
                onError: (errors) => {
                    for (const key in errors) {
                        toast.error(`${key} error`, {
                            description: errors[key],
                            closeButton: true,
                            className: 'capitalize',
                        });
                    }
                },
            });
        }
    };

    const handleCheckout = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('cart.checkout'), {
            onSuccess: () => {
                setIsCheckoutOpen(false);
                toast.success("Thank you for your order! We'll be in touch soon.");
            },
            onError: (errors) => {
                for (const key in errors) {
                    toast.error(`${key} error`, {
                        description: errors[key],
                        closeButton: true,
                        className: 'capitalize',
                    });
                }
            },
        });
    };

    const handleClearCart = () => {
        if (confirm('Are you sure you want to clear your cart?')) {
            post(route('cart.clear'), {
                onSuccess: () => {
                    toast.success('All items have been removed from your cart.');
                },
                onError: (errors) => {
                    for (const key in errors) {
                        toast.error(`${key} error`, {
                            description: errors[key],
                            closeButton: true,
                            className: 'capitalize',
                        });
                    }
                },
            });
        }
    };

    const calculateSubtotal = (items: CartItem[]): number => {
        return items.reduce((total, item) => total + (item.quantity * item.unit_price), 0);
    };

    

    return (
        <WebLayout>
            <Head title="Shopping Cart" />
            <TitleBanner title="Your Shopping Cart" />

            <div className="mx-auto w-full max-w-6xl px-4 py-10">
                {items.length === 0 ? (
                    <div className="border-primary flex flex-col items-center justify-center rounded-lg border border-dashed py-16 text-center">
                        <LucideShoppingCart className="text-primary mb-4 h-14 w-14" />
                        <h2 className="text-xl font-semibold text-gray-700">Your cart is empty</h2>
                        <p className="mt-2 text-gray-500">Looks like you haven’t added anything yet.</p>
                        
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                        {/* Left side: Cart Items */}
                        <div className="space-y-4 md:col-span-2">
                            {items.map((item) => (
                                <Card key={item.id} className="p-0 shadow-none transition-shadow">
                                    <CardContent className="flex items-center gap-4 p-4">
                                        <img
                                            src={item.product.image}
                                            alt={item.product.title}
                                            className="h-24 w-24 flex-shrink-0 rounded-lg object-cover ring-1 ring-gray-200"
                                        />
                                        <div className="flex flex-grow flex-col justify-between">
                                            <h3 className="text-lg font-semibold">{item.product.title}</h3>
                                            <div className="space-y-1">
                                                <p className="text-sm text-gray-500">UGX {item.unit_price.toLocaleString()} each</p>
                                                <p className="text-sm font-medium">
                                                    Subtotal: UGX {(item.quantity * item.unit_price).toLocaleString()}
                                                </p>
                                                <p className="text-xs text-gray-500">{item.product.stock_quantity} items in stock</p>
                                            </div>

                                            <div className="mt-3 flex items-center gap-2">
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    disabled={item.quantity <= 1 || updateForm.processing}
                                                    onClick={() => {
                                                        let qty = item.quantity - 1;
                                                        updateForm.setData({ quantity: qty });
                                                        handleQuantityUpdate(item, qty);
                                                    }}
                                                >
                                                    −
                                                </Button>
                                                <span className="w-8 text-center font-medium">{item.quantity}</span>
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    disabled={updateForm.processing}
                                                    onClick={() => {
                                                        let qty = item.quantity + 1;
                                                        updateForm.setData({ quantity: qty });
                                                        handleQuantityUpdate(item, qty);
                                                    }}
                                                >
                                                    +
                                                </Button>
                                            </div>
                                        </div>

                                        <div className="flex flex-col items-end justify-between">
                                            <span className="text-lg font-semibold text-gray-800">
                                                UGX {(item.quantity * item.unit_price)?.toLocaleString()}
                                            </span>
                                            <Button variant="link" size="sm" onClick={() => handleRemoveItem(item.id)}>
                                                Remove
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>

                        {/* Right side: Order Summary */}
                        <div>
                            <Card className="p-0 shadow-none">
                                <CardContent className="p-6">
                                    <h3 className="mb-6 text-xl font-semibold">Order Summary</h3>

                                    <div className="space-y-2 text-sm">
                                        <div className="flex justify-between text-gray-700">
                                            <span>Subtotal</span>
                                            <span>UGX {calculateSubtotal(items).toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between text-gray-500">
                                            <span>Shipping</span>
                                            <span>Will be shared.</span>
                                        </div>
                                        <hr className="my-3" />
                                        <div className="flex justify-between font-semibold text-gray-800">
                                            <span>Total</span>
                                            <span>UGX {calculateSubtotal(items).toLocaleString()}</span>
                                        </div>
                                    </div>

                                    <Dialog open={isCheckoutOpen} onOpenChange={setIsCheckoutOpen}>
                                        <DialogTrigger asChild>
                                            <Button className="mt-6 w-full">Proceed to Checkout</Button>
                                        </DialogTrigger>

                                        <DialogContent className="max-w-md">
                                            <DialogHeader>
                                                <DialogTitle className="text-lg font-semibold">Checkout</DialogTitle>
                                            </DialogHeader>

                                            <form onSubmit={handleCheckout} className="space-y-4">
                                                <div>
                                                    <Label htmlFor="customer_name">Full Name</Label>
                                                    <Input
                                                        id="customer_name"
                                                        value={data.customer_name}
                                                        onChange={(e) => setData('customer_name', e.target.value)}
                                                    />
                                                    {errors.customer_name && <p className="text-sm text-red-600">{errors.customer_name}</p>}
                                                </div>

                                                <div>
                                                    <Label htmlFor="customer_email">Email</Label>
                                                    <Input
                                                        id="customer_email"
                                                        type="email"
                                                        value={data.customer_email}
                                                        onChange={(e) => setData('customer_email', e.target.value)}
                                                    />
                                                    {errors.customer_email && <p className="text-sm text-red-600">{errors.customer_email}</p>}
                                                </div>

                                                <div>
                                                    <Label htmlFor="customer_phone">Phone</Label>
                                                    <Input
                                                        id="customer_phone"
                                                        value={data.customer_phone}
                                                        onChange={(e) => setData('customer_phone', e.target.value)}
                                                    />
                                                    {errors.customer_phone && <p className="text-sm text-red-600">{errors.customer_phone}</p>}
                                                </div>

                                                <div>
                                                    <Label htmlFor="notes">Notes (optional)</Label>
                                                    <Textarea id="notes" value={data.notes} onChange={(e) => setData('notes', e.target.value)} />
                                                </div>

                                                <Button type="submit" className="w-full" disabled={processing}>
                                                    {processing ? 'Processing...' : 'Place Order'}
                                                </Button>
                                            </form>
                                        </DialogContent>
                                    </Dialog>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                )}
            </div>
        </WebLayout>
    );
}
