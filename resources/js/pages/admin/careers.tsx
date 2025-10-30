import { DataTable } from '@/components/data-table';
import EmptyState from '@/components/empty-state';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogFooter, DialogTitle } from '@/components/ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Deferred, Head, useForm, usePage } from '@inertiajs/react';
import { format } from 'date-fns';
import { Edit2, Loader2, MoreHorizontal, PlusCircle, Trash2 } from 'lucide-react';
import { FormEventHandler, useState } from 'react';
import { toast } from 'sonner';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/panel' },
    { title: 'Careers', href: '/panel/careers' },
];

interface Career {
    id: number;
    title: string;
    description: string;
    requirements: string;
    how_to_apply: string;
    thumbnail_image?: string;
    attachment_file?: string;
    status: 'active' | 'inactive';
    deadline: string;
}

export default function Careers() {
    const { careers } = usePage<{ careers: Career[] }>().props;

    const {
        data,
        setData,
        post,
        patch,
        delete: deleteMe,
        processing,
        reset,
    } = useForm({
        title: '',
        description: '',
        requirements: '',
        how_to_apply: '',
        thumbnail_image: null as File | null,
        attachment_file: null as File | null,
        status: 'active' as const,
        deadline: '',
    });

    const [modalOpen, setModalOpen] = useState(false);
    const [confirm, setConfirm] = useState(false);
    const [toDelete, setToDelete] = useState<Career | null>(null);
    const [editing, setEditing] = useState<number | null>(null);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        if (editing) {
            patch(route('careers', { id: editing }), {
                onSuccess: () => {
                    toast.success('Career posting updated successfully!');
                    setModalOpen(false);
                    reset();
                    setEditing(null);
                },
                onError: (errors: Record<string, string>) => {
                    for (const key in errors) {
                        toast.error(`${key} error`, { description: errors[key], closeButton: true, className: 'capitalize' });
                    }
                },
            });
        } else if (toDelete) {
            deleteMe(route('careers', { id: toDelete.id }), {
                onSuccess: () => {
                    toast.success('Career posting deleted successfully!');
                    setConfirm(false);
                    reset();
                },
                onError: (errors: Record<string, string>) => {
                    for (const key in errors) {
                        toast.error(`${key} error`, { description: errors[key], closeButton: true, className: 'capitalize' });
                    }
                },
                onFinish: () => {
                    setToDelete(null);
                },
            });
        } else {
            post(route('careers'), {
                onSuccess: () => {
                    toast.success('Career posting created successfully!');
                    setModalOpen(false);
                    reset();
                },
                onError: (errors: Record<string, string>) => {
                    for (const key in errors) {
                        toast.error(`${key} error`, { description: errors[key], closeButton: true, className: 'capitalize' });
                    }
                },
            });
        }
    };

    const columns = [
        {
            accessorKey: 'id',
            header: () => <div className="text-center">#</div>,
            cell: ({ row }: { row: any }) => {
                return <div className="text-center font-medium">{row.index + 1}.</div>;
            },
        },
        {
            accessorKey: 'title',
            header: () => <div className="text-left">Title</div>,
            cell: ({ row }: { row: any }) => {
                return (
                    <div className="flex cursor-pointer items-center gap-2">
                        {row.original?.thumbnail_image && <img src={row.original.thumbnail_image} alt="" className="h-10 w-10 rounded-lg" />}
                        <div className="text-left font-medium">{row.getValue('title')}</div>
                    </div>
                );
            },
        },
        {
            accessorKey: 'description',
            header: () => <div className="text-left">Description</div>,
            cell: ({ row }: { row: any }) => {
                return (
                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <div className="cursor-pointer truncate text-left">{row.getValue('description')?.substring(0, 50)}...</div>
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
            accessorKey: 'status',
            header: () => <div className="text-left">Status</div>,
            cell: ({ row }: { row: any }) => {
                return (
                    <div className={`text-left ${row.getValue('status') === 'active' ? 'text-green-600' : 'text-red-600'}`}>
                        {row.getValue('status')}
                    </div>
                );
            },
        },
        {
            accessorKey: 'deadline',
            header: () => <div className="text-left">Deadline</div>,
            cell: ({ row }: { row: any }) => {
                return <div className="text-left">{format(new Date(row.getValue('deadline')), 'PPP')}</div>;
            },
        },
        {
            id: 'actions',
            cell: ({ row }: { row: any }) => {
                const career = row.original as Career;
                return (
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem
                                onClick={() => {
                                    setData({
                                        title: career.title,
                                        description: career.description,
                                        requirements: career.requirements,
                                        how_to_apply: career.how_to_apply,
                                        thumbnail_image: null,
                                        attachment_file: null,
                                        status: career.status,
                                        deadline: format(new Date(career.deadline), 'yyyy-MM-dd'),
                                    });
                                    setEditing(career.id);
                                    setModalOpen(true);
                                }}
                            >
                                <Edit2 className="mr-2 h-4 w-4" />
                                Edit
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                                onClick={() => {
                                    setToDelete(career);
                                    setConfirm(true);
                                }}
                                className="text-red-600"
                            >
                                <Trash2 className="mr-2 h-4 w-4" />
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
            <Head title="Careers" />

            <div className="flex flex-col gap-4 p-4">
                <Deferred data="careers" fallback="Loading...">
                    {careers?.length > 0 ? (
                        <DataTable
                            columns={columns}
                            data={careers}
                            searchableColumn="title"
                            placeholder="Search title..."
                            type="careers"
                            actions={
                                <Button variant="outline" size="sm" onClick={() => setModalOpen(true)}>
                                    <PlusCircle className="mr-2 h-4 w-4" /> Create
                                </Button>
                            }
                        />
                    ) : (
                        <EmptyState
                            title="No careers found"
                            description="Get started by creating a new career posting."
                            actions={
                                <Button variant="outline" onClick={() => setModalOpen(true)}>
                                    <PlusCircle className="mr-2 h-4 w-4" />
                                    Add Career
                                </Button>
                            }
                        />
                    )}
                </Deferred>
            </div>

            {/* Modal for Adding/Editing Career */}
            <Dialog
                open={modalOpen}
                onOpenChange={(state) => {
                    setModalOpen(state);
                    if (!state) {
                        reset();
                        setEditing(null);
                    }
                }}
            >
                <DialogContent>
                    <DialogTitle>{editing ? 'Edit Career' : 'Add Career'}</DialogTitle>
                    <form onSubmit={submit} className="space-y-4">
                        <div className="grid gap-4">
                            <div>
                                <Label htmlFor="title">Title</Label>
                                <Input id="title" value={data.title} onChange={(e) => setData('title', e.target.value)} required />
                            </div>

                            <div>
                                <Label htmlFor="description">Description</Label>
                                <Textarea
                                    id="description"
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    rows={4}
                                    required
                                />
                            </div>

                            <div>
                                <Label htmlFor="requirements">Requirements</Label>
                                <Textarea
                                    id="requirements"
                                    value={data.requirements}
                                    onChange={(e) => setData('requirements', e.target.value)}
                                    rows={4}
                                    required
                                />
                            </div>

                            <div>
                                <Label htmlFor="how_to_apply">How to Apply</Label>
                                <Textarea
                                    id="how_to_apply"
                                    value={data.how_to_apply}
                                    onChange={(e) => setData('how_to_apply', e.target.value)}
                                    rows={4}
                                    required
                                />
                            </div>

                            <div className="flex items-center gap-2">
                                <div className="w-full">
                                    <Label htmlFor="status">Status</Label>
                                    <Select value={data.status} onValueChange={(value) => setData('status', value as 'active' | 'inactive')}>
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="active">Active</SelectItem>
                                            <SelectItem value="inactive">Inactive</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="w-full">
                                    <Label htmlFor="deadline">Application Deadline</Label>
                                    <Input
                                        id="deadline"
                                        type="date"
                                        value={data.deadline}
                                        onChange={(e) => setData('deadline', e.target.value)}
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        <DialogFooter>
                            <Button type="submit" disabled={processing}>
                                {processing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                {editing ? 'Update' : 'Create'}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* Delete Confirmation Dialog */}
            <AlertDialog open={confirm} onOpenChange={setConfirm}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Delete "{toDelete?.title}"?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete the career posting and all related data.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={submit} className="bg-red-600 hover:bg-red-700">
                            {processing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Delete
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </AppLayout>
    );
}
