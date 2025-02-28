import Heading from '@/components/heading';
import WebLayout from '@/layouts/web/web-layout';
import { Head, usePage } from '@inertiajs/react';

export default function ProgramDetails() {
    const page = usePage().props
    return (
        <WebLayout>
            <Head title={page.slug} />

            <Heading title={page.slug} />
        </WebLayout>
    );
}
