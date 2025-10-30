import { AppContent } from '@/components/app-content';
import { AppShell } from '@/components/app-shell';
import { AppSidebar } from '@/components/app-sidebar';
import { AppSidebarHeader } from '@/components/app-sidebar-header';
import { Toaster } from '@/components/ui/sonner';
import { type BreadcrumbItem } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { Info } from 'lucide-react';
import React from 'react';

export default function AppSidebarLayout({ children, breadcrumbs = [] }: { children: React.ReactNode; breadcrumbs?: BreadcrumbItem[] }) {
    const { isMaintenance } = usePage<{ isMaintenance: boolean }>().props;

    return (
        <AppShell variant="sidebar">
            <AppSidebar />
            <AppContent variant="sidebar" className="relative">
                {/* Top fixed notification */}
                {isMaintenance? (
                    <Link
                        href="/panel/settings/maintenance"
                        className="bg-primary fixed top-0 right-0 left-0 z-10 flex items-center justify-center gap-2 py-1 text-white shadow-md"
                    >
                        <Info size={18} />
                        <span>Website Under Maintenance</span>
                    </Link>
                ):null}

                <div className={isMaintenance ? 'mt-4' : ''}>
                    <AppSidebarHeader breadcrumbs={breadcrumbs} />
                    {children}
                </div>

                <Toaster richColors expand invert />
            </AppContent>
        </AppShell>
    );
}
