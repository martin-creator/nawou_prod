import BlogEventListItem from '@/components/web/blog-event-list-item';
import { TitleBanner } from '@/components/web/title-banner';
import WebLayout from '@/layouts/web/web-layout';
import { Head } from '@inertiajs/react';

export default function news_and_events() {
    const blogEventList = [
        {
            image: '/images/news.jpg',
            title: 'Empowering Women Artisans through HandMade Social Enterprise',
            content:
                'Over 300 women artisans from rural Uganda recently showcased their crafts at an international exhibition. Their products are now available on the NAWOU e-commerce platform, empowering them financially and connecting them to global markets.',
            date: new Date(),
            event_date: null,
            type: 'news',
        },
        {
            image: '/images/news.jpg',
            title: 'Empowering Women Artisans through HandMade Social Enterprise',
            content:
                'Over 300 women artisans from rural Uganda recently showcased their crafts at an international exhibition. Their products are now available on the NAWOU e-commerce platform, empowering them financially and connecting them to global markets.',
            date: new Date(),
            event_date: null,
            type: 'news',
        },
        {
            image: '/images/news.jpg',
            title: 'Skills Training for Women Entrepreneurs',
            content:
                'A 5-day intensive workshop designed to enhance entrepreneurial skills for women. Topics include financial literacy, marketing strategies, and product innovation',
            event_date: '15th - 20th April, 2025',
            type: 'events',
            date: new Date(),
        },
        {
            image: '/images/news.jpg',
            title: 'Empowering Women Artisans through HandMade Social Enterprise',
            content:
                'Over 300 women artisans from rural Uganda recently showcased their crafts at an international exhibition. Their products are now available on the NAWOU e-commerce platform, empowering them financially and connecting them to global markets.',
            date: new Date(),
            event_date: null,
            type: 'news',
        },

        {
            image: '/images/news.jpg',
            title: 'Leadership Training Program for Young Women',
            content:
                'NAWOU concluded a week-long leadership training workshop, equipping 100 young women with advocacy and governance skills to lead their communities confidently.',
            date: new Date(),
            event_date: null,
            type: 'news',
        },
        {
            image: '/images/news.jpg',
            title: 'Skills Training for Women Entrepreneurs',
            content:
                'A 5-day intensive workshop designed to enhance entrepreneurial skills for women. Topics include financial literacy, marketing strategies, and product innovation',
            event_date: '15th - 20th April, 2025',
            type: 'events',
            date: new Date(),
        },
        {
            image: '/images/news.jpg',
            title: 'Leadership Training Program for Young Women',
            content:
                'NAWOU concluded a week-long leadership training workshop, equipping 100 young women with advocacy and governance skills to lead their communities confidently.',
            date: new Date(),
            event_date: null,
            type: 'news',
        },
    ];

    return (
        <WebLayout>
            <Head title="News and Events" />

            <TitleBanner title="News and Events" />

            <section className="w-full items-center px-5 py-5 pb-10 lg:px-20 lg:py-15">
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
                    {blogEventList.map((item, index) => (
                        <div key={index} className={`${index === 0 ? 'h-full lg:col-span-2 lg:row-span-2' : ''}`}>
                            <BlogEventListItem
                                descriptionClass={`${index === 0 ? 'line-clamp-2 lg:line-clamp-4' : 'line-clamp-2'}`}
                                className={`${index === 0 ? 'max-h-[580px]' : 'max-h-[200px]'}`}
                                item={item}
                            />
                        </div>
                    ))}
                </div>
            </section>
        </WebLayout>
    );
}
