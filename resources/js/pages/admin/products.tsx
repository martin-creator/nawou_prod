import { DataTable } from '@/components/data-table';
import EmptyState from '@/components/empty-state';
import { AlertDialogFooter, AlertDialogHeader } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Dialog, DialogContent, DialogFooter, DialogTitle } from '@/components/ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Deferred, Head, useForm, usePage } from '@inertiajs/react';
import { Edit2, ExternalLink, Loader2, LoaderCircle, MoreHorizontal, PlusCircle, Trash2 } from 'lucide-react';
import { FormEventHandler, useState } from 'react';
import { toast } from 'sonner';

type Product = {
    id: number;
    title: string;
    description: string;
    price: number;
    image: string | null;
    created_at: string;
    updated_at: string;
}

type ProductFormData = {
    title: string;
    description: string;
    price: string;
    image: File | null;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/panel',
    },
    {
        title: 'Products',
        href: '/products',
    },
];

export default function Products() {
    const { products } = usePage<{ products: Product[] }>().props;

    const {
        data,
        setData,
        post,
        processing,
        reset,
        patch,
        delete: deleteMe,
    } = useForm<ProductFormData>({
        title: '',
        description: '',
        price: '',
        image: null,
    });

    const [modalOpen, setModalOpen] = useState(false);
    const [confirm, setConfirm] = useState(false);
    const [toDelete, setToDelete] = useState<Product | null>(null);
    const [editing, setEditing] = useState<number | null>(null);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        if (editing) {
            post(route('products.update', { id: editing }), {
                onSuccess: () => {
                    toast.success(`Product updated successfully!`);
                    setModalOpen(false);
                    reset();
                },
                onError: (errors) => {
                    for (const key in errors) {
                        toast.error(`${key} error`, { description: errors[key], closeButton: true, className: 'capitalize' });
                    }
                },
                onFinish: () => {
                    setToDelete(null);
                    setEditing(null);
                },
            });
        } else if (toDelete) {
            deleteMe(route('products.destroy', { id: toDelete?.id }), {
                onSuccess: () => {
                    toast.success(`Product deleted successfully!`);
                    setModalOpen(false);
                    reset();
                    setConfirm(false);
                },
                onError: (errors) => {
                    for (const key in errors) {
                        toast.error(`${key} error`, { description: errors[key], closeButton: true, className: 'capitalize' });
                    }
                },
                onFinish: () => {
                    setToDelete(null);
                    setEditing(null);
                },
            });
        } else {
            post(route('products.index'), {
                onSuccess: () => {
                    toast.success('Saved!', {
                        description: `Product has been saved successfully.`,
                        closeButton: true,
                    });
                    setModalOpen(false);
                    reset();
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

    const columns = [
        {
            accessorKey: 'id',
            header: () => <div className="text-center">#</div>,
            cell: ({ row }: { row: { index: number } }) => {
                return <div className="text-center font-medium">{row.index + 1}.</div>;
            },
        },
        {
            accessorKey: 'name',
            header: () => <div className="text-left">Name</div>,
            cell: ({ row }: { row: { original: Product } }) => {
                return (
                    <div className="flex cursor-pointer items-center gap-2">
                        {row.original.image ? <img src={row.original?.image} alt="" className="h-10 w-10 rounded-lg object-cover" /> : <></>}
                        <div className="text-left font-medium">{row.original.title}</div>
                    </div>
                );
            },
        },
        {
            accessorKey: 'description',
            header: () => <div className="text-left">Description</div>,
            cell: ({ row }: { row: { getValue: (key: string) => string } }) => {
                return (
                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <div className="cursor-pointer truncate text-left">{row.getValue('description')?.substring(0, 50)}</div>
                            </TooltipTrigger>
                            <TooltipContent className="max-h-[250px] overflow-auto p-3">
                                <p>{row.getValue('description')}</p>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                );
            },
        },
        {
            accessorKey: 'price',
            header: () => <div className="text-left">Price</div>,
            cell: ({ row }: { row: { getValue: (key: string) => number } }) => {
                return <div className="text-left font-medium">{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'UGX' }).format(row.getValue('price'))}</div>;
            },
        },
        
        {
            accessorKey: 'updated_at',
            header: () => <div className="text-left">Last Updated</div>,
            cell: ({ row }: { row: { original: Product } }) => {
                return <div className="text-left font-medium">{new Date(row.original.updated_at).toLocaleString()}</div>;
            },
        },
        {
            id: 'actions',
            enableHiding: true,
            cell: ({ row }: { row: { original: Product } }) => {
                return (
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" className="h-5 w-8 p-0">
                                <span className="sr-only">Open menu</span>
                                <MoreHorizontal />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem
                                onClick={() => {
                                    setData({
                                        title: row.original.title,
                                        description: row.original.description,
                                        price: row.original.price.toString(),
                                        image: null
                                    });
                                    setEditing(row.original.id);
                                    setModalOpen(true);
                                }}
                            >
                                <Edit2 />
                                Edit
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                                onClick={() => {
                                    setToDelete(row.original);
                                    setConfirm(true);
                                }}
                            >
                                <Trash2 />
                                Delete
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                );
            },
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Products" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <Deferred data={'products'} fallback={'Loading...'}>
                    {products?.length > 0 ? (
                        <DataTable
                            columns={columns}
                            data={products}
                            searchableColumn="name"
                            placeholder="Search product name..."
                            type="Products"
                            actions={
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => {
                                        setModalOpen(true);
                                    }}
                                >
                                    <PlusCircle /> Create
                                </Button>
                            }
                        />
                    ) : (
                        <EmptyState
                            icon={<PlusCircle />}
                            actions={
                                <Button variant="outline" onClick={() => setModalOpen(true)}>
                                    <PlusCircle /> Create New
                                </Button>
                            }
                        />
                    )}
                </Deferred>
            </div>

            <Dialog
                open={modalOpen}
                onOpenChange={(state: boolean) => {
                    setModalOpen(state);
                    if (state == false) {
                        reset();
                        setEditing(null);
                    }
                }}
            >
                <DialogContent>
                    <DialogTitle>{editing ? 'Edit' : 'Add'} Product</DialogTitle>
                    <form onSubmit={submit} className="space-y-4">
                        <div>
                            <Label className="capitalize">Name</Label>
                            <Input type="text" disabled={processing} value={data.title} onChange={(e) => setData('title', e.target.value)} required />
                        </div>

                        <div>
                            <Label className="capitalize">Description</Label>
                            <Textarea
                                disabled={processing}
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                required
                            />
                        </div>

                        <div>
                            <Label className="capitalize">Price (UGX)</Label>
                            <Input 
                                type="number" 
                                disabled={processing} 
                                value={data.price} 
                                onChange={(e) => setData('price', e.target.value)} 
                                required 
                                min="0"
                                step="1000"
                            />
                        </div>

                        <div>
                            <Label className="capitalize">Product Image {editing?'(Replace)':""}</Label>
                            <Input 
                                type="file" 
                                disabled={processing} 
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                    const files = e.target.files;
                                    if (files) {
                                        setData('image', files[0]);
                                    }
                                }}
                                accept="image/*" 
                                required={!editing}
                            />
                        </div>
                        
                        <DialogFooter>
                            <Button type="submit" disabled={processing}>
                                {processing && <LoaderCircle className="h-4 w-4 animate-spin" />}
                                Submit
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* delete confirm */}
            <AlertDialog open={confirm} onOpenChange={setConfirm}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>
                            Delete "<b>{toDelete?.title}</b>"?
                        </AlertDialogTitle>
                        <AlertDialogDescription>This will delete the product and all related data. Continue?</AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <Button variant="destructive" disabled={processing} onClick={submit}>
                            {processing && <Loader2 className="animate-spin" />}
                            Delete
                        </Button>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </AppLayout>
    );
}
