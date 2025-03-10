import React from 'react';
import { Button } from '../ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger } from '../ui/select';

type AnnualReportProps = {
    className?: string;
    title?: string;
    subtitle?: string;
};

function getPastYears(): number[] {
    const currentYear = new Date().getFullYear();
    const pastYears = [currentYear];
    for (let i = 1; i <= 4; i++) {
        pastYears.push(currentYear - i);
    }
    return pastYears;
}

export default function AnnualReport({ className = 'bg-secondary/5', title = 'Annual Report', subtitle = 'What We Achieved' }: AnnualReportProps) {
    const pastYearsArray: number[] = getPastYears();
    const [selectedYear, setSelectedYear] = React.useState(pastYearsArray[0]);

    return (
        <section className={`${className} flex w-full items-center justify-between overflow-hidden py-10 lg:max-h-[714px] lg:py-15`}>
            <div className="w-full items-center justify-center px-5 lg:max-w-7xl lg:px-20">
                <div className="py-5">
                    {subtitle && (
                        <span className="bg-secondary/5 text-secondary rounded-2xl px-4 py-3 text-[20px] font-medium uppercase">{subtitle}</span>
                    )}
                    <h2 className="text-secondary mt-4 text-[32px] font-bold">{title}</h2>
                </div>

                <div className="flex flex-col items-center gap-6 lg:flex-row">
                    <img src="/images/books.png" alt="" className="w-[360px]" />
                    <div className="flex flex-col lg:px-[80px]">
                        <h2 className="text-secondary mt-0 flex items-center gap-1 text-2xl font-medium">
                            Our impact in{' '}
                            <Select onValueChange={setSelectedYear} defaultValue={selectedYear}>
                                <Button variant={'ghost'} asChild className="text-primary hover:text-primary/90 active:text-primary/60 items-center gap-1">
                                    <SelectTrigger className="m-0 w-auto border-none p-0 shadow-none text-primary">
                                        {selectedYear}
                                    </SelectTrigger>
                                </Button>
                                <SelectContent>
                                    {pastYearsArray.map((year, index) => {
                                        return (
                                            <SelectItem value={year} key={index} className='cursor-pointer'>
                                                {year}
                                            </SelectItem>
                                        );
                                    })}
                                </SelectContent>
                            </Select>
                        </h2>
                        <p className="text-secondary mt-4">See how we've transformed lives this past year.</p>

                        <div className="mt-6 flex flex-col justify-center gap-4 lg:flex-row">
                            <Button
                                variant="outline"
                                className="hover:bg-primary/2 border-primary hover:text-primary text-primary h-[42px] rounded-lg bg-white px-10 py-2 lg:h-[46px]"
                            >
                                View Full Report
                            </Button>
                            <Button className="h-[42px] rounded-lg px-10 py-2 lg:h-[46px]">Download Report</Button>
                        </div>
                    </div>
                </div>
            </div>
            {subtitle && (
                <div className="hidden h-full w-[700px] items-center lg:block">
                    <img src="/images/report-bg.png" alt="" className="h-[700px] w-full object-cover" />
                </div>
            )}
        </section>
    );
}
