import { Hero } from "@/components/ui/Hero";
import { TrustBlock } from "@/components/ui/TrustBlock";
import { ConditionCard } from "@/components/ui/ConditionCard";
import { Activity, Briefcase, Zap, User } from "lucide-react";
import { FadeIn, FadeInStagger, FadeInChild } from "@/components/ui/FadeIn";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Hero />

      {/* Trust Section */}
      <FadeIn delay={0.2}>
        <TrustBlock />
      </FadeIn>

      {/* Conditions Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <FadeIn direction="up">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-dark mb-4">
                What We Treat
              </h2>
              <p className="text-stone-600">
                Specialized care for modern movement problems. We focus on recovery, not just temporary relief.
              </p>
            </div>
          </FadeIn>

          <FadeInStagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FadeInChild>
              <ConditionCard
                title="Office Syndrome"
                description="Neck and back pain from prolonged sitting. Ergonomic correction and posture retraining."
                icon={<Briefcase className="w-6 h-6" />}
                href="https://wa.me/94705589138?text=Hi MOVYN, I am interested in treatment for Office Syndrome."
              />
            </FadeInChild>
            <FadeInChild>
              <ConditionCard
                title="Sports Recovery"
                description="ACL rehab, rotator cuff injuries, and return-to-sport protocols for cricket & rugby."
                icon={<Activity className="w-6 h-6" />}
                href="https://wa.me/94705589138?text=Hi MOVYN, I am interested in Sports Recovery treatment."
              />
            </FadeInChild>
            <FadeInChild>
              <ConditionCard
                title="Post-Viral Fatigue"
                description="Graded exercise therapy for Dengue and Chikungunya recovery."
                icon={<Zap className="w-6 h-6" />}
                href="https://wa.me/94705589138?text=Hi MOVYN, I am interested in Post-Viral Fatigue recovery."
              />
            </FadeInChild>
            <FadeInChild>
              <ConditionCard
                title="Geriatric Mobility"
                description="Fall prevention and strength maintenance for older adults."
                icon={<User className="w-6 h-6" />}
                href="https://wa.me/94705589138?text=Hi MOVYN, I am interested in Geriatric Mobility programs."
              />
            </FadeInChild>
          </FadeInStagger>

          <FadeIn delay={0.4}>
            <div className="mt-12 text-center">
              <a href="/conditions" className="text-brand-teal font-medium hover:underline">
                View all conditions &rarr;
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
