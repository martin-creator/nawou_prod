import { TitleBanner } from '@/components/web/title-banner';
import WebLayout from '@/layouts/web/web-layout';
import { Head } from '@inertiajs/react';

export default function Page() {
    return (
        <WebLayout>
            <Head title="Partner With Us" />

            <TitleBanner title="Partner With Us" />
        </WebLayout>
    );
}
