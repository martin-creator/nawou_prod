import { OurStory } from '@/components/web/about/our-story';
import { OurTeam } from '@/components/web/about/out-team';
import Counters from '@/components/web/counters';
import { PartnerLogos } from '@/components/web/partners';
import { TitleBanner } from '@/components/web/title-banner';
import WebLayout from '@/layouts/web/web-layout';
import { Head } from '@inertiajs/react';

export default function about() {
    return (
        <WebLayout>
            <Head title="About Us" />

            <TitleBanner title="About Us" />

            {/* Includes everything upto core values */}
            <section className="flex w-full flex-col items-center gap-[90px] px-[10px] py-15 lg:px-[104px] lg:py-25">
                <OurStory />
            </section>

            {/* core values */}
            <section className="bg-secondary flex max-h-[880px] flex-col items-center lg:min-h-[800px]">
                <img src="/images/corevalues.png" className="object-contain lg:min-h-[800px]" alt="" />
            </section>

            {/* figures */}
            <section className="flex w-full flex-col items-center gap-[90px] px-[10px] py-15 lg:px-[104px] lg:py-25">
                <Counters />

                {/* Our Team */}
                <OurTeam />
            </section>

            <section className="px-[10px] py-5 lg:px-[104px] lg:py-10">
                <blockquote className="border-primary flex flex-col gap-[16px] border-l-[8px] py-5 pl-6">
                    <h2 className="scroll-m-20 text-3xl font-semibold tracking-tight lg:text-4xl">Our Members</h2>
                    {/* Partners */}
                    <PartnerLogos />
                </blockquote>
            </section>
        </WebLayout>
    );
}
