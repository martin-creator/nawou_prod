import { TitleBanner } from '@/components/web/title-banner';
import WebLayout from '@/layouts/web/web-layout';
import { Head, usePage } from '@inertiajs/react';

export default function ProgramPage() {
    const page = usePage().props
    return (
        <WebLayout>
            <Head title={"Health and Wellbeing"} />

            <TitleBanner title={'Health and Wellbeing'} />

        </WebLayout>
    );
}
