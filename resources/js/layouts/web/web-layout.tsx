import { NotificationBar } from '@/components/notification-bar';
import DonateBanner from '@/components/web/donate-banner';
import WebFooter from '@/components/web/footer';
import WebHeader from '@/components/web/header';
import { Toaster } from "@/components/ui/sonner";
import { usePage } from '@inertiajs/react';

interface NotificationBanner {
    id: number;
    message: string;
    type: 'info' | 'warning' | 'success' | 'error';
    bg_color: string | null;
    text_color: string | null;
    is_dismissible: boolean;
    link_url: string | null;
    link_text: string | null;
}


interface AppLayoutProps {
    children: React.ReactNode;
}
export default function WebLayout({ children }: AppLayoutProps) {
    const page = usePage<{ notifications: NotificationBanner[] }>();
    const { notifications } = page.props;
    
    // Calculate top padding based on number of active notifications
    const notificationCount = notifications?.length || 0;
    const paddingTop = `${notificationCount * 44}px`; // 44px is approximate height of each notification

    return (
        <div className="bg-background relative flex min-h-svh flex-col">
            {/* Show notification banners if they exist */}
            {notifications?.map((notification: NotificationBanner) => (
                <NotificationBar key={notification.id} notification={notification} />
            ))}
            
            <div className="border-grid flex flex-1 flex-col">
                <WebHeader />
                <main className="flex flex-1 flex-col">{children}</main>
                <Toaster richColors expand invert />
                <DonateBanner />
                <WebFooter />
            </div>
        </div>
    );
}
