import { Card, CardContent } from './ui/card';

type Member = {
    name: string;
    title: string;
    avatar: string;
    description?: string;
    isTopAdmin?: boolean;
};

type TeamMember = {
    member: Member;
};

export const TeamMember = ({ member }: TeamMember) => {
    return (
        <Card className="border-primary border-sm w-full border-1 border-[#0D1F540D] shadow-xl shadow-[#0D1F540D] cursor-pointer">
            <CardContent className="flex flex-col items-center space-y-4 px-6 py-0">
                <img src={member.avatar} className="w-[196px] rounded-full object-cover" />
                <div className="flex flex-col items-center space-x-3 text-center">
                    <h3 className="text-secondary text-[24px] font-semibold">{member.name}</h3>
                    <p className="text-primary text-[20px] font-semibold">{member.title}</p>
                    {member.description && member.isTopAdmin && (
                        <p className="mt-[19px] text-left text-[19px] font-medium text-[#585858]">{member.description}</p>
                    )}
                </div>
            </CardContent>
        </Card>
    );
};
