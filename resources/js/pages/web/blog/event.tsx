import { Button } from '@/components/ui/button';
import BlogEventListItem from '@/components/web/blog-event-list-item';
import WebLayout from '@/layouts/web/web-layout';
import { Head } from '@inertiajs/react';

const EventDetails = () => {
    const event = {
        image: '/images/news.jpg',
        title: 'Empowering Women Artisans through HandMade Social Enterprise',
        content: `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
        `,
        date: new Date(),
        event_date: new Date(),
        type: 'events',
        location: 'Gulu District',
    };

    const relatedEvents = [
        {
            image: '/images/news.jpg',
            title: 'Empowering Women Artisans through HandMade Social Enterprise',
            content:
                'Over 300 women artisans from rural Uganda recently showcased their crafts at an international exhibition. Their products are now available on the NAWOU e-commerce platform, empowering them financially and connecting them to global markets.',
            date: new Date(),
            event_date: null,
            type: 'events',
        },
        {
            image: '/images/news.jpg',
            title: 'Leadership Training Program for Young Women',
            content:
                'NAWOU concluded a week-long leadership training workshop, equipping 100 young women with advocacy and governance skills to lead their communities confidently.',
            date: new Date(),
            event_date: null,
            type: 'events',
        },
        {
            image: '/images/news.jpg',
            title: 'Empowering Women Artisans through HandMade Social Enterprise',
            content:
                'Over 300 women artisans from rural Uganda recently showcased their crafts at an international exhibition. Their products are now available on the NAWOU e-commerce platform, empowering them financially and connecting them to global markets.',
            date: new Date(),
            event_date: null,
            type: 'events',
        },
    ];

    return (
        <WebLayout>
            <Head title={event?.title}>
                <meta name="description" content={event.content.substring(0, 160)} />
                <meta name="keywords" content="NAWOU, women artisans, Uganda, crafts, social enterprise" />
                <meta property="og:title" content={event.title} />
                <meta property="og:description" content={event.content.substring(0, 160)} />
                <meta property="og:image" content={event.image} />
                <meta property="og:type" content="article" />
            </Head>

            <section className="flex w-full flex-col items-center gap-2 px-[10px] py-5 lg:px-[104px] lg:py-10">
                <div className="w-full lg:max-w-4xl">
                    <img src="/images/news.jpg" alt="Empowered Women Artisans" className="w-full rounded-lg object-fill lg:h-[540px] lg:w-[1032px]" />
                    <div className="mx-auto">
                    <h1 className="text-secondary text-2xl my-5 font-semibold md:text-4xl">{event.title}</h1>
                        <div className="whitespace-pre-line gap-3 flex flex-col">
                            <p className="text-[18px] lg:text-[20px]">Date: {event.event_date?.toDateString()}</p>
                            <p className="text-[18px] lg:text-[20px]">Time: {event.event_date?.toLocaleTimeString()}</p>
                            <p className="text-[18px] lg:text-[20px]">Location: {event.location}</p>
                            <p className="text-[18px] mt-5 lg:text-[20px] text-[#585858]">{event.content}</p>
                        </div>
                        <Button className="mt-5 h-[52px] w-full lg:w-[160px]">Register Now</Button>
                        <h2 className="text-secondary mt-12 text-center text-[25px] font-semibold lg:text-[40px]">Upcoming Events</h2>
                    </div>
                </div>

                <div className="mt-2 grid grid-cols-1 gap-5 lg:grid-cols-3">
                    {relatedEvents.map((item, index) => (
                        <BlogEventListItem item={item} key={index} />
                    ))}
                </div>
            </section>
        </WebLayout>
    );
};

export default EventDetails;
