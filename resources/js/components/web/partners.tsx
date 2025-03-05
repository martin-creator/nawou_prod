import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';

export const PartnerLogos = () => {
    const parnersList = [
        {
            title: 'Enhanced Integrated Framework',
            logo: '/images/partners/eif.png',
        },
        {
            title: 'Ugandan Crafts',
            logo: '/images/partners/crafts.png',
        },
        {
            title: 'We Effect',
            logo: '/images/partners/we-effect.png',
        },
        {
            title: 'Fokus',
            logo: '/images/partners/fokus.png',
        },
        {
            title: 'OXFAM',
            logo: '/images/partners/oxfarm.png',
        },
        {
            title: 'Irish Aid',
            logo: '/images/partners/irish-aid.png',
        },
        {
            title: 'Spotlight Initiative',
            logo: '/images/partners/spotlight.png',
        },
        {
            title: 'Woman Kind World Wide',
            logo: '/images/partners/woman-kind.png',
        },
        {
            title: 'Ministry Of Tourism, Wildlife And Antiquities',
            logo: '/images/partners/ministry-of-tourism.png',
        },
        {
            title: 'Un Women',
            logo: '/images/partners/un-women.png',
        },
    ];
    return (
        <div className="mb-5 grid grid-cols-2 items-center md:grid-cols-3 lg:grid-cols-5 lg:gap-5">
            {parnersList.map((partner, ind) => (
                <TooltipProvider key={ind}>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <img className="aspect-3/2 border hover:border-primary/10 border-white bg-white p-2 h-[90px] w-full object-contain cursor-pointer rounded-xl" src={partner.logo} alt={partner.logo} key={ind} />
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>{partner.title}</p>
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            ))}
        </div>
    );
};
