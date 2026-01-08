import { TrustBlock } from "@/components/ui/TrustBlock";
import { WhatsAppCTA } from "@/components/ui/WhatsAppCTA";
import { Mail, MapPin, Phone } from "lucide-react";

export const metadata = {
    title: "Contact Us | MOVYN",
    description: "Book an appointment or visit Apex Rehab & Wellness Centre.",
};

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-white">
            <div className="container mx-auto max-w-4xl py-12 px-6">
                <h1 className="font-heading text-4xl font-bold text-brand-dark mb-8 text-center">Get in Touch</h1>

                <div className="bg-stone-50 rounded-2xl p-8 mb-12 text-center border border-stone-100">
                    <h2 className="text-2xl font-heading font-semibold mb-4">Fastest Response</h2>
                    <p className="text-stone-600 mb-8">
                        We prioritize WhatsApp messages for appointments and quick queries.
                    </p>
                    <WhatsAppCTA label="Chat on WhatsApp" />
                </div>

                <TrustBlock />

                <div className="mt-12 grid md:grid-cols-3 gap-8 text-center">
                    <div className="p-6">
                        <Phone className="w-8 h-8 text-brand-teal mx-auto mb-4" />
                        <h3 className="font-heading font-medium mb-1">Phone</h3>
                        <p className="text-stone-600">070 558 9138</p>
                    </div>
                    <div className="p-6">
                        <Mail className="w-8 h-8 text-brand-teal mx-auto mb-4" />
                        <h3 className="font-heading font-medium mb-1">Email</h3>
                        <p className="text-stone-600">hello@movyn.lk</p>
                    </div>
                    <div className="p-6">
                        <MapPin className="w-8 h-8 text-brand-teal mx-auto mb-4" />
                        <h3 className="font-heading font-medium mb-1">Clinic</h3>
                        <p className="text-stone-600">Madiwela, Kotte</p>
                    </div>
                </div>
            </div>
        </main>
    );
}
