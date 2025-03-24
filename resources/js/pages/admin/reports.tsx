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
        title: 'Annual reports',
        href: '/reports',
    },
];

export default function AnnualReports() {
    const { reports } = usePage().props;

    const { data, setData, post, processing, reset } = useForm({
        report_file: null,
        year: '',
        key_impacts: [{
            title:"Test",
            description:"Description",
        }],
    });

    const [modalOpen, setModalOpen] = useState(false);

    // Handle key impacts change
    const handleKeyImpactChange = (index, field, value) => {
        const updatedKeyImpacts = [...data.key_impacts];
        updatedKeyImpacts[index][field] = value;
        setData('key_impacts', updatedKeyImpacts);
    };

    // Add a new key impact
    const addKeyImpact = () => {
        setData('key_impacts', [...data.key_impacts, { title: '', description: '' }]);
    };

    // Remove a key impact
    const removeKeyImpact = (index) => {
        const updatedKeyImpacts = data.key_impacts.filter((_, i) => i !== index);
        setData('key_impacts', updatedKeyImpacts);
    };

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('reports'), {
            onSuccess: () => {
                toast.success('Saved!', {
                    description: `Annual report has been saved successfully.`,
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
            <Head title="Annual reports" />
            <Button onClick={() => setModalOpen(true)}>Add File</Button>
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <Deferred data={'reports'} fallback={'Loading...'}>
                    <pre>{JSON.stringify(reports, null, 2)}</pre>
                </Deferred>
            </div>

            <Dialog open={modalOpen} onOpenChange={setModalOpen}>
                <DialogContent className='max-h-[700px] overflow-auto'>
                    <DialogTitle>Add Annual Report</DialogTitle>
                    <form onSubmit={submit} className="space-y-4">
                        <div>
                            <Label className="capitalize">Year</Label>
                            <Input type="number" disabled={processing} value={data.year} onChange={(e) => setData('year', e.target.value)} required />
                        </div>

                        <div>
                            <Label className="capitalize">Annual report File</Label>
                            <Input
                                type="file"
                                disabled={processing}
                                onChange={(e) => setData('report_file', e.target.files[0])}
                                accept=".pdf,.doc,.docx"
                                required
                            />
                        </div>

                        {/* Key Impacts */}
                        <div className="mb-4">
                            <Label>Key Impacts</Label>
                            {data.key_impacts?.map((impact, index) => (
                                <div key={index} className="mb-2 flex gap-2 border-b pb-2">
                                    <Input
                                        type="text"
                                        placeholder="Title"
                                        value={impact.title}
                                        onChange={(e) => handleKeyImpactChange(index, 'title', e.target.value)}
                                        required
                                        className="w-1/2 rounded border p-2"
                                    />
                                    <Textarea
                                        placeholder="Description"
                                        value={impact.description}
                                        onChange={(e) => handleKeyImpactChange(index, 'description', e.target.value)}
                                        required
                                        className="w-1/2 rounded border p-2"
                                    />
                                    {index > 0 && (
                                        <Button variant={'link'} type='button' size={'sm'} onClick={() => removeKeyImpact(index)} className="p-1 text-red-500">
                                            ✖
                                        </Button>
                                    )}
                                </div>
                            ))}
                            <Button type='button' variant={'link'} onClick={addKeyImpact} className="mt-2 p-0">
                                + Add Key Impact
                            </Button>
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
