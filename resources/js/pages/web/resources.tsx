import PhotoGallery from '@/components/photo-gallery';
import { Button } from '@/components/ui/button';
import VideoGallery from '@/components/video-gallery';
import AnnualReport from '@/components/web/annual-report';
import { TitleBanner } from '@/components/web/title-banner';
import WebLayout from '@/layouts/web/web-layout';
import { Head, Link } from '@inertiajs/react';

export default function resources() {
    const resourceData = [
        {
            title: 'Adult Literacy Training Manual',
            description:
                'This is a book to be used by facilitators leading adult learners in Luganda. You will be assisting the participants to learn reading, writing and numeracy, and how to bring about change in their daily lives.',
            download_link_text: 'Download Pdf',
            thumbnail: '/images/news.jpg',
            download_link: '#download',
        },
        {
            title: 'Adult Literacy Training Manual',
            description:
                'This is a book to be used by facilitators leading adult learners in Luganda. You will be assisting the participants to learn reading, writing and numeracy, and how to bring about change in their daily lives.',
            download_link_text: 'Download Pdf',
            thumbnail: '/images/news.jpg',
            download_link: '#download',
        },
        {
            title: 'Adult Literacy Training Manual',
            description:
                'This is a book to be used by facilitators leading adult learners in Luganda. You will be assisting the participants to learn reading, writing and numeracy, and how to bring about change in their daily lives.',
            download_link_text: 'Download Pdf',
            thumbnail: '/images/news.jpg',
            download_link: '#download',
        },
    ];

    return (
        <WebLayout>
            <Head title="Resources" />

            <TitleBanner title={'Resources'} />

            <section className="px-[10px] pt-5 lg:px-[104px] lg:pt-5">
                <blockquote className="border-primary flex flex-col gap-[16px] border-l-[8px] py-5 pl-6">
                    <h2 className="text-secondary scroll-m-20 text-3xl font-semibold tracking-tight lg:text-4xl">Explore Our Resources & Insights</h2>
                    <p className="text-[20px] font-medium text-[#585858]">
                        Stay informed and inspired with our latest reports, publications, and media content.
                    </p>
                </blockquote>
            </section>
            <AnnualReport subtitle="" className="bg-white" />

            <section className={`px-[10px] pt-5 lg:px-[104px] lg:pt-5`}>
                <h2 className="text-secondary mt-4 text-[32px] font-bold">Training Manuals and Guides</h2>

                <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
                    {resourceData.map((item, index) => (
                        <div
                            className={`hover:border-secondary/10 border-secondary/5 flex h-full w-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border bg-white`}
                            key={index}
                        >
                            <div className="relative">
                                <img src={item.thumbnail} alt={item.title} className={`max-h-[264px] w-full object-fill`} />
                                <div className="p-[20px]">
                                    <h2 className="text-secondary text-md mt-[8px] lg:text-xl">{item.title}</h2>
                                    <p className={`mt-[8px] text-[#585858]`}>{item.description}</p>
                                </div>
                            </div>

                            <div className="pt-[12px] pb-[20px] pl-[20px]">
                                <Link href={item.download_link}>
                                    <Button className="border-primary text-primary hover:text-primary m-0 p-0" variant={'link'}>
                                        {item.download_link_text}
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* gallery */}
            <section className={`flex flex-col gap-10 px-[10px] py-5 lg:px-[104px] lg:py-5`}>
                <h2 className="text-secondary mt-4 text-[32px] font-bold">Media Gallery</h2>
                <VideoGallery />
                <PhotoGallery />
            </section>
        </WebLayout>
    );
}
