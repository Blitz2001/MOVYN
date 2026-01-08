import { Card } from "@/components/ui/Card";
import { CheckCircle2, ShieldAlert } from "lucide-react";
import Link from "next/link";

export const metadata = {
    title: "Clinical Programs | MOVYN",
    description: "Specialized rehabilitation protocols. Prescription only.",
};

export default function ProgramsPage() {
    return (
        <main className="min-h-screen bg-stone-50 py-12 px-6">
            <div className="container mx-auto max-w-4xl">
                <header className="mb-12">
                    <h1 className="font-heading text-4xl font-bold text-brand-dark mb-4">Clinical Protocols</h1>
                    <div className="p-4 bg-amber-50 text-amber-800 border border-amber-200 rounded-lg flex gap-3 text-sm max-w-2xl">
                        <ShieldAlert className="w-5 h-5 shrink-0" />
                        <p>
                            <strong>Medical Note:</strong> These programs are clinical prescriptions, not generic workouts.
                            Access is granted only after an assessment by one of our physiotherapists.
                        </p>
                    </div>
                </header>

                <div className="grid md:grid-cols-2 gap-6">
                    {/* Program 1 */}
                    <Card className="p-8 border-brand-teal/20 bg-white hover:border-brand-teal transition-all">
                        <div className="mb-4">
                            <span className="bg-brand-teal/10 text-brand-teal px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                Most Popular
                            </span>
                        </div>
                        <h2 className="font-heading text-2xl font-bold text-brand-dark mb-2">Office Syndrome Protocol</h2>
                        <p className="text-stone-600 mb-6 text-sm">
                            A 4-week structured pathway to reverse the effects of prolonged sitting.
                            Focuses on cervical retraction, thoracic mobility, and deep neck flexor activation.
                        </p>
                        <ul className="space-y-2 mb-8 text-sm text-stone-600">
                            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> 15 mins / day</li>
                            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Equipment: None / Resistance Band</li>
                            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Daily Pain Monitoring</li>
                        </ul>
                        <Link
                            href="https://wa.me/94705589138?text=Hi MOVYN, I want to book an assessment for the Office Syndrome protocol."
                            target="_blank"
                            className="block w-full text-center px-4 py-3 bg-brand-dark text-white rounded-lg text-sm font-bold hover:bg-stone-800 transition-colors"
                        >
                            Book Assessment
                        </Link>
                    </Card>

                    {/* Program 2 */}
                    <Card className="p-8 border border-stone-200 bg-stone-50/50">
                        <div className="mb-4">
                            <span className="bg-stone-200 text-stone-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                Waitlist
                            </span>
                        </div>
                        <h2 className="font-heading text-2xl font-bold text-brand-dark mb-2">Geriatric Balance</h2>
                        <p className="text-stone-600 mb-6 text-sm">
                            Fall prevention and stability training for older adults.
                            Focuses on proprioception, single-leg stance, and reactive stepping.
                        </p>
                        <ul className="space-y-2 mb-8 text-sm text-stone-500">
                            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-stone-300" /> 20 mins / day</li>
                            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-stone-300" /> Requires Supervision</li>
                        </ul>
                        <button disabled className="block w-full text-center px-4 py-3 bg-stone-200 text-stone-400 rounded-lg text-sm font-bold cursor-not-allowed">
                            Coming Soon
                        </button>
                    </Card>
                </div>
            </div>
        </main>
    );
}
