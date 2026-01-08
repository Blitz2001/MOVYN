"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function toggleExerciseCompletion(
    formData: FormData
) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("Unauthorized");

    const exerciseId = formData.get("exerciseId") as string;
    const assignmentId = formData.get("assignmentId") as string;
    const week = parseInt(formData.get("week") as string);
    const day = parseInt(formData.get("day") as string);
    const completed = formData.get("completed") === "true"; // If it WAS completed, we want to UN-complete it? 
    // Actually, the UI usually sends the *new* state or we just check existence.
    // Let's rely on "if exists, delete. if not, insert".
    // But for optimistic UI, explicit is better. 
    // Let's assume the form submits the INTENT. 
    // Ideally, we use a specific ID to delete, but we might not have it easily in a pure form without fetching.
    // Composite key approach: DELETE where ... / INSERT ...

    // Let's try the toggle approach based on a "isCompleted" boolean passed from client?
    // Simplify: Just try to delete. If 0 rows deleted, insert. 
    // OR: Explicit "action" field.

    const intent = formData.get("intent"); // 'check' or 'uncheck'

    if (intent === 'uncheck') {
        await supabase.from("exercise_logs").delete()
            .match({
                user_id: user.id,
                assignment_id: assignmentId,
                exercise_id: exerciseId,
                week_number: week,
                day_number: day,
            })
            // Filter by date? 
            // The constraint is unique(user, assignment, exercise, week, day, completed_at).
            // Wait, if a user does it today, and tomorrow?
            // "Week/Day" are static plan slots.
            // But logs are historical.
            // If I am doing "Week 1 Day 1" TODAY, and I do it again NEXT MONTH (re-assigned?), we need the date.
            // For the "Today's Plan" view, we only care if it was done *Today*.
            .gte("completed_at", new Date().toISOString().split('T')[0]);
        // This assumes we only uncheck today's.
    } else {
        await supabase.from("exercise_logs").insert({
            user_id: user.id,
            assignment_id: assignmentId,
            exercise_id: exerciseId,
            week_number: week,
            day_number: day,
            completed_at: new Date().toISOString() // Now
        });
    }

    revalidatePath("/portal/dashboard");
}

export async function logDailyPain(level: number, notes: string) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return { success: false, message: "Unauthorized" };

    const { error } = await supabase.from("pain_logs").insert({
        user_id: user.id,
        pain_level: level,
        notes: notes,
        log_date: new Date().toISOString().split('T')[0]
    });

    if (error) {
        console.error("Pain log error:", error);
        return { success: false, message: "Failed to log pain." };
    }

    revalidatePath("/portal/dashboard");
    return { success: true };
}
