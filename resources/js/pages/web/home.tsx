import Heading from '@/components/heading';
import WebLayout from '@/layouts/web/web-layout';
import { Head } from '@inertiajs/react';

export default function home() {
    return (
        <WebLayout>
            <Head title="Welcome" />

            <Heading title="Home" />

        </WebLayout>
    );
}
