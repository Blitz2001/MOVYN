import Link from "next/link";
import { LogOut, Home, User, Activity } from "lucide-react";
import { SidebarNavLink } from "@/components/ui/SidebarNavLink";

export default function PatientLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-stone-50 font-sans">
            {/* Patient Sidebar */}
            <aside className="w-64 bg-white border-r border-stone-200 hidden md:flex flex-col fixed h-full z-10">
                <div className="h-16 flex items-center px-6 border-b border-stone-100">
                    <Link href="/" className="font-heading font-bold text-xl text-brand-teal tracking-tight">
                        MOVYN Portal
                    </Link>
                </div>

                <nav className="p-4 space-y-1 flex-1">
                    <SidebarNavLink href="/portal/dashboard" icon={<Home className="w-5 h-5" />} label="Dashboard" />
                    <SidebarNavLink href="/portal/my-program" icon={<Activity className="w-5 h-5" />} label="My Program" />
                    <SidebarNavLink href="/portal/profile" icon={<User className="w-5 h-5" />} label="Profile" />
                </nav>

                <div className="p-4 border-t border-stone-100">
                    <form action="/auth/signout" method="post">
                        <button className="flex items-center gap-3 px-3 py-2 text-stone-500 hover:text-red-600 w-full transition-colors text-sm">
                            <LogOut className="w-4 h-4" />
                            Sign Out
                        </button>
                    </form>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
                <header className="h-16 bg-white border-b border-stone-200 md:hidden flex items-center px-4 justify-between sticky top-0 z-20">
                    <span className="font-heading font-bold text-brand-dark">MOVYN</span>
                </header>
                <main className="flex-1 p-6 md:p-8 max-w-5xl mx-auto w-full">
                    {children}
                </main>
            </div>
        </div>
    );
}
