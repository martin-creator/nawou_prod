import { TitleBanner } from '@/components/web/title-banner';
import WebLayout from '@/layouts/web/web-layout';
import { Head, usePage } from '@inertiajs/react';

export default function ProgramPage() {
    const page = usePage().props
    return (
        <WebLayout>
            <Head title={"Advocacy and Leadership"} />

            <TitleBanner title={'Advocacy and Leadership'} />

        </WebLayout>
    );
}
