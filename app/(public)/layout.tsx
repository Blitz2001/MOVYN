import { Header } from "@/components/ui/Header";
import { Footer } from "@/components/ui/Footer";

export default function PublicLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <Header />
            <div className="flex-grow pt-16">
                {children}
            </div>
            <Footer />
        </>
    );
}
