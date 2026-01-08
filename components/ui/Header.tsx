"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { WhatsAppCTA } from "./WhatsAppCTA";

export function Header() {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Conditions", href: "/conditions" },
        { name: "About", href: "/about" },
        { name: "Programs", href: "/programs" },
        { name: "Contact", href: "/contact" },
    ];

    return (
        <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-stone-100">
            <div className="container mx-auto px-6 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="font-heading font-bold text-2xl text-brand-dark tracking-tight">
                    MOVYN
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-stone-600 hover:text-brand-teal font-medium transition-colors text-sm"
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>

                {/* CTA & Mobile Toggle */}
                <div className="flex items-center gap-4">
                    <div className="hidden md:flex items-center gap-3">
                        {/* Patient Portal Link */}
                        <Link
                            href="/portal/login"
                            className="px-4 py-2 text-sm font-medium text-brand-teal border border-brand-teal/20 rounded-lg hover:bg-brand-teal/5 transition-colors"
                        >
                            Patient Portal
                        </Link>
                        <WhatsAppCTA label="Book Now" minimal />
                    </div>

                    <button
                        className="md:hidden text-stone-600"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden absolute top-16 left-0 w-full bg-white border-b border-stone-100 p-6 flex flex-col gap-4 shadow-lg">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-lg font-medium text-stone-700 py-2 border-b border-stone-50"
                            onClick={() => setIsOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <div className="pt-4 flex flex-col gap-3">
                        <Link
                            href="/portal/login"
                            className="w-full text-center px-4 py-3 text-brand-teal font-medium border border-brand-teal/20 rounded-lg bg-brand-teal/5"
                            onClick={() => setIsOpen(false)}
                        >
                            Patient Portal
                        </Link>
                        <WhatsAppCTA label="Book Appointment" />
                    </div>
                </div>
            )}
        </header>
    );
}
