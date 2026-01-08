import Link from "next/link";
import { LogOut, Users, FileText, Activity, LayoutDashboard, Dumbbell } from "lucide-react";
import { SidebarNavLink } from "@/components/ui/SidebarNavLink";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className={`min-h-screen bg-stone-50 flex font-sans`}>
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-stone-200 hidden md:flex flex-col fixed h-full z-10">
                <div className="h-16 flex items-center px-6 border-b border-stone-100">
                    <Link href="/portal/admin" className="font-heading font-bold text-xl text-brand-teal tracking-tight">
                        MOVYN Admin
                    </Link>
                </div>

                <nav className="p-4 space-y-1 flex-1">
                    <SidebarNavLink href="/portal/admin" icon={<LayoutDashboard className="w-5 h-5" />} label="Dashboard" />
                    <SidebarNavLink href="/portal/admin/patients" icon={<Users className="w-5 h-5" />} label="Patients" />
                    <SidebarNavLink href="/portal/admin/programs" icon={<FileText className="w-5 h-5" />} label="Programs" />
                    <SidebarNavLink href="/portal/admin/exercises" icon={<Dumbbell className="w-5 h-5" />} label="Exercises" />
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
                    <span className="font-heading font-bold text-brand-dark">MOVYN Admin</span>
                </header>
                <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto w-full">
                    {children}
                </main>
            </div>
        </div>
    );
}
