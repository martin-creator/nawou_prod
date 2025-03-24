import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Deferred, Head, usePage } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/panel',
    },
    {
        title: 'Whistle Blowing',
        href: '/whistle',
    },
];

export default function Newsletter() {
    const {whistleblowers} = usePage().props
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Whistle Blowing" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <Deferred data={'whistleblowers'} fallback={'Loading...'}>
                    <pre>{JSON.stringify(whistleblowers, null, 2)}</pre>
                </Deferred>
            </div>
        </AppLayout>
    );
}
