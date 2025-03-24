import { Button } from '@/components/ui/button';

import { Dialog, DialogContent, DialogFooter, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Deferred, Head, useForm, usePage } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import { FormEventHandler, useState } from 'react';
import { toast } from 'sonner';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/panel',
    },
    {
        title: 'Training Manuals',
        href: '/training_manuals',
    },
];

export default function TrainingMaterials() {
    const { training_manuals } = usePage().props;

    const { data, setData, post, processing, reset } = useForm({
        file: null,
        image: null,
        title: '',
        description: '',
    });

    const [modalOpen, setModalOpen] = useState(false);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('training_manuals'), {
            onSuccess: () => {
                toast.success('Saved!', {
                    description: `Training manual has been saved successfully.`,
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
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Training Manuals" />
            <Button onClick={() => setModalOpen(true)}>Add File</Button>
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <Deferred data={'training_manuals'} fallback={'Loading...'}>
                    <pre>{JSON.stringify(training_manuals, null, 2)}</pre>
                </Deferred>
            </div>

            <Dialog open={modalOpen} onOpenChange={setModalOpen}>
                <DialogContent>
                    <DialogTitle>Add Media</DialogTitle>
                    <form onSubmit={submit} className="space-y-4">
                        <div>
                            <Label className="capitalize">Title</Label>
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
                            <Label className="capitalize">Training Manual File</Label>
                            <Input type="file" disabled={processing} onChange={(e) => setData('file', e.target.files[0])} accept=".pdf,.doc,.docx" required />
                        </div>
                        <div>
                            <Label className="capitalize">Thumbnail (Optional)</Label>
                            <Input disabled={processing} type="file" onChange={(e) => setData('image', e.target.files[0])} accept="image/*" />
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
        </AppLayout>
    );
}
