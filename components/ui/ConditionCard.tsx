import Link from "next/link";
import { Card } from "./Card";
import { ArrowRight } from "lucide-react";

interface ConditionCardProps {
    title: string;
    description: string;
    icon?: React.ReactNode;
    href?: string;
}

export function ConditionCard({ title, description, icon, href }: ConditionCardProps) {
    const Content = (
        <Card className="hover:shadow-lg transition-all duration-300 cursor-pointer group hover:-translate-y-1 h-full">
            <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-brand-teal/5 text-brand-teal rounded-lg group-hover:bg-brand-teal group-hover:text-white transition-colors">
                        {icon}
                    </div>
                    <ArrowRight className="w-5 h-5 text-stone-300 group-hover:text-brand-teal transition-colors" />
                </div>
                <h3 className="font-heading font-semibold text-xl text-brand-dark mb-2">
                    {title}
                </h3>
                <p className="text-sm text-stone-600 line-clamp-3">
                    {description}
                </p>
            </div>
        </Card>
    );

    if (href) {
        return <Link href={href} className="block h-full">{Content}</Link>;
    }

    return Content;
}
