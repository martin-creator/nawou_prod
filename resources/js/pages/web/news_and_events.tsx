import Heading from '@/components/heading';
import { TitleBanner } from '@/components/web/title-banner';
import WebLayout from '@/layouts/web/web-layout';
import { Head } from '@inertiajs/react';
import React from 'react'

export default function news_and_events() {
    return (
        <WebLayout>
            <Head title="News and Events" />

            <TitleBanner title='News and Events' />
        </WebLayout>
    );
}
