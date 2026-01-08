import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
}

export function Card({ children, className, ...props }: CardProps) {
    return (
        <div
            className={cn(
                "bg-white rounded-xl border border-stone-200 shadow-sm",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}
