import { Card, CardContent } from '@/components/ui/card';
import { Link } from '@inertiajs/react';
import { ExternalLink, Trash } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { ProgressiveBlur } from './motion-primitives/progressive-blur';
import { Button } from './ui/button';
import { toast } from 'sonner';

export function GalleryItem({ item }) {
    const [isHover, setIsHover] = useState(false);

    return (
        <Card key={item.id} className="relative overflow-hidden p-0" onMouseEnter={() => setIsHover(true)} onMouseLeave={() => setIsHover(false)}>
            <CardContent className="p-0">
                {item.type === 'image' ? (
                    <img src={item.url} alt={item.caption} className="h-40 w-full object-cover" />
                ) : (
                    <video controls className="h-40 w-full">
                        <source src={item.url} type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                )}
                <ProgressiveBlur
                    className="pointer-events-none absolute bottom-0 left-0 h-[5%] w-full"
                    blurIntensity={0.5}
                    animate={isHover ? 'visible' : 'hidden'}
                    variants={{
                        hidden: { opacity: 0 },
                        visible: { opacity: 1 },
                    }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                />
                <motion.div
                    className="absolute bg-white flex justify-between bottom-0 left-0 w-full  p-0"
                    animate={isHover ? 'visible' : 'hidden'}
                    variants={{
                        hidden: { opacity: 0 },
                        visible: { opacity: 1 },
                    }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                >
                    <Link as="button" onSuccess={()=>{
                        toast.success('Item trashed!', {
                            description: `Your ${item.type} has been deleted from the gallery.`,
                            closeButton: true,
                        });
                    }} method="delete" href={route('gallery')} data={{ id: item.id }}>
                        <Button variant={'link'} className="m-0 p-0" size={'sm'}>
                            <Trash />
                        </Button>
                    </Link>

                    <a href={`${item.url}?preview=true`} target="_blank">
                        <Button variant={'link'} className="m-0 p-0" size={'sm'}>
                            <ExternalLink />
                        </Button>
                    </a>
                </motion.div>
            </CardContent>
        </Card>
    );
}
