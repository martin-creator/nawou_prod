import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Deferred, Head, usePage } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/panel',
    },
    {
        title: 'Newsletter Contacts',
        href: '/newsletter',
    },
];

export default function Newsletter() {
    const {newsletters} = usePage().props
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Newsletter Contacts" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <Deferred data={'newsletters'} fallback={'Loading...'}>
                    <pre>{JSON.stringify(newsletters, null, 2)}</pre>
                </Deferred>
            </div>
        </AppLayout>
    );
}
