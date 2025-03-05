import BlogEventListItem from "./blog-event-list-item";

export default function NewsAndEvents() {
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
    ];
    return (
        <section className="w-full items-center bg-primary/5 py-10 lg:py-20">
            <div className="w-full px-5 lg:px-20">
                <div className="py-5">
                    <span className="bg-secondary/5 text-md text-secondary rounded-2xl px-4 py-3 font-medium uppercase">What Is Happening</span>
                    <h2 className="text-secondary mt-4 text-4xl font-bold">News & Events</h2>
                </div>

                <div className="mt-5 grid gap-5 grid-cols-1 lg:grid-cols-3">
                    {blogEventList.map((item, index) => (
                        <BlogEventListItem item={item} key={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}
