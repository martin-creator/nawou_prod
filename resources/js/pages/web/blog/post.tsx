import BlogEventListItem from '@/components/web/blog-event-list-item';
import WebLayout from '@/layouts/web/web-layout';
import { Head, usePage } from '@inertiajs/react';

const PostDetails = () => {
    const { post, related } = usePage().props;



    return (
        <WebLayout>
            <Head title={post?.title}>
                <meta name="description" content={post?.description?.substring(0, 160) || 'Default description'} />
                <meta name="keywords" content="NAWOU, women artisans, Uganda, crafts, social enterprise" />

                {/* Open Graph (Facebook, LinkedIn) */}
                <meta property="og:title" content={post?.title || 'Default Title'} />
                <meta property="og:description" content={post?.description?.substring(0, 160) || 'Default description'} />
                <meta property="og:image" content={post?.image || '/default-image.jpg'} />
                <meta property="og:type" content="article" />
                <meta property="og:url" content={route('news_or_events_details',{type:post?.type,slug:post?.slug})} />

                {/* Twitter Cards */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={post?.title || 'Default Title'} />
                <meta name="twitter:description" content={post?.description?.substring(0, 160) || 'Default description'} />
                <meta name="twitter:image" content={post?.image || '/default-image.jpg'} />
            </Head>

            <section className="flex w-full flex-col items-center gap-2 px-[10px] py-5 lg:px-[104px] lg:py-10">
                <div className="mx-auto flex max-w-5xl flex-col gap-[20px] text-center lg:gap-[40px]">
                    <h1 className="text-secondary text-2xl font-semibold md:text-5xl">{post?.title}</h1>
                    <p className="mt-2 text-[20px] text-[#585858]">{new Date(post?.created_at)?.toDateString()}</p>
                </div>
                <div className="mt-[32px] lg:mt-[64px]">
                    <img
                        src={post?.image}
                        alt="Empowered Women Artisans"
                        className="w-full rounded-lg bg-gray-100 object-contain lg:h-[540px] lg:w-[1032px]"
                    />
                    <div className="mx-auto mt-6 max-w-4xl">
                        <div className="whitespace-pre-line">
                            <p className="text-[18px] text-[#585858] lg:text-[20px]">{post?.description}</p>
                        </div>
                        <div className="mt-[40px] flex flex-col items-center gap-4">
                            <h3 className="text-secondary text-[24px]">Share</h3>
                            <div className="flex space-x-4">
                                <a
                                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(route('news_or_events_details',{type:post?.type,slug:post?.slug}))}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-primary text-gray-600"
                                >
                                    <img src="/images/facebook.png" className="w-6" />
                                </a>

                                <a
                                    href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(route('news_or_events_details',{type:post?.type,slug:post?.slug}))}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-primary text-gray-600"
                                >
                                    <img src="/images/linkedin.png" className="w-6" />
                                </a>

                                <a
                                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(route('news_or_events_details',{type:post?.type,slug:post?.slug}))}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-primary text-gray-600"
                                >
                                    <img src="/images/x-twitter.png" className="w-6" />
                                </a>
                            </div>
                        </div>
                        {related?.length ? (
                            <h2 className="text-secondary mt-12 text-center text-[25px] font-semibold lg:text-[40px]">Related News</h2>
                        ) : (
                            <></>
                        )}
                    </div>
                </div>

                <div className="mt-2 grid w-full grid-cols-1 gap-5 lg:grid-cols-3">
                    {related?.map((item, index) => <BlogEventListItem item={item} key={index} />)}
                </div>
            </section>
        </WebLayout>
    );
};

export default PostDetails;
