import { DataTable } from '@/components/data-table';
import { NotificationForm } from '@/components/notification-form';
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
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Switch } from '@/components/ui/switch';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem } from '@/types';
import { Head, router } from '@inertiajs/react';
import { ColumnDef } from '@tanstack/react-table';
import { format } from 'date-fns';
import { Edit2, Plus, Trash2, MoreHorizontal, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

interface NotificationBanner {
    id: number;
    message: string;
    type: 'info' | 'warning' | 'success' | 'error';
    bg_color: string | null;
    text_color: string | null;
    is_active: boolean;
    start_at: string | null;
    end_at: string | null;
    is_dismissible: boolean;
    link_url: string | null;
    link_text: string | null;
    priority: number;
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/panel' },
    { title: 'Notification Bar', href: '/panel/notification-bar' },
];

export default function NotificationsIndex({ notifications }: { notifications: NotificationBanner[] }) {
    const [isCreating, setIsCreating] = useState(false);
    const [editingNotification, setEditingNotification] = useState<NotificationBanner | null>(null);
    const [confirm, setConfirm] = useState(false);
    const [toDelete, setToDelete] = useState<NotificationBanner | null>(null);
    const [processing, setProcessing] = useState(false);

    const columns: ColumnDef<NotificationBanner>[] = [
        {
            accessorKey: 'message',
            header: 'Message',
        },
        {
            accessorKey: 'type',
            header: 'Type',
            cell: ({ row }) => (
                <span
                    className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-semibold ${
                        row.original.type === 'info'
                            ? 'bg-blue-100 text-blue-700'
                            : row.original.type === 'warning'
                              ? 'bg-yellow-100 text-yellow-700'
                              : row.original.type === 'success'
                                ? 'bg-green-100 text-green-700'
                                : 'bg-red-100 text-red-700'
                    }`}
                >
                    {row.original.type}
                </span>
            ),
        },
        {
            accessorKey: 'is_active',
            header: 'Status',
            cell: ({ row }) => <Switch checked={row.original.is_active} onCheckedChange={() => toggleNotification(row.original.id)} />,
        },
        {
            accessorKey: 'start_at',
            header: 'Start Date',
            cell: ({ row }) => (row.original.start_at ? format(new Date(row.original.start_at), 'PPP') : '-'),
        },
        {
            accessorKey: 'end_at',
            header: 'End Date',
            cell: ({ row }) => (row.original.end_at ? format(new Date(row.original.end_at), 'PPP') : '-'),
        },
        {
            id: 'actions',
            cell: ({ row }) => (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setEditingNotification(row.original)}>
                            <Edit2 className="mr-2 h-4 w-4" />
                            Edit
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive" onClick={() => {
                            setToDelete(row.original);
                            setConfirm(true);
                        }}>
                            <Trash2 className="mr-2 h-4 w-4 text-destructive" />
                            Delete
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            ),
        },
    ];

    const handleSubmit = (data: any) => {
        if (editingNotification) {
            const formattedData = {
                ...data,
                start_at: data.start_at ? format(data.start_at, 'yyyy-MM-dd HH:mm:ss') : null,
                end_at: data.end_at ? format(data.end_at, 'yyyy-MM-dd HH:mm:ss') : null,
            };
            router.put(`/panel/notification-bar/${editingNotification.id}`, formattedData);
            setEditingNotification(null);
        } else {
            const formattedData = {
                ...data,
                start_at: data.start_at ? format(data.start_at, 'yyyy-MM-dd HH:mm:ss') : null,
                end_at: data.end_at ? format(data.end_at, 'yyyy-MM-dd HH:mm:ss') : null,
            };
            router.post('/panel/notification-bar', formattedData);
            setIsCreating(false);
        }
    };

    const toggleNotification = (id: number) => {
        router.put(`/panel/notification-bar/${id}/toggle`);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Manage Notifications" />

            <div className="flex flex-col gap-4 p-4">
                
                <DataTable
                    data={notifications}
                    columns={columns}
                    searchableColumn="message"
                    placeholder="Search..."
                    actions={
                        <Dialog open={isCreating} onOpenChange={setIsCreating}>
                            <DialogTrigger asChild>
                                <Button variant={'outline'}>
                                    <Plus className="mr-2 h-4 w-4" />
                                    Create
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[600px]">
                                <DialogHeader>
                                    <DialogTitle>Create Notification</DialogTitle>
                                </DialogHeader>
                                <NotificationForm onSubmit={handleSubmit} />
                            </DialogContent>
                        </Dialog>
                    }
                />

                {/* Edit Dialog */}
                <Dialog open={!!editingNotification} onOpenChange={(open) => !open && setEditingNotification(null)}>
                    <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[600px]">
                        <DialogHeader>
                            <DialogTitle>Edit Notification</DialogTitle>
                        </DialogHeader>
                        {editingNotification && (
                            <NotificationForm
                                notification={{
                                    ...editingNotification,
                                    start_at: editingNotification.start_at ? new Date(editingNotification.start_at) : null,
                                    end_at: editingNotification.end_at ? new Date(editingNotification.end_at) : null,
                                }}
                                onSubmit={handleSubmit}
                            />
                        )}
                    </DialogContent>
                </Dialog>

                {/* Delete Confirmation Dialog */}
                <AlertDialog open={confirm} onOpenChange={setConfirm}>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Delete Notification</AlertDialogTitle>
                            <AlertDialogDescription>
                                Are you sure you want to delete this notification? This action cannot be undone.
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction 
                                className="bg-destructive hover:bg-destructive/90"
                                disabled={processing} 
                                onClick={() => {
                                    if (!toDelete) return;
                                    setProcessing(true);
                                    router.delete(`/panel/notification-bar/${toDelete.id}`, {
                                        onSuccess: () => {
                                            toast.success('Notification deleted successfully');
                                            setConfirm(false);
                                            setToDelete(null);
                                            setProcessing(false);
                                        },
                                        onError: () => {
                                            toast.error('Failed to delete notification');
                                            setProcessing(false);
                                        }
                                    });
                                }}>
                                {processing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Delete
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </div>
        </AppLayout>
    );
}
