import { Button } from '@/components/ui/button';
import { Link } from '@inertiajs/react';
import { X } from 'lucide-react';
import { useEffect, useState } from 'react';

// Utility function to adjust color brightness
const adjustColor = (color: string, amount: number): string => {
    const clamp = (num: number) => Math.min(Math.max(num, 0), 255);

    // Remove the leading '#' if it exists
    const hex = color.replace('#', '');

    // Parse the hex values
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);

    // Adjust each color component
    const adjustR = clamp(r + amount);
    const adjustG = clamp(g + amount);
    const adjustB = clamp(b + amount);

    // Convert back to hex
    const getHex = (n: number) => {
        const hex = n.toString(16);
        return hex.length === 1 ? '0' + hex : hex;
    };

    return `#${getHex(adjustR)}${getHex(adjustG)}${getHex(adjustB)}`;
};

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

/**
 * Get dismissed notifications from local storage
 */
const getDismissedNotifications = (): number[] => {
    const dismissed = localStorage.getItem('dismissedNotifications');
    return dismissed ? JSON.parse(dismissed) : [];
};

/**
 * Save dismissed notification to local storage
 */
const saveDismissedNotification = (id: number) => {
    const dismissed = getDismissedNotifications();
    localStorage.setItem('dismissedNotifications', JSON.stringify([...dismissed, id]));
};

interface NotificationBarProps {
    notification: NotificationBanner;
}

export const NotificationBar = ({ notification }: NotificationBarProps) => {
    const [isVisible, setIsVisible] = useState(true);
    const [isDismissed, setIsDismissed] = useState(false);

    useEffect(() => {
        // Check if notification was previously dismissed
        const dismissed = getDismissedNotifications();
        if (dismissed.includes(notification.id)) {
            setIsDismissed(true);
        }
    }, [notification.id]);

    if (!isVisible || isDismissed) return null;

    // Get default styling based on type
    const getDefaultColors = () => {
        switch (notification.type) {
            case 'error':
                return { bg: '#FEF2F2', text: '#991B1B', border: '#FEE2E2' };
            case 'success':
                return { bg: '#F0FDF4', text: '#166534', border: '#DCFCE7' };
            case 'warning':
                return { bg: '#FFFBEB', text: '#92400E', border: '#FEF3C7' };
            default: // info
                return { bg: '#EFF6FF', text: '#1E40AF', border: '#DBEAFE' };
        }
    };

    const defaultColors = getDefaultColors();

    // Combine custom colors with defaults
    const style = {
        backgroundColor: notification.bg_color || defaultColors.bg,
        color: notification.text_color || defaultColors.text,
        borderBottom: `1px solid ${notification.bg_color ? adjustColor(notification.bg_color, -10) : defaultColors.border}`,
    };

    // Adjust button colors based on notification colors
    const buttonStyle = notification.bg_color
        ? {
              backgroundColor: adjustColor(notification.bg_color, 10),
              color: notification.text_color || 'inherit',
              border: `1px solid ${adjustColor(notification.bg_color, -15)}`,
              ':hover': {
                  backgroundColor: adjustColor(notification.bg_color, 20),
              },
          }
        : {};

    const handleDismiss = () => {
        setIsVisible(false);
        if (notification.is_dismissible) {
            saveDismissedNotification(notification.id);
            setIsDismissed(true);
        }
    };

    return (
        <div style={style} className="top-0 right-0 left-0 z-90 w-full shadow-sm transition-all duration-300 ease-in-out" role="alert">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1">
                <span className="font-medium">{notification.message}</span>

                <div className="flex items-center gap-2">
                    {notification.link_url && (
                        <Button style={buttonStyle} size="sm" className="transition-colors duration-200" asChild>
                            <Link href={notification.link_url}>{notification.link_text || 'Learn More'}</Link>
                        </Button>
                    )}

                    {notification.is_dismissible && (
                        <Button
                            style={buttonStyle}
                            size="icon"
                            className="h-6 w-6 opacity-75 transition-colors duration-200 hover:opacity-100"
                            onClick={handleDismiss}
                        >
                            <X className="h-4 w-4" />
                            <span className="sr-only">Dismiss</span>
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
};
