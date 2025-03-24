import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogFooter, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Pagination, PaginationContent, PaginationItem, PaginationLink } from '@/components/ui/pagination';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Deferred, Head, Link, useForm, usePage } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import { FormEventHandler, useState } from 'react';
import { toast } from 'sonner';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/panel' },
    { title: 'News & Events', href: '/news-and-events' },
];

export default function NewsAndEvents() {
    const { news_and_events } = usePage().props;

    const { data, setData, post, processing, reset } = useForm({
        title: '',
        description: '',
        image: null,
        type: 'news',
        event_date: '',
        location: '',
        register_link: '',
    });

    const [modalOpen, setModalOpen] = useState(false);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('news_and_events'), {
            onSuccess: () => {
                toast.success(`Data for ${data.type} added successfully!`);
                setModalOpen(false);
                reset();
            },
            onError: (errors) => {
                for (const key in errors) {
                    toast.error(`${key} error`, { description: errors[key], closeButton: true, className: 'capitalize' });
                }
            },
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="News & Events" />
            <Button onClick={() => setModalOpen(true)}>Add News or Event</Button>

            <div className="flex flex-col gap-4 p-4">
                <Deferred data="news_and_events" fallback="Loading...">

                    <pre>{JSON.stringify(news_and_events, null, 2)}</pre>
                </Deferred>
            </div>

            {/* Modal for Adding News/Event */}
            <Dialog open={modalOpen} onOpenChange={setModalOpen}>
                <DialogContent>
                    <DialogTitle>Add News or Event</DialogTitle>
                    <form onSubmit={submit} className="space-y-4">
                        <div>
                            <Label>Type</Label>
                            <Select value={data.type} disabled={processing} onValueChange={(value) => setData('type', value)}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select type" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="news">News</SelectItem>
                                    <SelectItem value="events">Event</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div>
                            <Label>Title</Label>
                            <Input type="text" disabled={processing} value={data.title} onChange={(e) => setData('title', e.target.value)} required />
                        </div>

                        <div>
                            <Label>Thumbnail</Label>
                            <Input type="file" accept="image/*" disabled={processing} onChange={(e) => setData('image', e.target.files[0])} required />
                        </div>

                        <div>
                            <Label>Description</Label>
                            <Textarea type="text" disabled={processing} value={data.description} onChange={(e) => setData('description', e.target.value)} required />
                        </div>


                        {/* Event-specific fields */}
                        {data.type === 'events' && (
                            <>
                                <div>
                                    <Label>Event Date</Label>
                                    <Input type="datetime-local" disabled={processing} value={data.event_date} onChange={(e) => setData('event_date', e.target.value)} />
                                </div>
                                <div>
                                    <Label>Location</Label>
                                    <Input type="text" disabled={processing} value={data.location} onChange={(e) => setData('location', e.target.value)} />
                                </div>
                                <div>
                                    <Label>Register Link (Optional)</Label>
                                    <Input type="url" disabled={processing} value={data.register_link} onChange={(e) => setData('register_link', e.target.value)} />
                                </div>
                            </>
                        )}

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
