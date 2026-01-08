"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface SidebarNavLinkProps {
    href: string;
    icon: React.ReactNode;
    label: string;
}

export function SidebarNavLink({ href, icon, label }: SidebarNavLinkProps) {
    const pathname = usePathname();
    const isActive = pathname === href || (href !== "/portal/admin" && pathname.startsWith(href));

    return (
        <Link
            href={href}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors font-medium ${isActive
                    ? "bg-brand-teal/5 text-brand-teal"
                    : "text-stone-600 hover:bg-stone-50"
                }`}
        >
            {icon}
            {label}
        </Link>
    );
}
