import { DataTable } from '@/components/data-table';
import EmptyState from '@/components/empty-state';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogFooter, DialogTitle } from '@/components/ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Deferred, Head, useForm, usePage } from '@inertiajs/react';
import { format } from 'date-fns';
import { Eye, MoreHorizontal, PlusCircle, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

type Order = {
    id: number;
    order_number: string;
    name: string;
    email: string;
    phone: string;
    total_amount: number;
    status: 'pending' | 'processing' | 'completed' | 'cancelled';
    notes: string;
    created_at: string;
    updated_at: string;
    items: OrderItem[];
};

type OrderItem = {
    id: number;
    product: {
        title: string;
        price: number;
    };
    quantity: number;
    unit_price: number;
    total_price: number;
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/panel',
    },
    {
        title: 'Orders',
        href: '/orders',
    },
];

const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    processing: 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
};

export default function Orders() {
    const { orders } = usePage<{ orders: Order[] }>().props;
    const { post, delete: destroy, processing, data, setData } = useForm({
        status: '',
        order_id: '',
    });
    const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
    const [orderToDelete, setOrderToDelete] = useState<Order | null>(null);
    const [viewingOrder, setViewingOrder] = useState<Order | null>(null);
    const [detailsOpen, setDetailsOpen] = useState(false);

    const handleStatusChange = (order: Order, status: 'pending' | 'contacted' | 'completed' | 'cancelled') => {
        console.log('Changing status for order', order.id, 'to', status);
        setData('status', status);
        setData('order_id', order.id.toString());

        // validate and submit the form
        if (data.status && data.order_id) {
            post(route('orders.updateStatus', order?.id), {
                onSuccess: () => {
                    toast.success('Order status updated successfully!');
                },
                onError: (errors) => {
                    for (const key in errors) {
                        toast.error(`${key} error`, {
                            description: errors[key],
                            closeButton: true,
                            className: 'Capitalize',
                        });
                    }
                },
            });
        } else {
            toast.error('Failed to update order status. Please try again.');
        }
    };

    const columns = [
        {
            accessorKey: 'order_number',
            header: () => <div className="text-left">Order ID</div>,
            cell: ({ row }: { row: { original: Order } }) => {
                return <div className="font-medium">#{row.original.order_number}</div>;
            },
        },
        {
            accessorKey: 'name',
            header: () => <div className="text-left">Customer</div>,
            cell: ({ row }: { row: { original: Order } }) => {
                const order = row.original;
                return (
                    <div>
                        <div className="font-medium">{order.name}</div>
                        <div className="text-sm text-gray-500">{order.email}</div>
                        <div className="text-sm text-gray-500">{order.phone}</div>
                    </div>
                );
            },
        },
        {
            accessorKey: 'total_amount',
            header: () => <div className="text-left">Total</div>,
            cell: ({ row }: { row: { original: Order } }) => {
                return <div className="font-medium">UGX {row.original.total_amount.toLocaleString()}</div>;
            },
        },
        {
            accessorKey: 'status',
            header: () => <div className="text-left">Status</div>,
            cell: ({ row }: { row: { original: Order } }) => {
                const order = row.original;
                return (
                    <Select
                        value={order.status}
                        size="sm"
                        onValueChange={(value) => {
                            handleStatusChange(order, value);
                        }}
                    >
                        <SelectTrigger size="sm" className={`w-[130px] ${statusColors[order.status]}`}>
                            <SelectValue size="sm" placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                            {['pending', 'contacted', 'completed', 'cancelled'].map((status) => (
                                <SelectItem key={status} value={status}>
                                    {status.charAt(0).toUpperCase() + status.slice(1)}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                );
            },
        },
        {
            accessorKey: 'created_at',
            header: () => <div className="text-left">Date</div>,
            cell: ({ row }: { row: { original: Order } }) => {
                return <div>{format(new Date(row.original.created_at), 'PPp')}</div>;
            },
        },
        {
            id: 'actions',
            cell: ({ row }: { row: { original: Order } }) => {
                const order = row.original;
                return (
                    <DropdownMenu>
                        <TooltipProvider>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" className="h-8 w-8 p-0">
                                            <span className="sr-only">Open menu</span>
                                            <MoreHorizontal className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p>Actions</p>
                                </TooltipContent>
                            </Tooltip>
                        </TooltipProvider>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem
                                onClick={() => {
                                    setViewingOrder(order);
                                    setDetailsOpen(true);
                                }}
                            >
                                <Eye className="h-4 w-4 mr-2" />
                                View Details
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem disabled={order.status !== 'cancelled'}
                                onClick={() => {
                                    setOrderToDelete(order);
                                    setDeleteConfirmOpen(true);
                                }}
                                className="text-red-600"
                            >
                                <Trash2 className="h-4 w-4 mr-2 text-red-600" />
                                Delete Order
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                );
            },
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Manage Orders" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <Deferred data={'orders'} fallback={'Loading...'}>
                    {orders?.length > 0 ? (
                        <DataTable
                            columns={columns}
                            data={orders}
                            searchableColumn="order_number"
                            placeholder="Search order number..."
                            type="Orders"
                        />
                    ) : (
                        <EmptyState icon={<PlusCircle />} message="No orders found." actions={null} />
                    )}
                </Deferred>
            </div>

            <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
                {viewingOrder && (
                    <DialogContent className="sm:max-w-[625px]">
                        <DialogTitle>Order Details - #{viewingOrder.order_number}</DialogTitle>
                        <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <h3 className="font-medium">Customer Details</h3>
                                    <p>{viewingOrder.name}</p>
                                    <p>{viewingOrder.email}</p>
                                    <p>{viewingOrder.phone}</p>
                                </div>
                                <div>
                                    <h3 className="font-medium">Order Summary</h3>
                                    <p>
                                        Status:{' '}
                                        <span className={`rounded-sm px-2 py-1 text-xs font-medium uppercase ${statusColors[viewingOrder.status]}`}>
                                            {viewingOrder.status}
                                        </span>
                                    </p>
                                    <p>Total: UGX {viewingOrder.total_amount.toLocaleString()}</p>
                                    <p>Date: {format(new Date(viewingOrder.created_at), 'PPp')}</p>
                                </div>
                            </div>

                            <div className="mt-4">
                                <h3 className="mb-2 font-medium">Order Items</h3>
                                <table className="min-w-full">
                                    <thead>
                                        <tr className="border-b">
                                            <th className="py-2 text-left">Product</th>
                                            <th className="py-2 text-right">Quantity</th>
                                            <th className="py-2 text-right">Unit Price</th>
                                            <th className="py-2 text-right">Total</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {viewingOrder.items.map((item) => (
                                            <tr key={item.id} className="border-b">
                                                <td className="py-2">{item.product.title}</td>
                                                <td className="py-2 text-right">{item.quantity}</td>
                                                <td className="py-2 text-right">UGX {item.unit_price.toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
                                                <td className="py-2 text-right">UGX {item.total_price.toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                    <tfoot>
                                        <tr>
                                            <td colSpan={3} className="py-2 text-right font-medium">
                                                Total:
                                            </td>
                                            <td className="py-2 text-right font-medium">UGX {viewingOrder.total_amount.toLocaleString()}</td>
                                        </tr>
                                    </tfoot>
                                </table>
                            </div>

                            {viewingOrder.notes && (
                                <div className="mt-4">
                                    <h3 className="mb-2 font-medium">Notes</h3>
                                    <p className="text-gray-600">{viewingOrder.notes}</p>
                                </div>
                            )}
                        </div>
                        <DialogFooter>
                            <Button onClick={() => setDetailsOpen(false)}>Close</Button>
                        </DialogFooter>
                    </DialogContent>
                )}
            </Dialog>

            <AlertDialog open={deleteConfirmOpen} onOpenChange={setDeleteConfirmOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This will permanently delete the order. This action cannot be undone.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={() => {
                                if (!orderToDelete) return;
                                
                                destroy(route('orders.destroy', orderToDelete.id), {
                                    onSuccess: () => {
                                        toast.success('Order deleted successfully');
                                        setDeleteConfirmOpen(false);
                                        setOrderToDelete(null);
                                    },
                                    onError: () => {
                                        toast.error('Failed to delete order');
                                    },
                                });
                            }}
                            className="bg-red-600 hover:bg-red-700"
                        >
                            Delete
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </AppLayout>
    );
}
