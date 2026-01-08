"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createExercise(formData: FormData) {
    const supabase = await createClient();

    // Auth Check
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
        console.error("Create Exercise: No user found");
        // return { message: "Unauthorized: No user" }; 
        throw new Error("Unauthorized: No user");
    }

    // Role Check (Explicit)
    const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

    console.log(`[CreateExercise] User: ${user.id}, Role: ${profile?.role}`);

    if (profile?.role !== 'clinician') {
        console.error("Create Exercise: User is not a clinician");
        // return { message: "Unauthorized: You must be a clinician" };
        throw new Error("Unauthorized: You must be a clinician");
    }

    const name = formData.get("name") as string;
    const body_region = formData.get("body_region") as string;
    const difficulty = formData.get("difficulty") as string;
    const media_url = formData.get("media_url") as string;
    const reps_or_time = formData.get("reps_or_time") as string;
    const safety_note = formData.get("safety_note") as string;

    if (!name || !media_url) {
        // return { message: "Name and Video URL are required" };
        throw new Error("Name and Video URL are required");
    }

    const { error } = await supabase.from("exercises").insert({
        name,
        body_region,
        difficulty,
        media_url,
        reps_or_time,
        safety_note,
        status: 'active',
        created_by: user.id
    });

    if (error) {
        console.error("Create Exercise Error:", error);
        throw new Error(`DB Rejection! Your Role: '${profile?.role}'. Error: ${error.message} (${error.code})`);
    }

    revalidatePath("/portal/admin/exercises");
    redirect("/portal/admin/exercises");
}
