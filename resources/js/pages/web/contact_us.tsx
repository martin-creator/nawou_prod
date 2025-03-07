import Heading from '@/components/heading';
import { TitleBanner } from '@/components/web/title-banner';
import WebLayout from '@/layouts/web/web-layout';
import { Head } from '@inertiajs/react';
import React from 'react'

export default function contact_us() {
    return (
        <WebLayout>
            <Head title="Contact Us" />

            <TitleBanner title='Contact Us' />
        </WebLayout>
    );
}
