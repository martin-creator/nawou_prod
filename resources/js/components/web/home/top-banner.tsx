import { TextLoop } from '@/components/motion-primitives/text-loop';
import { Button } from '@/components/ui/button';

export default function TopBanner() {
    return (
        <>
            <section className="bg-white px-4 pt-15 pb-10 text-center lg:pt-20 lg:pb-0">
                <h1 className="scroll-m-20 text-4xl leading-10 font-bold tracking-tight lg:text-6xl lg:leading-20">
                    Empowering
                    <TextLoop
                        className="ml-3 p-0"
                        transition={{
                            type: 'spring',
                            stiffness: 500,
                            damping: 90,
                            mass: 10,
                        }}
                        interval={5}
                        variants={{
                            initial: {
                                y: 20,
                                rotateX: 90,
                                opacity: 0,
                                filter: 'blur(4px)',
                            },
                            animate: {
                                y: 0,
                                rotateX: 0,
                                opacity: 1,
                                filter: 'blur(0px)',
                            },
                            exit: {
                                y: -20,
                                rotateX: -90,
                                opacity: 0,
                                filter: 'blur(4px)',
                            },
                        }}
                    >
                        <span className="text-primary italic">Women,</span>
                        <span className="text-primary italic">Women,</span>
                    </TextLoop>
                    <br /> Transforming Communities.
                </h1>
                <p className="mx-auto mt-0 max-w-4xl text-[20px] font-medium text-gray-600">
                    Empowering women in Uganda to create sustainable futures and transform communities.
                </p>
                <div className="mt-6 flex flex flex-col lg:flex-row justify-center gap-4">
                    <Button className="bg-primary hover:primary/7 h-[42px] lg:w-[152px] cursor-pointer rounded-lg px-6 py-2 text-white">
                        Donate Now
                    </Button>
                    <Button
                        variant="outline"
                        className="border-primary text-primary hover:text-primary h-[42px] lg:w-[152px] cursor-pointer rounded-lg px-6 py-2"
                    >
                        Learn more
                    </Button>
                </div>
            </section>
            <img src="/images/hero.png" className="object-contain md:object-cover" />
        </>
    );
}
