import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Link, usePage } from '@inertiajs/react';
import AppLogoIcon from '../app-logo-icon';
import { cn } from '@/lib/utils';

export default function WebFooter() {
    const page = usePage();
    const footerRoutes = [
        {
            title: 'About',
            route: '/about',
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
            title: 'Donate',
            route: '/donate',
        },
        {
            title: 'Contact Us',
            route: '/contact-us',
        },
        {
            title: 'Whistleblower',
            route: '/contact-us/whistleblower',
        },
    ];
    return (
        <footer className="bg-primary/5 border-primary/10 border-t pt-[60px] pb-[20px] text-gray-700 lg:pt-[30px] dark:bg-gray-900 dark:text-gray-300">
            <div className="mx-auto px-4 md:max-w-7xl">
                <div className="grid grid-cols-1 gap-0 sm:grid-cols-1 lg:grid-cols-4">
                    {/* Left Section - Logo and Contact Info (Spans 2 Columns on Large Screens) */}
                    <div className="lg:col-span-2">
                        <Link href={route('home')} as="a" className="w-full bg-red-500" prefetch={'hover'}>
                            <AppLogoIcon className="mb-4 h-[80px] w-[125px]" />
                        </Link>
                        <div className="flex flex-col gap-1">
                            <p className="text-[16px]">
                                <strong className="font-medium">Address:</strong> Plot 1 Coronation Rd, Bakuli Old Kampala, off Hoima Road.
                            </p>
                            <p className="text-[16px]">
                                <strong className="font-semibold">Phone:</strong> +256 (0) 414 258963, +256 (0) 752 312303 or 780 257961
                            </p>
                            <p className="text-[16px]">
                                <strong className="font-semibold">Postal Address:</strong> P.O.Box 1663, Kampala Uganda
                            </p>
                            <p className="text-[16px]">
                                <strong className="font-semibold">Email:</strong>{' '}
                                <a href="mailto:nawou@nawouganda.org" className="text-primary hover:underline">
                                    nawou@nawouganda.org
                                </a>
                            </p>
                        </div>

                        {/* Social Icons */}
                        <div className="mt-4 flex space-x-4">
                            <a href="#" className="hover:text-primary text-gray-600">
                                <img src="/images/facebook.png" className="w-6" />
                            </a>
                            <a
                                href="https://www.linkedin.com/company/national-association-of-women-s-organizations-in-uganda-nawou/"
                                className="hover:text-primary text-gray-600"
                            >
                                <img src="/images/linkedin.png" className="w-6" />
                            </a>

                            <a href="https://x.com/NAWOUga" className="hover:text-primary text-gray-600">
                                <img src="/images/x-twitter.png" className="w-6" />
                            </a>
                            <a href="#" className="hover:text-primary text-gray-600">
                                <img src="/images/youtube.png" className="w-6" />
                            </a>

                            <a href="https://www.instagram.com/nawouganda" className="hover:text-primary text-gray-600">
                                <img src="/images/instagram.png" className="w-6" />
                            </a>
                        </div>
                    </div>

                    {/* Middle Section - Links */}
                    <div className="pt-8 lg:pt-0">
                        <h3 className="mb-2 text-lg font-semibold">Links</h3>
                        <ul className="space-y-2">
                            {footerRoutes.map((item, ind) => (
                                <li key={ind}>
                                    <Link href={item.route} className={cn("hover:text-primary hover:underline text-[18px]",page.url === item.route&&'text-primary')}>
                                        {item.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Right Section - Newsletter */}
                    <div className="pt-8 lg:pt-0">
                        <h3 className="mb-0 text-lg font-semibold">Subscribe to our Newsletter</h3>
                        <p className="mb-3 text-xs">To get updates delivered straight to your inbox</p>
                        <div className="space-y-3">
                            <Input type="text" placeholder="Your Name" className="border-primary/10 h-[50px] bg-white shadow-none dark:bg-gray-800" />
                            <Input
                                type="email"
                                placeholder="Your Email"
                                className="border-primary/10 h-[50px] bg-white shadow-none dark:bg-gray-800"
                            />
                            <Button className="bg-primary hover:bg-primary/90 h-[42px] w-full">Subscribe Now</Button>
                        </div>
                    </div>
                </div>

                {/* Footer Bottom */}
                <div className="border-primary mt-8 border-t pt-4 text-center">
                    <p className="text-md font-medium">
                        &copy; Copyright {new Date().getFullYear()}. All rights reserved by{' '}
                        <Link href={route('home')} className="text-primary">
                            {page.props?.name}
                        </Link>
                    </p>
                </div>
            </div>
        </footer>
    );
}
