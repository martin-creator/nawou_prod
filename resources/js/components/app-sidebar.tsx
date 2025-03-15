import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import { BookOpen, BookOpenText, FileStack, FileText, Folder, Globe, Grid, Images, LayoutGrid, Rss, Speech } from 'lucide-react';
import AppLogo from './app-logo';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        url: '/admin',
        icon: LayoutGrid,
    },
    {
        title: 'News & Blogs',
        url: '/admin/news-blog',
        icon: Rss,
    },
    {
        title: 'About Us', // Team, Video link, FaQs, Testimonials
        url: '/admin/about',
        icon: BookOpenText,
    },
    {
        title: 'Reports', // years, files to download, stats
        url: '/admin/reports',
        icon: FileText,
    },
    {
        title: 'Training Materials', // years, files to download, stats
        url: '/admin/training-materials',
        icon: FileStack,
    },
    {
        title: 'Gallery', // videos, images
        url: '/admin/gallery',
        icon: Images,
    },
    {
        title: 'Contact & Whistleblower', // videos, images
        url: '/admin/contact',
        icon: Speech,
    },
];

const footerNavItems: NavItem[] = [
    {
        title: 'Website Preview',
        url: route('home'),
        icon: Globe,
    }
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="offcanvas" variant="floating">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/dashboard" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
