import React from 'react';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger } from './ui/select';

function getPastYears(): number[] {
    const currentYear = new Date().getFullYear();
    const pastYears = [currentYear];
    for (let i = 1; i <= 4; i++) {
        pastYears.push(currentYear - i);
    }
    return pastYears;
}

type YearSelectProps = {
    year?: string;
    setYear?: (year: string) => void;
    className?: string;
};

const YearSelect = ({ year, setYear, className }: YearSelectProps) => {
    const pastYearsArray: number[] = getPastYears();
    const [selectedYear, setSelectedYear] = React.useState(year);

    return (
        <Select
            onValueChange={(val: string) => {
                setSelectedYear(val);
                if (setYear) {
                    setYear(val);
                }
            }}
            defaultValue={selectedYear}
        >
            {className ? (
                <SelectTrigger
                    className={`m-0 w-auto cursor-pointer border-none p-0 text-4xl font-semibold text-white shadow-none hover:opacity-90 lg:text-5xl`}
                >
                    {selectedYear}
                </SelectTrigger>
            ) : (
                <Button variant={'ghost'} asChild className={`text-primary hover:text-primary/90 active:text-primary/60'} items-center gap-1`}>
                    <SelectTrigger className={`text-primary m-0 w-auto border-none p-0 shadow-none`}>{selectedYear}</SelectTrigger>
                </Button>
            )}
            <SelectContent>
                {pastYearsArray.map((year, index) => {
                    return (
                        <SelectItem value={year} key={index} className="cursor-pointer">
                            {year}
                        </SelectItem>
                    );
                })}
            </SelectContent>
        </Select>
    );
};

export default YearSelect;
