import { Card } from "@/components/ui/Card";
import { BookOpen } from "lucide-react";

export const metadata = {
    title: "Education Hub | MOVYN",
    description: "Evidence-based articles on movement, recovery, and ergonomics.",
};

export default function EducationPage() {
    const articles = [
        {
            title: "Understanding 'Tech Neck'",
            excerpt: "Why looking down at your phone is adding 60lbs of pressure to your spine.",
            category: "Ergonomics"
        },
        {
            title: "Active vs. Passive Recovery",
            excerpt: "Why measuring movement matters more than lying on a heat pack.",
            category: "Rehab Science"
        },
        {
            title: "The Truth About Posture",
            excerpt: "There is no 'perfect' posture. The best posture is your next posture.",
            category: "Myth Busting"
        }
    ];

    return (
        <main className="min-h-screen bg-stone-50 py-12 px-6">
            <div className="container mx-auto max-w-4xl">
                <header className="mb-12">
                    <h1 className="font-heading text-4xl font-bold text-brand-dark mb-4">Patient Education</h1>
                    <p className="text-xl text-stone-600 max-w-2xl">
                        Knowledge is the first step to recovery. We translate complex biomechanics into plain English.
                    </p>
                </header>

                <div className="grid gap-6">
                    {articles.map((article, idx) => (
                        <Card key={idx} className="p-8 hover:shadow-md transition-shadow cursor-pointer">
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <div className="text-brand-teal text-xs font-bold uppercase tracking-wider mb-2">
                                        {article.category}
                                    </div>
                                    <h2 className="font-heading text-2xl font-bold text-brand-dark mb-2">
                                        {article.title}
                                    </h2>
                                    <p className="text-stone-600 mb-4">
                                        {article.excerpt}
                                    </p>
                                    <span className="text-sm font-medium text-brand-teal group-hover:underline">
                                        Read Article &rarr;
                                    </span>
                                </div>
                                <div className="bg-stone-100 p-3 rounded-lg text-stone-400">
                                    <BookOpen className="w-6 h-6" />
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </main>
    );
}
