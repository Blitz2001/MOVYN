import { ConditionCard } from "@/components/ui/ConditionCard";
import { Briefcase, Activity, Zap, User, Crosshair, HeartPulse, Bone, Move } from "lucide-react";

export const metadata = {
    title: "Conditions We Treat | MOVYN",
    description: "Evidence-based physiotherapy for musculoskeletal and movement disorders.",
};

export default function ConditionsPage() {
    const conditions = [
        {
            title: "Common Musculoskeletal",
            items: [
                { title: "Office Syndrome", desc: "Chronic neck/back pain from computer use.", icon: <Briefcase /> },
                { title: "Sciatica", desc: "Nerve pain radiating from lower back to legs.", icon: <Zap /> },
                { title: "Frozen Shoulder", desc: "Stiffness and pain in the shoulder joint.", icon: <Bone /> },
            ]
        },
        {
            title: "Sports & Performance",
            items: [
                { title: "ACL Recovery", desc: "Post-surgical rehabilitation protocols.", icon: <Activity /> },
                { title: "Rotator Cuff", desc: "Shoulder strengthening for bowlers/throwers.", icon: <Crosshair /> },
                { title: "Ankle Sprains", desc: "Stability training to prevent recurrence.", icon: <Move /> },
            ]
        },
        {
            title: "Specialized Care",
            items: [
                { title: "Post-Viral Fatigue", desc: "Recovery from Dengue/Chikungunya weakness.", icon: <HeartPulse /> },
                { title: "Geriatric Mobility", desc: "Balance training to prevent falls.", icon: <User /> },
            ]
        }
    ];

    return (
        <main className="min-h-screen bg-stone-50 py-12 px-6">
            <div className="container mx-auto max-w-5xl">
                <header className="mb-12">
                    <h1 className="font-heading text-4xl font-bold text-brand-dark mb-4">Conditions We Treat</h1>
                    <p className="text-xl text-stone-600 max-w-2xl">
                        We don&apos;t just treat symptoms. We analyze movement patterns to find the root cause of your pain.
                    </p>
                </header>

                <div className="space-y-16">
                    {conditions.map((category, idx) => (
                        <section key={idx}>
                            <h2 className="text-2xl font-bold text-brand-teal mb-6 flex items-center gap-2">
                                <span className="w-1 h-6 bg-brand-teal rounded-full block"></span>
                                {category.title}
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {category.items.map((item, i) => (
                                    <ConditionCard
                                        key={i}
                                        title={item.title}
                                        description={item.desc}
                                        icon={item.icon && <div className="w-6 h-6">{item.icon}</div>}
                                        href={`https://wa.me/94705589138?text=Hi MOVYN, I am interested in treatment for ${item.title}.`}
                                    />
                                ))}
                            </div>
                        </section>
                    ))}
                </div>
            </div>
        </main>
    );
}
