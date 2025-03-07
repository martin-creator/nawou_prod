import Heading from '@/components/heading';
import { TitleBanner } from '@/components/web/title-banner';
import WebLayout from '@/layouts/web/web-layout';
import { Head } from '@inertiajs/react';
import React from 'react'

export default function resources() {
    return (
        <WebLayout>
            <Head title="Resources" />

            <TitleBanner title='Resources' />
        </WebLayout>
    );
}
