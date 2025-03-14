import { CarouselItem } from '@/components/ui/carousel';
import { useState } from 'react';
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from './ui/dialog';
import SliderContent from './ui/slider-content';
export default function VideoGallery() {
    const videos = [
        {
            url: 'https://www.youtube.com/embed/XRtPFGbchD4',
            banner: '/images/ytube.png',
            caption: 'Documentary 1',
        },
        {
            url: 'https://www.youtube.com/embed/iOGJ76ct8G8',
            banner: '/images/ytube.png',
            caption: 'Documentary 2',
        },
    ];

    const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

    return (
        <SliderContent title={'Videos'}>
            {videos.map((video, index) => (
                <CarouselItem className="rounded-xl md:basis-1/1" key={index}>
                    <Dialog onOpenChange={(isOpen) => !isOpen && setSelectedVideo(null)}>
                        <DialogTrigger onClick={() => setSelectedVideo(video.url)} className="w-full cursor-pointer rounded-xl">
                            <img src={video.banner} className="max-h-[540px] w-full rounded-xl object-cover hover:opacity-90" alt="" />
                        </DialogTrigger>
                        <DialogContent className="w-full overflow-hidden p-0">
                            <DialogTitle className="hidden pt-4 pl-5 lg:block">{video.caption}</DialogTitle>
                            {selectedVideo && (
                                <iframe
                                    className="w-full lg:h-[400px]"
                                    src={selectedVideo}
                                    title={video.caption}
                                    frameBorder="0"
                                    allowFullScreen
                                ></iframe>
                            )}
                        </DialogContent>
                    </Dialog>
                    <p className="text-sm text-[#585858]">{video.caption}</p>
                </CarouselItem>
            ))}
        </SliderContent>
    );
}
