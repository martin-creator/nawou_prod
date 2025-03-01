import { Button } from '../ui/button';
import NavMain from './nav-main';
import MobileNav from './nav-mobile';

export default function WebHeader() {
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
                    title: 'Advocacy and Leadership',
                    route: '/programs/advocacy-leadership',
                },
                {
                    title: 'Health and Wellbeing',
                    route: '/programs/health-wellbeing',
                },
                {
                    title: 'Education and Skill Training',
                    route: '/programs/education-skills',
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
                    title: 'Partner with Us',
                    route: '/contact-us/partner',
                },
                {
                    title: 'Volunteer',
                    route: '/contact-us/volunteer',
                },
                {
                    title: 'Donate',
                    route: '/contact-us/donate',
                },
                {
                    title: 'Be a Member',
                    route: '/contact-us/membership',
                },
            ],
        },
    ];

    return (
        // sticky
        <header className="bg-primary/5 supports-[backdrop-filter]:bg-primary/5 sticky top-0 z-50 border-b backdrop-blur border-primary/10">
            <div className="mx-auto flex h-[90px] w-full items-center justify-between px-4 md:max-w-7xl">
                    <NavMain routes={webRoutes} />
                <div className="flex items-center">
                    <Button className="w-full cursor-pointer h-[42px]">Donate Now</Button>
                </div>
            </div>
        </header>
    );
}
