import { TitleBanner } from '@/components/web/title-banner';
import WebLayout from '@/layouts/web/web-layout';
import { Head } from '@inertiajs/react';

export default function about() {
    return (
        <WebLayout>
            <Head title="About Us" />

            <TitleBanner title='About Us' hasImage />
        </WebLayout>
    );
}
