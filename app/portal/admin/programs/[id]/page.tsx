import { createClient } from "@/lib/supabase/server";
import { Card } from "@/components/ui/Card";
import { ChevronLeft, Plus, Trash2, GripVertical, AlertCircle } from "lucide-react";
import Link from "next/link";
import { addExerciseToProgram, removeExerciseFromProgram } from "./actions";

export default async function ProgramBuilderPage({ params }: { params: Promise<{ id: string }> }) {
    const supabase = await createClient();
    const { id } = await params;

    // 1. Fetch Program Details
    const { data: program } = await supabase
        .from("programs")
        .select("*")
        .eq("id", id)
        .single();

    if (!program) return <div>Program not found</div>;

    // 2. Fetch Existing Mapping (Exercises in this program)
    const { data: programExercises } = await supabase
        .from("program_exercises")
        .select(`
            *,
            exercises ( name, body_region, difficulty )
        `)
        .eq("program_id", id)
        .order("week_number", { ascending: true })
        .order("day_number", { ascending: true })
        .order("sort_order", { ascending: true });

    // 3. Fetch All Available Exercises (for the dropdown)
    const { data: allExercises } = await supabase
        .from("exercises")
        .select("id, name, difficulty")
        .eq("status", "active")
        .order("name");

    // Helper to group by week
    const weeks = Array.from({ length: program.duration_weeks }, (_, i) => i + 1);

    return (
        <div className="pb-20">
            <Link href="/portal/admin/programs" className="inline-flex items-center text-sm text-stone-500 hover:text-brand-dark mb-6">
                <ChevronLeft className="w-4 h-4 mr-1" />
                Back to Programs
            </Link>

            <div className="flex items-start justify-between mb-8">
                <div>
                    <h1 className="font-heading text-3xl font-bold text-brand-dark">{program.title}</h1>
                    <p className="text-stone-600 max-w-2xl">{program.description}</p>
                </div>
                <div className="px-3 py-1 bg-brand-teal/10 text-brand-teal rounded-full text-sm font-medium">
                    {program.duration_weeks} Weeks Duration
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* LEFT: Builder (Week by Week) */}
                <div className="lg:col-span-2 space-y-8">
                    {weeks.map(week => {
                        const weekExercises = programExercises?.filter(pe => pe.week_number === week) || [];

                        return (
                            <div key={week} className="bg-white rounded-xl border border-stone-200 overflow-hidden shadow-sm">
                                <div className="bg-stone-50 px-6 py-4 border-b border-stone-200">
                                    <h3 className="font-heading font-bold text-lg text-brand-dark">Week {week}</h3>
                                </div>

                                <div className="p-6 space-y-8">
                                    {/* Iterate through Days 1-7 */}
                                    {[1, 2, 3, 4, 5, 6, 7].map(day => {
                                        const dayExercises = weekExercises.filter(pe => pe.day_number === day);
                                        // Only show the day group if it has exercises (optional, but cleaner? No, let's allow "Buckets" to fill?)
                                        // User said "Tedious", maybe showing empty buckets is too much clutter. 
                                        // Let's only show days that HAVE exercises, + the form allows adding to any.
                                        if (dayExercises.length === 0) return null;

                                        return (
                                            <div key={day} className="border border-stone-100 rounded-lg p-4 bg-stone-50/50">
                                                <div className="flex items-center gap-2 mb-3">
                                                    <span className="w-6 h-6 flex items-center justify-center bg-brand-dark text-white text-xs font-bold rounded">
                                                        {day}
                                                    </span>
                                                    <h4 className="font-bold text-stone-700 text-sm">Day {day}</h4>
                                                </div>

                                                <div className="space-y-2">
                                                    {dayExercises.map((pe) => (
                                                        <div key={pe.id} className="flex items-center gap-4 p-3 rounded-lg border border-stone-200 bg-white group hover:border-brand-teal transition-colors">
                                                            {/* Drag handle (Visual only for now) */}
                                                            <div className="p-1 text-stone-300 cursor-grab">
                                                                <GripVertical className="w-4 h-4" />
                                                            </div>

                                                            <div className="flex-1">
                                                                <div className="flex items-center justify-between">
                                                                    <h5 className="font-bold text-brand-dark text-sm">{pe.exercises?.name}</h5>
                                                                    <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 bg-stone-100 text-stone-500 rounded font-medium">
                                                                        Order: {pe.sort_order}
                                                                    </span>
                                                                </div>
                                                                <div className="text-xs text-stone-500 mt-1 flex gap-3">
                                                                    <span>{pe.sets}</span>
                                                                    <span>{pe.reps}</span>
                                                                    <span className="text-stone-300">|</span>
                                                                    <span className="uppercase text-stone-400">{pe.exercises?.difficulty}</span>
                                                                </div>
                                                                {pe.notes_for_clinician && (
                                                                    <p className="text-xs text-amber-600 mt-1 italic border-l-2 border-amber-200 pl-2">
                                                                        Note: {pe.notes_for_clinician}
                                                                    </p>
                                                                )}
                                                            </div>

                                                            <form action={removeExerciseFromProgram}>
                                                                <input type="hidden" name="id" value={pe.id} />
                                                                <input type="hidden" name="programId" value={id} />
                                                                <button type="submit" className="text-stone-300 hover:text-red-500 transition-colors p-2" title="Remove">
                                                                    <Trash2 className="w-4 h-4" />
                                                                </button>
                                                            </form>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        );
                                    })}

                                    {weekExercises.length === 0 && (
                                        <div className="text-center py-8 text-stone-400 text-sm italic border border-dashed border-stone-200 rounded-lg">
                                            No exercises assigned for Week {week} yet. Start building below!
                                        </div>
                                    )}

                                    {/* Add Form (Kept at bottom of Week) */}
                                    <div className="bg-brand-teal/5 p-5 rounded-xl border border-brand-teal/20 mt-6">
                                        <h4 className="text-xs font-bold text-brand-teal uppercase tracking-wider mb-4 flex items-center gap-2">
                                            <Plus className="w-4 h-4" />
                                            Add to Week {week}
                                        </h4>
                                        <form action={addExerciseToProgram} className="space-y-4">
                                            <input type="hidden" name="programId" value={id} />
                                            <input type="hidden" name="week" value={week} />

                                            {/* Multi-Day Select */}
                                            <div>
                                                <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">Select Days</label>
                                                <div className="flex flex-wrap gap-2">
                                                    {[1, 2, 3, 4, 5, 6, 7].map(d => (
                                                        <label key={d} className="flex items-center gap-2 cursor-pointer bg-white px-3 py-2 rounded-lg border border-stone-200 hover:border-brand-teal transition-colors select-none">
                                                            <input type="checkbox" name="days" value={d} className="w-4 h-4 accent-brand-teal rounded border-stone-300" />
                                                            <span className="text-sm text-stone-700 font-medium">Day {d}</span>
                                                        </label>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div className="md:col-span-2">
                                                    <select name="exerciseId" className="w-full px-3 py-2.5 text-sm border border-stone-300 rounded-lg focus:border-brand-teal outline-none bg-white" required>
                                                        <option value="">Select Exercise to Add...</option>
                                                        {allExercises?.map(ex => (
                                                            <option key={ex.id} value={ex.id}>{ex.name} ({ex.difficulty})</option>
                                                        ))}
                                                    </select>
                                                </div>
                                                <input name="sets" type="text" placeholder="Sets (e.g. 3)" className="px-3 py-2 text-sm border border-stone-300 rounded-lg focus:border-brand-teal outline-none" required />
                                                <input name="reps" type="text" placeholder="Reps (e.g. 10)" className="px-3 py-2 text-sm border border-stone-300 rounded-lg focus:border-brand-teal outline-none" required />
                                                <input name="sortOrder" type="number" placeholder="Order (1, 2, 3...)" defaultValue={1} className="px-3 py-2 text-sm border border-stone-300 rounded-lg focus:border-brand-teal outline-none" />
                                                <input name="notes" type="text" placeholder="Clinician note (optional)" className="px-3 py-2 text-sm border border-stone-300 rounded-lg focus:border-brand-teal outline-none" />
                                            </div>

                                            <button type="submit" className="w-full py-2.5 bg-brand-dark text-white font-medium rounded-lg hover:bg-stone-800 transition-colors text-sm shadow-sm flex items-center justify-center gap-2">
                                                Add to Select Days
                                            </button>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>

                {/* RIGHT: Quick Tips */}
                <div className="space-y-6">
                    <Card className="p-6 bg-blue-50 border-blue-100">
                        <div className="flex items-start gap-3">
                            <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                            <div>
                                <h4 className="font-bold text-blue-900 text-sm mb-1">How to Build</h4>
                                <ul className="text-sm text-blue-800 space-y-2 list-disc pl-4">
                                    <li>Assign exercises to specific **Days** (1-7).</li>
                                    <li>Use **Sort Order** to control the sequence (Warm-ups first!).</li>
                                    <li>Notes are for **you** (the clinician), not the patient. Patient instructions come from the Exercise Library.</li>
                                </ul>
                            </div>
                        </div>
                    </Card>

                    <Card className="p-6">
                        <h3 className="font-heading font-bold text-lg text-brand-dark mb-4">Program Stats</h3>
                        <div className="space-y-3 text-sm text-stone-600">
                            <div className="flex justify-between">
                                <span>Total Duration</span>
                                <span className="font-bold">{program.duration_weeks} Weeks</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Total Exercises</span>
                                <span className="font-bold">{programExercises?.length || 0}</span>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
