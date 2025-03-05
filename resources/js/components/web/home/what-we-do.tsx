import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';

export default function WhatWeDo() {
    const programs = [
        {
            title: 'Economic Empowerment',
            description:
                'NAWOU’s Economic Empowerment program focuses on equipping women with the skills, resources, and networks necessary to achieve financial independence. A key initiative under this program is the NAWOU Handmade project, which supports women artisans in creating and marketing handmade products, thereby contributing to their household incomes.',
            icon: '/images/Benefit.png',
            url: '/programs/economic-empowerment',
        },
        {
            title: 'Advocacy and Leadership',
            description:
                'The Advocacy & Leadership program aims to strengthen women’s and youth’s participation in decision-making processes, governance, and civic education. Through initiatives like the Democratic Accountability Project, NAWOU enhances civic education, providing women with the knowledge and tools necessary for effective participation in governance.',
            icon: '/images/PoliticalPublicSpeaking.png',
            url: '/programs/advocacy-leadership',
        },
        {
            title: 'Health and Well-being',
            description:
                'The Health and Well-being program promotes access to quality healthcare, mental health support, and wellness programs for women and girls. By enhancing access to these essential services, NAWOU ensures that women and girls can lead healthy and fulfilling lives, contributing positively to their communities.',
            icon: '/images/Hospital.png',
            url: '/programs/health-wellbeing',
        },
        {
            title: 'Education and Skills Training',
            description:
                'NAWOU’s Education and Skills Training program is dedicated to enhancing access to education and vocational training for women and girls in Uganda. This initiative aims to equip participants with the necessary skills and knowledge to achieve financial independence and actively participate in their communities.',
            icon: '/images/EmployeeTraining.png',
            url: '/programs/education-skills',
        },
    ];

    return (
        <section className="bg-primary/5 mt-20 flex w-full px-5">
            <div className="items-center justify-center gap-10 lg:px-5 py-15 lg:py-25 lg:px-20">
                <div>
                    <span className="bg-secondary/5 text-md text-secondary rounded-2xl px-4 py-3 font-medium uppercase">What We Do</span>
                    <h2 className="text-secondary mt-4 text-4xl font-bold">Programs and Initiatives</h2>
                </div>

                <div className="mt-8 grid w-full gap-6 md:grid-cols-2">
                    {programs.map((program, index) => (
                        <Card key={index} className="w-full border-0 shadow-none">
                            <CardContent className="space-y-4 px-6 py-0">
                                <img src={program.icon} className="h-[64px] w-[64px]" />
                                <div className="flex items-center space-x-3">
                                    <h3 className="text-secondary text-2xl font-semibold">{program.title}</h3>
                                </div>
                                <p className="text-[16px] text-gray-600">{program.description}</p>
                                <Link href={program.url} preserveScroll preserveState prefetch="hover">
                                    <Button
                                        variant="link"
                                        className="text-primary flex cursor-pointer items-center space-x-1 p-0 hover:animate-pulse hover:no-underline"
                                    >
                                        <span>Learn more</span> <ArrowRight />
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
