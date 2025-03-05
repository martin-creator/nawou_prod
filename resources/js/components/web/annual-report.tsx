import { ChevronDown } from 'lucide-react';
import { Button } from '../ui/button';

export default function AnnualReport() {
    return (
        <section className="bg-secondary/5 lg:max-h-[714px] flex py-15 lg:py-25 items-center w-full justify-between overflow-hidden">
            <div className="w-full items-center justify-center px-5 lg:max-w-7xl lg:px-20">
                <div className="py-5">
                    <span className="bg-secondary/5 text-md text-secondary rounded-2xl px-4 py-3 font-medium uppercase">What We Achieved</span>
                    <h2 className="text-secondary mt-4 text-4xl font-bold">Annual Report</h2>
                </div>

                <div className="flex flex-col items-center lg:flex-row gap-6">
                    <img src="/images/books.png" alt="" className="w-[360px]" />
                    <div className="flex flex-col lg:px-[80px]">
                        <h2 className="text-secondary mt-0 flex items-center gap-1 text-2xl font-medium">
                            Our impact in{' '}
                            <Button variant={'ghost'} className="text-primary hover:text-primary/90 active:text-primary/60 flex items-center gap-1">
                                2024 <ChevronDown />
                            </Button>
                        </h2>
                        <p className="text-secondary mt-4">See how we've transformed lives this past year.</p>

                        <div className="mt-6 flex flex-col lg:flex-row justify-center gap-4">
                            <Button
                                variant="outline"
                                className="hover:bg-primary/2 h-[42px] lg:h-[46px] rounded-lg bg-white px-10 py-2 border-primary hover:text-primary text-primary"
                            >
                                View Full Report
                            </Button>
                            <Button className="h-[42px] lg:h-[46px] rounded-lg px-10 py-2">
                                Download Report
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="hidden items-center h-full w-[700px] lg:block">
                <img src="/images/report-bg.png" alt="" className="object-cover w-full h-[700px]" />
            </div>
        </section>
    );
}
