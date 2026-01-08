import Link from "next/link";
import { Facebook, Instagram, Linkedin } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-stone-50 border-t border-stone-200 pt-16 pb-8">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-12 mb-12">

                    {/* Brand */}
                    <div className="col-span-1 md:col-span-2">
                        <h3 className="font-heading text-2xl font-bold text-brand-dark mb-4">MOVYN</h3>
                        <p className="text-stone-600 max-w-sm mb-6">
                            Sri Lanka&apos;s local-first, AI-ready digital physiotherapy platform.
                            Evidence-based care for the modern world.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="p-2 bg-white rounded-full border border-stone-200 text-stone-500 hover:text-brand-teal transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 bg-white rounded-full border border-stone-200 text-stone-500 hover:text-brand-teal transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 bg-white rounded-full border border-stone-200 text-stone-500 hover:text-brand-teal transition-colors">
                                <Linkedin className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-bold text-brand-dark mb-4">Platform</h4>
                        <ul className="space-y-3 text-sm text-stone-600">
                            <li><Link href="/conditions" className="hover:text-brand-teal">Conditions</Link></li>
                            <li><Link href="/programs" className="hover:text-brand-teal">Programs</Link></li>
                            <li><Link href="/about" className="hover:text-brand-teal">About Us</Link></li>
                            <li><Link href="/portal/login" className="hover:text-brand-teal">Patient Portal</Link></li>
                        </ul>
                    </div>

                    {/* Legal / Contact */}
                    <div>
                        <h4 className="font-bold text-brand-dark mb-4">Contact</h4>
                        <ul className="space-y-3 text-sm text-stone-600">
                            <li>Madiwela, Kotte</li>
                            <li>070 558 9138</li>
                            <li>hello@movyn.lk</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-stone-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-stone-500">
                    <p>&copy; {new Date().getFullYear()} MOVYN. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-brand-dark">Privacy Policy</a>
                        <a href="#" className="hover:text-brand-dark">Terms of Service</a>
                        <span className="text-stone-300">|</span>
                        <span>SLMC Reg: Verified</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
