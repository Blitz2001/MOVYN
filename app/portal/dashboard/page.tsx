import { Card } from "@/components/ui/Card";
import { Activity, Calendar, Award } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { PainLogger } from "./PainLogger";
import { DailyPlan } from "./DailyPlan";
import { FadeIn } from "@/components/ui/FadeIn";

export default async function DashboardPage() {
    const supabase = await createClient();

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect("/portal/login");
    }

    const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

    if (!profile) {
        redirect("/portal/onboarding");
    }

    // Redirect Clinicians to Admin Dashboard
    if (profile.role === 'clinician') {
        redirect("/portal/admin");
    }

    // Fetch Pain Logs for stats
    const { data: logs } = await supabase
        .from("pain_logs")
        .select("*")
        .eq("user_id", user.id)
        .order("log_date", { ascending: false });

    // Calculate Streak
    let streak = 0;
    if (logs && logs.length > 0) {
        const today = new Date().toISOString().split("T")[0];
        const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];
        const uniqueDates = Array.from(new Set(logs.map(l => l.log_date)));

        let currentDate = new Date();
        if (uniqueDates.includes(today)) {
            streak = 1;
            currentDate.setDate(currentDate.getDate() - 1);
        } else if (uniqueDates.includes(yesterday)) {
            currentDate.setDate(currentDate.getDate() - 1);
        } else {
            streak = 0;
        }

        if (streak > 0) {
            while (true) {
                const dateStr = currentDate.toISOString().split("T")[0];
                if (uniqueDates.includes(dateStr)) {
                    if (dateStr !== today) streak++;
                    currentDate.setDate(currentDate.getDate() - 1);
                } else {
                    break;
                }
            }
        }
    }

    // Calculate Adherence
    const last7Days = new Date(Date.now() - 7 * 86400000);
    const recentLogs = logs?.filter(l => new Date(l.log_date) >= last7Days).length || 0;
    const adherence = Math.round((recentLogs / 7) * 100);

    // Fetch Active Assignment
    const { data: assignment } = await supabase
        .from("assignments")
        .select("*, programs(title)")
        .eq("user_id", user.id)
        .eq("status", "active")
        .single();

    return (
        <div className="max-w-2xl mx-auto">
            {/* 1. Header & Motivation */}
            <FadeIn direction="down" delay={0.1}>
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h1 className="font-heading text-2xl font-bold text-brand-dark">
                            Hi, {profile?.full_name?.split(' ')[0] || "Patient"}.
                        </h1>
                        <p className="text-stone-500 text-sm">
                            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                        </p>
                    </div>
                    <div className="text-right">
                        <span className="block text-2xl font-bold text-brand-teal">{streak} Day Streak</span>
                        <span className="text-xs text-stone-400">Consistency &gt; Intensity</span>
                    </div>
                </div>
            </FadeIn>

            {/* 2. HERO: Today's Plan (The Daily Loop) */}
            <FadeIn delay={0.2}>
                <div className="bg-white rounded-xl border-2 border-brand-teal/20 shadow-sm p-6 mb-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                        <Activity className="w-32 h-32 text-brand-teal" />
                    </div>

                    <h2 className="font-heading text-lg font-bold text-stone-400 uppercase tracking-wider text-xs mb-2">Today&apos;s Priority</h2>

                    {assignment ? (
                        <div>
                            {(() => {
                                // 1. Calculate Progression
                                const startDate = new Date(assignment.start_date);
                                const today = new Date();
                                const diffTime = Math.abs(today.getTime() - startDate.getTime());
                                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                                // Note: If start date is today, diffDays is 0 or 1 depending on rounding. Let's say Day 1.
                                // Better logic:
                                // Day 1 = start_date
                                // Day 2 = start_date + 1

                                // Let's use exact date calc
                                const daysPassed = Math.floor((today.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
                                const currentDayGlobal = daysPassed + 1;

                                const currentWeek = Math.ceil(currentDayGlobal / 7);
                                const currentDayOfWeek = ((currentDayGlobal - 1) % 7) + 1; // 1-7

                                return (
                                    <>
                                        <h3 className="text-2xl font-bold text-brand-dark mb-2">{assignment.programs.title}</h3>
                                        <div className="flex gap-2 mb-6">
                                            <span className="px-2 py-1 bg-brand-teal/10 text-brand-teal rounded text-xs font-bold">Week {currentWeek} • Day {currentDayOfWeek}</span>
                                            <span className="px-2 py-1 bg-stone-100 text-stone-500 rounded text-xs">~15 Mins</span>
                                        </div>

                                        {/* 2. Content Engine: Fetch Exercises for this specific slot */}
                                        {(async () => {
                                            const { data: dailyExercises } = await supabase
                                                .from("program_exercises")
                                                .select(`
                                                    *,
                                                    exercises ( name, media_url, reps_or_time, body_region )
                                                `)
                                                .eq("program_id", assignment.program_id)
                                                .eq("week_number", currentWeek)
                                                .eq("day_number", currentDayOfWeek)
                                                .order("sort_order", { ascending: true });

                                            if (!dailyExercises || dailyExercises.length === 0) {
                                                return (
                                                    <div className="p-4 bg-stone-50 text-stone-500 text-sm rounded-lg border border-stone-100 italic mb-8">
                                                        Rest day! No specific exercises scheduled for today.
                                                    </div>
                                                );
                                            }

                                            // Fetch logs for TODAY to see what's checked
                                            const todayStr = new Date().toISOString().split('T')[0];
                                            const { data: todayLogs } = await supabase
                                                .from("exercise_logs")
                                                .select("exercise_id")
                                                .eq("user_id", user.id)
                                                .eq("assignment_id", assignment.id)
                                                .gte("completed_at", todayStr);

                                            return (
                                                <DailyPlan
                                                    exercises={dailyExercises}
                                                    logs={todayLogs || []}
                                                    assignmentId={assignment.id}
                                                    week={currentWeek}
                                                    day={currentDayOfWeek}
                                                />
                                            );
                                        })()}

                                        <div className="flex flex-col sm:flex-row gap-4 items-center bg-stone-50 p-4 rounded-lg border border-stone-100">
                                            <div className="flex-1">
                                                <h4 className="font-bold text-stone-700 text-sm">Have you completed your session?</h4>
                                                <p className="text-xs text-stone-500">Log your pain to keep your streak.</p>
                                            </div>
                                            <PainLogger />
                                        </div>
                                    </>
                                );
                            })()}
                        </div>
                    ) : (
                        <div className="py-8 text-center text-stone-500">
                            <p>No active program assigned.</p>
                            <p className="text-sm mt-1 mb-6">Contact your clinician to start your recovery.</p>

                            <div className="bg-stone-50 p-4 rounded-lg border border-stone-100 max-w-sm mx-auto">
                                <p className="text-sm font-medium text-stone-700 mb-2">How are you feeling today?</p>
                                <PainLogger />
                            </div>
                        </div>
                    )}
                </div>
            </FadeIn>

            {/* 3. Subtle Stats (Validation) */}
            <FadeIn delay={0.3}>
                <div className="grid grid-cols-2 gap-4 mb-8">
                    <Card className="p-4 flex flex-col items-center justify-center text-center bg-stone-50/50 border-stone-100">
                        <Award className="w-5 h-5 text-purple-400 mb-1" />
                        <span className="text-2xl font-bold text-stone-700">{adherence}%</span>
                        <span className="text-xs text-stone-400">Consistency</span>
                    </Card>
                    <Card className="p-4 flex flex-col items-center justify-center text-center bg-stone-50/50 border-stone-100">
                        <Calendar className="w-5 h-5 text-amber-400 mb-1" />
                        <span className="text-lg font-bold text-stone-700 truncate max-w-full px-2">
                            {assignment ? "Active" : "None"}
                        </span>
                        <span className="text-xs text-stone-400">Status</span>
                    </Card>
                </div>
            </FadeIn>

            {/* 4. History (Collapsed/Small) */}
            <FadeIn delay={0.4}>
                <div className="border-t border-stone-100 pt-6">
                    <h3 className="font-heading text-sm font-bold text-stone-400 uppercase tracking-wider mb-4">Recent History</h3>
                    {logs && logs.length > 0 ? (
                        <div className="space-y-3">
                            {logs.slice(0, 3).map((log: any) => (
                                <div key={log.id} className="flex items-center justify-between text-sm">
                                    <span className="text-stone-600">{new Date(log.log_date).toLocaleDateString()}</span>
                                    <div className="flex items-center gap-2">
                                        <span className="text-stone-400 truncate max-w-[150px]">{log.notes}</span>
                                        <span className={`font-bold px-2 py-0.5 rounded ${log.pain_level >= 7 ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-700'}`}>
                                            {log.pain_level}/10
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-stone-400 text-xs italic">No entries yet.</p>
                    )}
                </div>
            </FadeIn>
        </div>
    );
}
