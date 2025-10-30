import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';

import { format } from 'date-fns';

const formSchema = z.object({
    message: z.string().min(1, 'Message is required').max(255),
    type: z.enum(['info', 'warning', 'success', 'error']),
    bg_color: z.string().nullable(),
    text_color: z.string().nullable(),
    is_active: z.boolean(),
    start_at: z.date().nullable(),
    end_at: z.date().nullable(),
    is_dismissible: z.boolean(),
    link_url: z.string().url().nullable(),
    link_text: z.string().max(50).nullable(),
    priority: z.number().int().min(0),
});

interface NotificationFormProps {
    notification?: z.infer<typeof formSchema>;
    onSubmit: (data: z.infer<typeof formSchema>) => void;
}

export function NotificationForm({ notification, onSubmit }: NotificationFormProps) {
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: notification || {
            message: '',
            type: 'info',
            bg_color: "#B32A81",
            text_color: "#FFFFFF",
            is_active: true,
            start_at: null,
            end_at: null,
            is_dismissible: true,
            link_url: null,
            link_text: null,
            priority: 0,
        },
    });

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Message</FormLabel>
                            <FormControl>
                                <Input {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="type"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Type</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select notification type" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    <SelectItem value="info">Info</SelectItem>
                                    <SelectItem value="warning">Warning</SelectItem>
                                    <SelectItem value="success">Success</SelectItem>
                                    <SelectItem value="error">Error</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <div className="grid grid-cols-2 gap-4">
                    <FormField
                        control={form.control}
                        name="bg_color"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Background Color</FormLabel>
                                <FormControl>
                                    <Input type="color" {...field} value={field.value || '#ffffff'} />
                                </FormControl>
                                <FormDescription>Optional custom background color</FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="text_color"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Text Color</FormLabel>
                                <FormControl>
                                    <Input type="color" {...field} value={field.value || '#000000'} />
                                </FormControl>
                                <FormDescription>Optional custom text color</FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <FormField
                        control={form.control}
                        name="start_at"
                        render={({ field }) => (
                            <FormItem className="flex flex-col">
                                <FormLabel>Start Date</FormLabel>
                                <FormControl>
                                    <Input 
                                        type="date"
                                        value={field.value ? format(field.value, 'yyyy-MM-dd') : ''}
                                        onChange={(e) => {
                                            const date = e.target.value ? new Date(e.target.value) : null;
                                            field.onChange(date);
                                        }}
                                        min={format(new Date(), 'yyyy-MM-dd')}
                                    />
                                </FormControl>
                                <FormDescription>Optional start date</FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="end_at"
                        render={({ field }) => (
                            <FormItem className="flex flex-col">
                                <FormLabel>End Date</FormLabel>
                                <FormControl>
                                    <Input 
                                        type="date"
                                        value={field.value ? format(field.value, 'yyyy-MM-dd') : ''}
                                        onChange={(e) => {
                                            const date = e.target.value ? new Date(e.target.value) : null;
                                            const startDate = form.getValues('start_at');
                                            if (date && startDate && date <= startDate) {
                                                return;
                                            }
                                            field.onChange(date);
                                        }}
                                        min={format(form.getValues('start_at') || new Date(), 'yyyy-MM-dd')}
                                    />
                                </FormControl>
                                <FormDescription>Optional end date</FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <FormField
                        control={form.control}
                        name="link_url"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Link URL</FormLabel>
                                <FormControl>
                                    <Input {...field} type="url" value={field.value || ''} />
                                </FormControl>
                                <FormDescription>Optional link URL</FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="link_text"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Link Text</FormLabel>
                                <FormControl>
                                    <Input {...field} value={field.value || ''} />
                                </FormControl>
                                <FormDescription>Optional link text</FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <FormField
                    control={form.control}
                    name="priority"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Priority</FormLabel>
                            <FormControl>
                                <Input type="number" min="0" {...field} onChange={e => field.onChange(+e.target.value)} />
                            </FormControl>
                            <FormDescription>Higher priority notifications appear first</FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <div className="flex flex-col gap-4">
                    <FormField
                        control={form.control}
                        name="is_active"
                        render={({ field }) => (
                            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                                <div className="space-y-0.5">
                                    <FormLabel>Active</FormLabel>
                                    <FormDescription>
                                        Show or hide this notification
                                    </FormDescription>
                                </div>
                                <FormControl>
                                    <Switch
                                        checked={field.value}
                                        onCheckedChange={field.onChange}
                                    />
                                </FormControl>
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="is_dismissible"
                        render={({ field }) => (
                            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                                <div className="space-y-0.5">
                                    <FormLabel>Dismissible</FormLabel>
                                    <FormDescription>
                                        Allow users to dismiss this notification
                                    </FormDescription>
                                </div>
                                <FormControl>
                                    <Switch
                                        checked={field.value}
                                        onCheckedChange={field.onChange}
                                    />
                                </FormControl>
                            </FormItem>
                        )}
                    />
                </div>

                <Button type="submit">
                    {notification ? 'Update Notification' : 'Create Notification'}
                </Button>
            </form>
        </Form>
    );
}