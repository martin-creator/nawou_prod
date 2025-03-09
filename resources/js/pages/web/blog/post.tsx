import BlogEventListItem from '@/components/web/blog-event-list-item';
import WebLayout from '@/layouts/web/web-layout';
import { Head } from '@inertiajs/react';

const PostDetails = () => {
    const post = {
        image: '/images/news.jpg',
        title: 'Empowering Women Artisans through HandMade Social Enterprise',
        content: `
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
        `,
        date: new Date(),
        event_date: null,
        type: 'news',
    };

    const relatedNews = [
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
            title: 'Empowering Women Artisans through HandMade Social Enterprise',
            content:
                'Over 300 women artisans from rural Uganda recently showcased their crafts at an international exhibition. Their products are now available on the NAWOU e-commerce platform, empowering them financially and connecting them to global markets.',
            date: new Date(),
            event_date: null,
            type: 'news',
        },

    ];

    return (
        <WebLayout>
            <Head title={post?.title}>
                <meta name="description" content={post.content.substring(0, 160)} />
                <meta name="keywords" content="NAWOU, women artisans, Uganda, crafts, social enterprise" />
                <meta property="og:title" content={post.title} />
                <meta property="og:description" content={post.content.substring(0, 160)} />
                <meta property="og:image" content={post.image} />
                <meta property="og:type" content="article" />
            </Head>

            <section className="flex w-full flex-col items-center gap-2 px-[10px] py-5 lg:px-[104px] lg:py-10">
                <div className="mx-auto flex max-w-5xl flex-col gap-[20px] lg:gap-[40px] text-center">
                    <h1 className="text-secondary text-2xl font-semibold md:text-5xl">{post.title}</h1>
                    <p className="mt-2 text-[20px] text-[#585858]">{post.date?.toDateString()}</p>
                </div>
                <div className="mt-[32px] lg:mt-[64px]">
                    <img src="/images/news.jpg" alt="Empowered Women Artisans" className="lg:h-[540px] w-full lg:w-[1032px] rounded-lg object-fill" />
                    <div className="mx-auto mt-6 max-w-4xl">
                        <div className="whitespace-pre-line">
                            <p className="text-[18px] lg:text-[20px]  text-[#585858]">{post.content}</p>
                        </div>
                        <div className="mt-[40px] flex flex-col items-center gap-4">
                            <h3 className="text-secondary text-[24px]">Share</h3>
                            <div className="flex space-x-4">
                                <a href="#" className="hover:text-primary text-gray-600">
                                    <img src="/images/facebook.png" className="w-6" />
                                </a>
                                <a href="https://www.linkedin.com?" className="hover:text-primary text-gray-600">
                                    <img src="/images/linkedin.png" className="w-6" />
                                </a>

                                <a href="https://x.com/?" className="hover:text-primary text-gray-600">
                                    <img src="/images/x-twitter.png" className="w-6" />
                                </a>
                                <a href="https://www.instagram.com/?" className="hover:text-primary text-gray-600">
                                    <img src="/images/instagram.png" className="w-6" />
                                </a>
                            </div>
                        </div>
                        <h2 className="text-secondary mt-12 text-center text-[25px] lg:text-[40px] font-semibold">Related News</h2>
                    </div>
                </div>

                <div className="mt-2 grid gap-5 grid-cols-1 lg:grid-cols-3">
                    {relatedNews.map((item, index) => (
                        <BlogEventListItem item={item} key={index} />
                    ))}
                </div>
            </section>
        </WebLayout>
    );
};

export default PostDetails;
