/* eslint-disable @typescript-eslint/no-explicit-any */
import { Carousel, CarouselContent, CarouselNext, CarouselPrevious, useCarousel } from '@/components/ui/carousel';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button } from './button';

type SliderContentProps = {
    children:any,
    title:string
}

const SliderContent = ({children, title}:SliderContentProps) => {
    const clickPrev = useRef<HTMLButtonElement>(null);
    const clickNext = useRef<HTMLButtonElement>(null);
    const [currentSlide, setCurrentSlide] = useState(1);
    const [totalSlides, setTotalSlides] = useState(0);
    const [api, setApi] = useState<any>(null);

    useEffect(() => {
        if (!api) return;

        setTotalSlides(api.slideNodes().length);
        api.on('select', () => {
            setCurrentSlide(api.selectedScrollSnap() + 1);
        });
    }, [api]);

    return (
    <div className="mx-auto w-full">
            <div className="mb-2 flex items-center justify-between">
                <h2 className="text-[24px] lg:text-[28px] font-semibold text-[#585858]">{title}</h2>
                <div className="flex items-center gap-2">
                    <Button
                        variant={'outline'}
                        size={'icon'}
                        className="rounded-full"
                        onClick={() => {
                            clickPrev.current?.click();
                        }}
                    >
                        <ChevronLeft />
                    </Button>
                    <span className="min-w-[3rem] text-center text-sm text-muted-foreground">
                        {currentSlide} / <b> {totalSlides}</b>
                    </span>
                    <Button
                        variant={'outline'}
                        size={'icon'}
                        className="rounded-full"
                        onClick={() => {
                            clickNext.current?.click();
                        }}
                    >
                        <ChevronRight />
                    </Button>
                </div>
            </div>
            <div className="w-full">
                <Carousel
                    opts={{
                        align: 'start',
                        loop: true,
                    }}
                    orientation="horizontal"
                    className="w-full"
                    setApi={setApi}
                >
                    <CarouselContent>
                        {children}
                    </CarouselContent>
                    <CarouselPrevious className="hidden" ref={clickPrev} />
                    <CarouselNext className="hidden" ref={clickNext} />
                </Carousel>
            </div>
        </div>
  )
}

export default SliderContent
