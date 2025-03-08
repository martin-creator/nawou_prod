import { TeamMember } from '@/components/team-member';

export const OurTeam = () => {
    const theBoard = [
        {
            name: 'Theadore Webale',
            title: 'President',
            avatar: '/images/team-avatar.png',
            isTopAdmin: true,
            description:
                'PA seasoned advocate for women’s rights and community development, Theadore Webale provides strategic oversight and leadership to ensure NAWOU achieves its vision and mission. Her dedication to gender equality is reflected in her work across various sectors.',
        },
        {
            name: 'Theadore Webale',
            title: 'Vice President',
            avatar: '/images/team-avatar.png',
            isTopAdmin: true,
            description:
                'PA seasoned advocate for women’s rights and community development, Theadore Webale provides strategic oversight and leadership to ensure NAWOU achieves its vision and mission. Her dedication to gender equality is reflected in her work across various sectors.',
        },
        {
            name: 'Theadore Webale',
            title: 'Southwestern Region Representative',
            avatar: '/images/team-avatar.png',
            isTopAdmin: true,
            description: null,
        },
        {
            name: 'Theadore Webale',
            title: 'Western Region Representative',
            avatar: '/images/team-avatar.png',
            isTopAdmin: true,
            description: null,
        },
        {
            name: 'Theadore Webale',
            title: 'Northern Uganda Representative',
            avatar: '/images/team-avatar.png',
            isTopAdmin: true,
            description: null,
        },
        {
            name: 'Theadore Webale',
            title: 'NGO Representative',
            avatar: '/images/team-avatar.png',
            isTopAdmin: true,
            description: null,
        },
        {
            name: 'Theadore Webale',
            title: 'Executive Director - Secretary',
            avatar: '/images/team-avatar.png',
            isTopAdmin: true,
            description: null,
        },
    ];

    const theAdmin = [
        {
            name: 'Theadore Webale',
            title: 'President',
            avatar: '/images/team-avatar.png',
            description: null,
        },
        {
            name: 'Theadore Webale',
            title: 'Vice President',
            avatar: '/images/team-avatar.png',
            description: null,
        },
        {
            name: 'Theadore Webale',
            title: 'Southwestern Region Representative',
            avatar: '/images/team-avatar.png',
            description: null,
        },
        {
            name: 'Theadore Webale',
            title: 'Western Region Representative',
            avatar: '/images/team-avatar.png',
            description: null,
        },
        {
            name: 'Theadore Webale',
            title: 'Northern Uganda Representative',
            avatar: '/images/team-avatar.png',
            description: null,
        },
        {
            name: 'Theadore Webale',
            title: 'NGO Representative',
            avatar: '/images/team-avatar.png',
            description: null,
        },
        {
            name: 'Theadore Webale',
            title: 'Executive Director - Secretary',
            avatar: '/images/team-avatar.png',
            description: null,
        },
        {
            name: 'Theadore Webale',
            title: 'Executive Director - Secretary',
            avatar: '/images/team-avatar.png',
            description: null,
        },
        {
            name: 'Theadore Webale',
            title: 'Executive Director - Secretary',
            avatar: '/images/team-avatar.png',
            description: null,
        },
    ];

    return (
        <>
            {/* Our Team */}
            <blockquote className="border-primary flex flex-col gap-[16px] border-l-[8px] py-5 pl-6">
                <h2 className="scroll-m-20 text-3xl font-semibold tracking-tight lg:text-4xl">Our Team</h2>
                <p className="text-[20px] font-medium text-[#585858]">
                    At the National Association of Women’s Organizations in Uganda (NAWOU), our Board of Directors is comprised of visionary leaders
                    who guide our mission to empower women and foster community development across Uganda. Each member brings a wealth of experience
                    and a deep commitment to advancing women’s rights and opportunities.
                </p>
            </blockquote>

            <section className="flex w-full flex-col gap-[16px]">
                <h4 className="text-secondary scroll-m-20 text-xl font-semibold tracking-tight lg:text-2xl">Board of Directors</h4>
                <div className="grid w-full gap-6 md:grid-cols-12">
                    {theBoard.map((member, index) => (
                        <div key={index} className={index < 2 ? 'md:col-span-6' : 'md:col-span-4'}>
                            <TeamMember member={member} />
                        </div>
                    ))}
                </div>
            </section>

            <section className="flex w-full flex-col gap-[16px]">
                <h4 className="text-secondary scroll-m-20 text-xl font-semibold tracking-tight lg:text-2xl">Board of Directors</h4>
                <div className="grid w-full gap-6 md:grid-cols-12">
                    {theAdmin.map((member, index) => (
                        <div key={index} className={'md:col-span-4'}>
                            <TeamMember member={member} />
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
};
