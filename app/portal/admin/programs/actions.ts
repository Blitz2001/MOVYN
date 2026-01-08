"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createProgram(formData: FormData) {
    const supabase = await createClient();

    // Auth Check
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("Unauthorized");

    const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single();
    if (profile?.role !== 'clinician') throw new Error("Unauthorized");

    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const duration = parseInt(formData.get("duration") as string);

    if (!title) throw new Error("Title is required");

    const { error } = await supabase.from("programs").insert({
        title,
        description,
        duration_weeks: duration || 4
    });

    if (error) {
        console.error("Create Program Error:", error);
        throw new Error("Failed to create program");
    }

    revalidatePath("/portal/admin/programs");
    redirect("/portal/admin/programs");
}
