import { createClient } from "@/lib/supabase/server";
import { Card } from "@/components/ui/Card";
import { Plus, Dumbbell, Play, ShieldAlert } from "lucide-react";
import { createExercise } from "./actions";

export default async function ExercisesPage() {
    const supabase = await createClient();

    const { data: exercises } = await supabase
        .from("exercises")
        .select("*")
        .order("created_at", { ascending: false });

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="font-heading text-3xl font-bold text-brand-dark">
                        Exercise Library
                    </h1>
                    <p className="text-stone-600">Reusable content for program templates.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* List */}
                <div className="lg:col-span-2 space-y-4">
                    {exercises && exercises.length > 0 ? (
                        exercises.map((ex) => (
                            <div key={ex.id} className="bg-white p-4 rounded-xl border border-stone-200 hover:border-brand-teal transition-colors">
                                <div className="flex justify-between items-start">
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg">
                                            <Dumbbell className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-brand-dark">{ex.name}</h3>
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className="text-xs px-2 py-0.5 bg-stone-100 text-stone-600 rounded-full">{ex.body_region}</span>
                                                <span className="text-xs px-2 py-0.5 bg-stone-100 text-stone-600 rounded-full">{ex.difficulty}</span>
                                            </div>
                                            <div className="mt-2 text-sm text-stone-600 flex items-center gap-2">
                                                <Play className="w-3 h-3 text-stone-400" />
                                                <a href={ex.media_url} target="_blank" rel="noreferrer" className="text-brand-teal hover:underline truncate max-w-[200px]">Video Link</a>
                                            </div>
                                            {ex.safety_note && (
                                                <div className="mt-2 flex items-start gap-1.5 text-xs text-amber-700 bg-amber-50 p-2 rounded">
                                                    <ShieldAlert className="w-3 h-3 mt-0.5 shrink-0" />
                                                    {ex.safety_note}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <span className="text-xs font-mono bg-stone-100 px-2 py-1 rounded text-stone-500">
                                        {ex.reps_or_time || "N/A"}
                                    </span>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-12 bg-stone-50 rounded-xl border border-stone-100 border-dashed">
                            <p className="text-stone-500">No exercises found. Create one!</p>
                        </div>
                    )}
                </div>

                {/* Create Form */}
                <div>
                    <Card className="p-6 sticky top-24">
                        <h3 className="font-heading font-bold text-lg text-brand-dark mb-4">Add Exercise</h3>
                        <form action={createExercise} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-stone-700 mb-1">Name</label>
                                <input name="name" type="text" placeholder="e.g. Chin Tuck" className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm focus:border-brand-teal outline-none" required />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-sm font-medium text-stone-700 mb-1">Region</label>
                                    <select name="body_region" className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm focus:border-brand-teal outline-none">
                                        <option value="Neck">Neck</option>
                                        <option value="Back">Back</option>
                                        <option value="Knee">Knee</option>
                                        <option value="Hip">Hip</option>
                                        <option value="Shoulder">Shoulder</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-stone-700 mb-1">Difficulty</label>
                                    <select name="difficulty" className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm focus:border-brand-teal outline-none">
                                        <option value="Easy">Easy</option>
                                        <option value="Medium">Medium</option>
                                        <option value="Advanced">Advanced</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-stone-700 mb-1">Media URL (Video)</label>
                                <input name="media_url" type="url" placeholder="https://..." className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm focus:border-brand-teal outline-none" required />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-stone-700 mb-1">Reps / Time</label>
                                <input name="reps_or_time" type="text" placeholder="e.g. 10 reps OR 30 secs" className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm focus:border-brand-teal outline-none" />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-stone-700 mb-1">Safety Note</label>
                                <textarea name="safety_note" rows={2} placeholder="Warn about pain or dizziness..." className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm focus:border-brand-teal outline-none" />
                            </div>

                            <button type="submit" className="w-full py-2 bg-brand-dark text-white rounded-lg font-medium hover:bg-stone-800 transition-colors flex items-center justify-center gap-2">
                                <Plus className="w-4 h-4" />
                                Save Exercise
                            </button>
                        </form>
                    </Card>
                </div>
            </div>
        </div>
    );
}
