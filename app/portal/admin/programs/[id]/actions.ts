"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function addExerciseToProgram(formData: FormData) {
    const supabase = await createClient();

    // Auth Check
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("Unauthorized");

    const programId = formData.get("programId") as string;
    const exerciseId = formData.get("exerciseId") as string;
    const weekNumber = parseInt(formData.get("week") as string);

    // Get all selected days
    const selectedDays = formData.getAll("days").map(d => parseInt(d as string));

    const sets = formData.get("sets") as string;
    const reps = formData.get("reps") as string;
    const notes = formData.get("notes") as string;
    const sortOrder = parseInt(formData.get("sortOrder") as string) || 1;

    if (!programId || !exerciseId || selectedDays.length === 0) {
        throw new Error("Missing required fields");
    }

    const inserts = selectedDays.map(dayNumber => ({
        program_id: programId,
        exercise_id: exerciseId,
        week_number: weekNumber,
        day_number: dayNumber,
        sets,
        reps,
        notes_for_clinician: notes,
        sort_order: sortOrder
    }));

    const { error } = await supabase.from("program_exercises").insert(inserts);

    if (error) {
        console.error("Add Exercise Error:", error);
        throw new Error("Failed to add exercise");
    }

    revalidatePath(`/portal/admin/programs/${programId}`);
}

export async function removeExerciseFromProgram(formData: FormData) {
    const supabase = await createClient();
    const id = formData.get("id") as string;
    const programId = formData.get("programId") as string;

    const { error } = await supabase.from("program_exercises").delete().eq("id", id);

    if (error) {
        console.error("Remove Exercise Error:", error);
        throw new Error("Failed to remove exercise");
    }

    revalidatePath(`/portal/admin/programs/${programId}`);
}
