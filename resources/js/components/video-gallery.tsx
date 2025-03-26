import { CarouselItem } from '@/components/ui/carousel';
import { useState } from 'react';
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from './ui/dialog';
import SliderContent from './ui/slider-content';
export default function VideoGallery({ videos = [] }) {
    const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

    return (
        <SliderContent title={'Videos'}>
            {videos?.map((video, index) => {
                return (
                    <CarouselItem className="rounded-xl md:basis-1/1" key={index}>
                        {video.banner_url ? (
                            <Dialog onOpenChange={(isOpen) => !isOpen && setSelectedVideo(null)}>
                                <DialogTrigger onClick={() => setSelectedVideo(video?.url)} className="h-full w-full cursor-pointer rounded-xl p-0">
                                    <img
                                        src={video?.banner_url || '/images/ytube.png'}
                                        className="max-h-[540px] w-full rounded-xl bg-gray-100 object-cover hover:opacity-90"
                                        alt=""
                                    />
                                </DialogTrigger>
                                <DialogContent className="max-h-[calc(100%-90px)] w-full overflow-hidden p-0 md:max-w-3xl">
                                    <DialogTitle className="hidden pt-4 pl-5 lg:block">{video?.caption}</DialogTitle>
                                    {selectedVideo && (
                                        <iframe
                                            className="min-h-[540px] w-full"
                                            src={selectedVideo}
                                            title={video?.caption}
                                            frameBorder="0"
                                            allowFullScreen
                                        ></iframe>
                                    )}
                                </DialogContent>
                            </Dialog>
                        ) : (
                            <iframe
                                className="min-h-[200px] w-full lg:min-h-[540px]"
                                src={video?.url}
                                title={video?.caption}
                                frameBorder="0"
                                allowFullScreen
                            ></iframe>
                        )}
                        {video?.caption && <p className="text-sm text-[#585858] capitalize">{video?.caption}</p>}
                    </CarouselItem>
                );
            })}
        </SliderContent>
    );
}
