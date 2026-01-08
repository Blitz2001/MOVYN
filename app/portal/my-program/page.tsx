import { createClient } from "@/lib/supabase/server";
import { Card } from "@/components/ui/Card";
import { redirect } from "next/navigation";
import { Calendar, Play } from "lucide-react";

export default async function MyProgramPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) redirect("/portal/login");

    // Fetch Active Assignment
    const { data: assignment } = await supabase
        .from("assignments")
        .select("*, programs(title, description, duration_weeks)")
        .eq("user_id", user.id)
        .eq("status", "active")
        .single();

    if (!assignment) {
        return (
            <div className="max-w-2xl mx-auto py-12 text-center">
                <h1 className="font-heading text-3xl font-bold text-brand-dark mb-4">My Program</h1>
                <p className="text-stone-500">You don't have an active program yet.</p>
            </div>
        );
    }

    // Fetch All Exercises for this program
    const { data: programExercises } = await supabase
        .from("program_exercises")
        .select(`
            *,
            exercises ( name, difficulty, media_url, reps_or_time )
        `)
        .eq("program_id", assignment.program_id)
        .order("week_number", { ascending: true })
        .order("day_number", { ascending: true })
        .order("sort_order", { ascending: true });

    // Group by Week
    const weeks = Array.from({ length: assignment.programs.duration_weeks }, (_, i) => i + 1);

    return (
        <div className="max-w-4xl mx-auto pb-20">
            <div className="mb-8">
                <h1 className="font-heading text-3xl font-bold text-brand-dark mb-2">{assignment.programs.title}</h1>
                <p className="text-stone-600">{assignment.programs.description}</p>
                <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 bg-brand-teal/10 text-brand-teal rounded-full text-sm font-medium">
                    <Calendar className="w-4 h-4" />
                    Started {new Date(assignment.start_date || assignment.created_at).toLocaleDateString()}
                </div>
            </div>

            <div className="space-y-8">
                {weeks.map(week => {
                    const weekExercises = programExercises?.filter(pe => pe.week_number === week) || [];
                    if (weekExercises.length === 0) return null; // Skip empty weeks? Or show them? Let's hide for cleanliness.

                    return (
                        <div key={week} className="bg-white rounded-xl border border-stone-200 overflow-hidden">
                            <div className="bg-stone-50 px-6 py-4 border-b border-stone-200">
                                <h3 className="font-heading font-bold text-lg text-brand-dark">Week {week}</h3>
                            </div>
                            <div className="p-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                                {[1, 2, 3, 4, 5, 6, 7].map(day => {
                                    const dayExercises = weekExercises.filter(pe => pe.day_number === day);
                                    if (dayExercises.length === 0) return null;

                                    return (
                                        <div key={day} className="border border-stone-100 rounded-lg p-4 bg-stone-50/30">
                                            <div className="flex items-center gap-2 mb-3">
                                                <span className="w-6 h-6 flex items-center justify-center bg-brand-dark text-white text-xs font-bold rounded">
                                                    {day}
                                                </span>
                                                <h4 className="font-bold text-stone-700 text-sm">Day {day}</h4>
                                            </div>
                                            <div className="space-y-3">
                                                {dayExercises.map(pe => (
                                                    <div key={pe.id} className="bg-white p-3 rounded border border-stone-200 text-sm">
                                                        <div className="font-bold text-brand-dark mb-1">{pe.exercises.name}</div>
                                                        <div className="text-brand-teal text-xs font-medium mb-2">{pe.sets} • {pe.reps}</div>
                                                        {pe.exercises.media_url && (
                                                            <a href={pe.exercises.media_url} target="_blank" className="flex items-center gap-1 text-xs text-blue-600 hover:underline">
                                                                <Play className="w-3 h-3" /> Watch
                                                            </a>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    );
}
