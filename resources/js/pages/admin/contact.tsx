import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Deferred, Head, usePage } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/panel',
    },
    {
        title: 'Contact Us',
        href: '/contact',
    },
];

export default function ContactUs() {
    const {contacts} = usePage().props
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Contact Us" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <Deferred data={'contacts'} fallback={'Loading...'}>
                    <pre>{JSON.stringify(contacts, null, 2)}</pre>
                </Deferred>
            </div>
        </AppLayout>
    );
}
