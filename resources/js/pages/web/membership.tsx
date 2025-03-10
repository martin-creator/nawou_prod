import { TitleBanner } from '@/components/web/title-banner';
import WebLayout from '@/layouts/web/web-layout';
import { Head } from '@inertiajs/react';

export default function Page() {
    return (
        <WebLayout>
            <Head title="Become a Member" />

            <TitleBanner title="Become a Member" />
        </WebLayout>
    );
}
