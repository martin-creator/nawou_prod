import { Link, usePage } from '@inertiajs/react';
import { Button } from '../ui/button';
import NavMain from './nav-main';

interface PageProps {
    cartItemCount?: number;
}

export default function WebHeader() {
    const { cartItemCount = 0 } = usePage().props as PageProps;
    const webRoutes = [
        {
            title: 'Home',
            route: '/',
        },
        {
            title: 'About',
            route: '/about',
        },
        {
            title: 'Programs',
            route: '/programs',
            children: [
                {
                    title: 'Economic Empowerment',
                    route: '/programs/economic-empowerment',
                },
                {
                    title: 'Governance and Leadership',
                    route: '/programs/governance-leadership',
                },
                {
                    title: 'Handmade Social Enterprise',
                    route: '/programs/handmade-social-enterprise',
                },
                {
                    title: 'Institutional Strengthening and Partnership',
                    route: '/programs/institutional-strengthening',
                },
                {
                    title: 'Gender, Social and Climate Justice',
                    route: '/programs/gender-social-climate-justice',
                },
            ],
        },
        {
            title: 'News and Events',
            route: '/news-and-events',
        },
        {
            title: 'Resources',
            route: '/resources',
        },
        {
            title: 'Contact Us',
            route: '/contact-us',
            children: [
                {
                    title: 'Contact Us',
                    route: '/contact-us',
                },
                {
                    title: 'Partner with Us',
                    route: '/contact-us/partner',
                },
                {
                    title: 'Volunteer',
                    route: '/contact-us/volunteer',
                },
                {
                    title: 'Be a Member',
                    route: '/contact-us/membership',
                },
                {
                    title: 'Whistleblowing',
                    route: '/contact-us/whistleblower',
                },
            ],
        },
    ];

    return (
        <header className="bg-white/90 border-primary/10 sticky top-0 z-50 border-b backdrop-blur-sm transition-colors">
            <div className="mx-auto flex h-[90px] w-full items-center justify-between px-4 md:max-w-7xl">
                <NavMain routes={webRoutes} />
                <div className="hidden items-center lg:flex">
                    <Link as="button" href={route('donate')} prefetch>
                        <Button className="mr-2 h-[42px] cursor-pointer">Donate Now</Button>
                    </Link>
                    <Link href={route('cart.index')} className="group relative">
                        <Button variant="outline" className="group-hover:bg-primary/10 h-[42px] cursor-pointer transition-colors">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="mr-2"
                            >
                                <circle cx="8" cy="21" r="1" />
                                <circle cx="19" cy="21" r="1" />
                                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
                            </svg>
                            Cart
                            {cartItemCount > 0 && (
                                <span className="bg-primary absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full text-xs font-bold text-white">
                                    {cartItemCount}
                                </span>
                            )}
                        </Button>
                    </Link>
                </div>
            </div>
        </header>
    );
}
