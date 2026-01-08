"use client";

import { useOptimistic, useState } from "react";
import { CheckCircle2, Circle, Play } from "lucide-react";
import { toggleExerciseCompletion } from "./actions";

type DailyPlanProps = {
    exercises: any[];
    logs: any[]; // logs for today
    assignmentId: string;
    week: number;
    day: number;
};

export function DailyPlan({ exercises, logs, assignmentId, week, day }: DailyPlanProps) {
    // We can use useOptimistic for instant feedback
    // Input: Array of exercise IDs that are completed
    const completedExerciseIds = logs.map(l => l.exercise_id);

    const [optimisticCompletedIds, addOptimisticId] = useOptimistic(
        completedExerciseIds,
        (state, newId: string) => {
            return state.includes(newId)
                ? state.filter(id => id !== newId)
                : [...state, newId];
        }
    );

    return (
        <div className="space-y-4 mb-8">
            {exercises.map((pe) => {
                const isCompleted = optimisticCompletedIds.includes(pe.exercise_id);

                return (
                    <div key={pe.id} className={`p-4 rounded-lg border flex items-start gap-4 transition-all ${isCompleted ? 'bg-brand-teal/5 border-brand-teal/20' : 'bg-stone-50 border-stone-100'}`}>
                        {/* Checkbox Action */}
                        <form action={async (formData) => {
                            addOptimisticId(pe.exercise_id); // Instant toggle UI
                            await toggleExerciseCompletion(formData);
                        }}>
                            <input type="hidden" name="exerciseId" value={pe.exercise_id} />
                            <input type="hidden" name="assignmentId" value={assignmentId} />
                            <input type="hidden" name="week" value={week} />
                            <input type="hidden" name="day" value={day} />
                            <input type="hidden" name="intent" value={isCompleted ? 'uncheck' : 'check'} />

                            <button type="submit" className={`mt-1 w-6 h-6 rounded-full flex items-center justify-center transition-colors ${isCompleted ? 'text-brand-teal' : 'text-stone-300 hover:text-stone-400'}`}>
                                {isCompleted ? <CheckCircle2 className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
                            </button>
                        </form>

                        <div className="flex-1">
                            <div className="flex items-center justify-between">
                                <h4 className={`font-bold ${isCompleted ? 'text-brand-teal line-through decoration-brand-teal/30' : 'text-brand-dark'}`}>
                                    {pe.exercises?.name}
                                </h4>
                            </div>
                            <p className="text-sm text-stone-500 font-medium mb-1">
                                {pe.sets} Sets • {pe.reps}
                            </p>
                            {pe.exercises?.reps_or_time && <p className="text-xs text-stone-400 mb-2">{pe.exercises.reps_or_time}</p>}

                            {pe.exercises?.media_url && (
                                <a href={pe.exercises?.media_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs text-brand-dark/60 hover:text-brand-teal transition-colors border border-stone-200 px-2 py-1 rounded bg-white">
                                    <Play className="w-3 h-3" /> Watch Video
                                </a>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
