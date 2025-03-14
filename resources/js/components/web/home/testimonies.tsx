import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import { useIsMobile } from '@/hooks/use-mobile';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
import TestimonialListLtem from '../testimonial-list-item';

type TestinonyProps = {
    title?: string;
    subtitle?: string;
    simple?: boolean;
};

export default function Testimonies({ title = 'Testimonials', subtitle = 'What They Say', simple = false }: TestinonyProps) {
    const isMobile = useIsMobile();
    const testimonies = [
        {
            message:
                'Joining NAWOU taught me financial literacy and improved my business skills. Today, I run a thriving catering service and mentor other women in my community to follow their dreams.',
            person_name: 'Amina K.',
            person_title: 'Entrepreneur',
            person_avatar: '/images/amina.jpg',
        },
        {
            message:
                'Our company partnered with NAWOU for a women’s leadership project, and the results were outstanding. We were inspired by their commitment to empowering women and creating meaningful change.',
            person_name: 'Mark R.',
            person_title: 'Corporate Partner',
            person_avatar: '/images/mark.jpg',
        },
        {
            message:
                'We sourced event décor through NAWOU Handmade, and it was stunning! The stories behind the products made our event even more special.',
            person_name: 'Sophia L.',
            person_title: 'Event Organizer',
            person_avatar: '/images/sophia.jpg',
        },
    ];
    return (
        <section className="bg-secondary/5 w-full items-center py-15 lg:py-25">
            <div className="w-full px-5 lg:px-20">
                <div className={simple?"py-0":"py-5"}>
                    {subtitle && (
                        <span className="bg-secondary/5 text-md text-secondary rounded-2xl px-4 py-3 font-medium uppercase">What They Say</span>
                    )}
                    <h2 className={`text-secondary text-4xl ${simple ? 'font-semibold' : 'mt-4 font-bold'}`}>{title}</h2>
                </div>
                {!simple && (
                    <>
                        <div className="mt-5 grid w-full grid-cols-3 items-center">
                            <div className="col-span-12 lg:col-span-1">
                                <blockquote className="text-secondary mb-5 text-3xl font-medium lg:mt-6 lg:mb-0">
                                    “We have seen changes in our village communities” <br />- Ongom Severino Opoko.
                                </blockquote>
                            </div>
                            <div className="col-span-12 lg:col-span-2 lg:px-10">
                                <img src="/images/ytube.png" alt="" />
                            </div>
                        </div>
                    </>
                )}
                <div className="mx-auto mt-5 w-full py-5 lg:py-10">
                    <Swiper
                        spaceBetween={40}
                        slidesPerView={isMobile ? 1.2 : 2.2}
                        loop
                        centeredSlides={false}
                        pagination={false}
                        grabCursor={true}
                        modules={[Pagination]}
                    >
                        {testimonies.map((item, index) => (
                            <SwiperSlide key={index} className="min-h-[354px]">
                                <TestimonialListLtem testimony={item} key={index} />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
                {!simple && (
                    <div className="w-full pt-20 text-center">
                        <p>Support More Women Like Amina – Shop, Donate, or Partner with Us!</p>
                    </div>
                )}
            </div>
        </section>
    );
}
