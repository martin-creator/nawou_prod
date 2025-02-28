import Heading from '@/components/heading';
import WebLayout from '@/layouts/web/web-layout';
import { Head } from '@inertiajs/react';

export default function about() {
    return (
        <WebLayout>
            <Head title="About Us" />

            <Heading title='About Us' />
        </WebLayout>
    );
}
