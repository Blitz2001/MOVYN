import { TrustBlock } from "@/components/ui/TrustBlock";
import { CheckCircle2 } from "lucide-react";

export const metadata = {
    title: "About Us | MOVYN",
    description: "Meet Kalani Athapaththu, SLMC Registered Physiotherapist.",
};

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-white">
            <section className="bg-brand-dark text-stone-100 py-20 px-6">
                <div className="container mx-auto max-w-4xl text-center">
                    <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
                        Clinical Expertise. Digital Precision.
                    </h1>
                    <p className="text-xl text-stone-300 max-w-2xl mx-auto">
                        MOVYN combines hands-on physiotherapy with data-driven recovery tracking.
                    </p>
                </div>
            </section>

            <section className="py-16 px-6">
                <div className="container mx-auto max-w-4xl">
                    <TrustBlock />

                    <div className="mt-16 grid md:grid-cols-2 gap-12">
                        <div>
                            <h2 className="font-heading text-2xl font-bold text-brand-dark mb-4">Our Philosophy</h2>
                            <p className="text-stone-600 mb-4 leading-relaxed">
                                Traditional physiotherapy often aims for &quot;pain relief&quot;. At MOVYN, we aim for &quot;movement optimization&quot;.
                                Whether you sit at a desk or play professional rugby, your body is designed to move.
                            </p>
                            <p className="text-stone-600 leading-relaxed">
                                We use an active recovery approach, meaning you are an active participant in your healing,
                                guided by evidence and (soon) AI-assisted insights.
                            </p>
                        </div>

                        <div className="bg-stone-50 p-8 rounded-2xl border border-stone-100">
                            <h3 className="font-heading text-xl font-bold text-brand-dark mb-6">Why Choose Us?</h3>
                            <ul className="space-y-4">
                                {[
                                    "SLMC Registered Practitioner",
                                    "Strictly Evidence-Based",
                                    "No Unnecessary Machines",
                                    "1-on-1 Personalized Care"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-stone-700">
                                        <CheckCircle2 className="w-5 h-5 text-brand-teal" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
