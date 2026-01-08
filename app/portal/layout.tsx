import { Plus_Jakarta_Sans } from "next/font/google";

const plusJakarta = Plus_Jakarta_Sans({
    variable: "--font-plus-jakarta",
    subsets: ["latin"],
});

export default function PortalLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    // In a real scenario, we check auth here.
    // const supabase = createClient(cookies());
    // const { data: { user } } = await supabase.auth.getUser();
    // if (!user) redirect("/portal/login");

    return (
        <div className={`min-h-screen bg-stone-50 font-sans`}>
            {children}
        </div>
    );
}
