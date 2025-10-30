import { TitleBanner } from '@/components/web/title-banner';
import WebLayout from '@/layouts/web/web-layout';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Deferred, Head, Link, usePage } from '@inertiajs/react';
import { Briefcase, Calendar, Clock, Download, ExternalLink, Loader, MapPin } from 'lucide-react';
import { format } from 'date-fns';
import { useState } from 'react';

interface Career {
    id: number;
    title: string;
    description: string;
    requirements: string;
    how_to_apply: string;
    thumbnail_image?: string;
    attachment_file?: string;
    status: 'active' | 'inactive';
    deadline: string;
}

const CareerCard = ({ career }: { career: Career }) => {
    const isExpired = new Date(career.deadline) < new Date();
    const [showDetails, setShowDetails] = useState(false);

    return (
        <>
            <div className="relative overflow-hidden rounded-lg border bg-white shadow-sm transition-all hover:shadow-md">
                <img
                    src={career.thumbnail_image || '/images/careers.png'}
                    alt={career.title}
                    className="h-48 w-full object-cover"
                />
                
                {/* Status Badge */}
                <div className={`absolute right-2 top-2 rounded-full px-3 py-1 text-xs font-semibold 
                    ${isExpired ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                    {isExpired ? 'Expired' : 'Active'}
                </div>

                <div className="p-5">
                    <h3 className="mb-2 text-xl font-semibold text-gray-900">{career.title}</h3>
                    
                    <div className="mb-4 flex flex-wrap gap-3 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            <span>Deadline: {format(new Date(career.deadline), 'PPP')}</span>
                        </div>
                    </div>

                    <p className="mb-4 text-gray-600 line-clamp-3">{career.description}</p>

                    <div className="space-y-4">
                        {/* Requirements Preview */}
                        <div>
                            <h4 className="mb-1 font-semibold text-gray-900">Key Requirements:</h4>
                            <ul className="list-inside list-disc space-y-1 text-sm text-gray-600">
                                {career.requirements.split('\n').slice(0, 3).map((req, index) => (
                                    <li key={index}>{req.replace('- ', '')}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="flex gap-2">
                            <Button 
                                className="w-full" 
                                variant="default"
                                onClick={() => setShowDetails(true)}
                            >
                                View Details
                                <ExternalLink className="ml-2 h-4 w-4" />
                            </Button>
                            {career.attachment_file && (
                                <Button variant="outline" asChild>
                                    <Link href={career.attachment_file}>
                                        <Download className="h-4 w-4" />
                                    </Link>
                                </Button>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Job Details Modal */}
            <Dialog open={showDetails} onOpenChange={setShowDetails}>
                <DialogContent className="max-h-[85vh] overflow-hidden md:max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>{career.title}</DialogTitle>
                    </DialogHeader>

                    {/* Status & Deadline */}
                    <div className="flex flex-wrap items-center gap-4">
                        <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold 
                            ${isExpired ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                            {isExpired ? 'Expired' : 'Active'}
                        </span>
                        <span className="flex items-center gap-1 text-sm text-gray-600">
                            <Calendar className="h-4 w-4" />
                            Deadline: {format(new Date(career.deadline), 'PPP')}
                        </span>
                    </div>

                    <div className="scrollbar-thin -mr-6 max-h-[calc(85vh-8rem)] overflow-y-auto pr-6">
                        {/* Description */}
                        <div className="mb-6">
                            <h3 className="mb-2 text-lg font-semibold">Job Description</h3>
                            <p className="whitespace-pre-wrap text-gray-600">{career.description}</p>
                        </div>

                        {/* Requirements */}
                        <div className="mb-6">
                            <h3 className="mb-2 text-lg font-semibold">Requirements</h3>
                            <ul className="list-inside list-disc space-y-2 text-gray-600">
                                {career.requirements.split('\n').map((req, index) => (
                                    <li key={index}>{req.replace('- ', '')}</li>
                                ))}
                            </ul>
                        </div>

                        {/* How to Apply */}
                        <div className="mb-6">
                            <h3 className="mb-2 text-lg font-semibold">How to Apply</h3>
                            <div className="whitespace-pre-wrap text-gray-600">
                                {career.how_to_apply.split('\n').map((line, index) => (
                                    <p key={index}>{line.replace('- ', '• ')}</p>
                                ))}
                            </div>
                        </div>

                        {/* Action Buttons */}
                        {career.attachment_file && (
                            <div className="sticky bottom-0 mt-6 flex justify-end bg-white py-4">
                                <Button asChild variant="outline">
                                    <Link href={career.attachment_file}>
                                        <Download className="mr-2 h-4 w-4" />
                                        Download Job Description
                                    </Link>
                                </Button>
                            </div>
                        )}
                    </div>
                </DialogContent>
            </Dialog>
        </>
    );
};

const AllCareers = () => {
    const { careers } = usePage<{ careers: Career[] }>().props;
    const activeCareers = careers.filter(c => c.status === 'active');

    return (
        <WebLayout>
            <Head title="Careers & Jobs" />

            <TitleBanner title="Careers & Jobs" />

            <section className="w-full items-center px-5 py-10 lg:px-20">
                {/* Career Listings */}
                <Deferred data={'careers'} fallback={
                    <div className="flex justify-center py-10">
                        <Loader className="h-8 w-8 animate-spin text-primary" />
                    </div>
                }>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {activeCareers.length > 0 ? (
                            activeCareers.map((career) => (
                                <CareerCard key={career.id} career={career} />
                            ))
                        ) : (
                            <div className="col-span-full py-10 text-center">
                                <Briefcase className="mx-auto mb-4 h-12 w-12 text-gray-400" />
                                <h3 className="mb-1 text-lg font-semibold text-gray-900">No Open Positions</h3>
                                <p className="text-gray-600">
                                    There are currently no open positions. Please check back later for new opportunities.
                                </p>
                            </div>
                        )}
                    </div>
                </Deferred>
            </section>
        </WebLayout>
    );
};

export default AllCareers;