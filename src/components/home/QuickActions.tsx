import { MapPin, Clock, Calendar, Phone, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { clinicInfo } from '@/data/mockData';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Link } from 'react-router-dom';

export function QuickActions() {
    const actions = [
        {
            icon: MapPin,
            label: "Location",
            href: "https://maps.google.com/?q=Swetha+Saiphani+Clinic", // Placeholder map link
            external: true,
            color: "bg-emerald-500"
        },
        {
            icon: Clock,
            label: "Working Time",
            tooltip: "Mon-Sat: 8AM - 8PM",
            color: "bg-blue-500"
        },
        {
            icon: Calendar,
            label: "Book Appointment",
            href: "/book-appointment",
            external: false,
            color: "bg-indigo-500"
        },
        {
            icon: Phone,
            label: "Click to Call",
            href: `tel:${clinicInfo.phone}`,
            external: true,
            color: "bg-green-600"
        },
        {
            icon: MessageCircle,
            label: "WhatsApp",
            href: "https://wa.me/919999999999", // Placeholder WhatsApp
            external: true,
            color: "bg-green-500"
        }
    ];

    return (
        <div className="fixed right-0 top-1/2 -translate-y-1/2 z-50 flex flex-col shadow-2xl rounded-l-xl overflow-hidden animate-in slide-in-from-right duration-500">
            <TooltipProvider delayDuration={0}>
                {actions.map((action, index) => (
                    <ActionItem key={index} action={action} />
                ))}
            </TooltipProvider>
        </div>
    );
}

function ActionItem({ action }: { action: any }) {
    const content = (
        <div className="flex bg-[#0EA5E9] hover:bg-[#0284C7] transition-all duration-300 group relative w-12 hover:w-48 h-12 items-center overflow-hidden border-b border-white/10 last:border-0">
            <div className="w-12 h-12 flex items-center justify-center flex-shrink-0 text-white z-10 bg-inherit">
                <action.icon className="h-5 w-5" />
            </div>
            <span className="text-white font-medium whitespace-nowrap pl-2 pr-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {action.label}
            </span>
        </div>
    );

    if (action.tooltip) {
        return (
            <Tooltip>
                <TooltipTrigger asChild>
                    <div className="cursor-pointer">
                        {content}
                    </div>
                </TooltipTrigger>
                <TooltipContent side="left" className="bg-white text-foreground border-primary/20">
                    <p className="font-semibold">{action.tooltip}</p>
                </TooltipContent>
            </Tooltip>
        );
    }

    if (action.external) {
        return (
            <a
                href={action.href}
                target="_blank"
                rel="noopener noreferrer"
                title={action.label}
            >
                {content}
            </a>
        );
    }

    return (
        <Link to={action.href} title={action.label}>
            {content}
        </Link>
    );
}
