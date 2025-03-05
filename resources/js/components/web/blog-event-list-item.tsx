import { Button } from '../ui/button';

type Item = {
    title: string;
    image: string;
    content: string;
    date: any;
    event_date?: string;
    type: 'news' | 'events';
};

type ItemProps = {
    item: Item;
};

const BlogEventListItem = ({ item }: ItemProps) => {
    return (
        <div className="hover:border-secondary/10 border-secondary/5 flex w-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border bg-white">
            <div className='relative'>
                <img src={item.image} alt={item.title} className="max-h-[200px] w-full object-cover" />
                <span className="absolute top-3 right-3 bg-primary text-white text-sm px-[16px] py-[10px] rounded-full uppercase">{item.type}</span>
                <div className="p-[20px]">
                    <p className="text-sm text-[#585858]">{item.date?.toDateString()}</p>
                    <h2 className="text-secondary text-md mt-[8px] lg:text-xl">{item.title}</h2>
                    <p className="mt-[8px] text-[#585858]">{item.content}</p>
                </div>
            </div>

            <div className="pt-[12px] pb-[20px] pl-[20px]">
                <Button className="border-primary text-primary hover:text-primary" variant={item.type == 'events' ? 'outline' : 'link'}>
                    {item.type == 'events'?'Register Now':'Read More'}
                </Button>
            </div>
        </div>
    );
};

export default BlogEventListItem;
