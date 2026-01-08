"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function assignProgram(formData: FormData) {
    const supabase = await createClient();

    // Auth Check
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return; // Handle error appropriately

    const userId = formData.get("userId") as string;
    const programId = formData.get("programId") as string;

    const startDate = formData.get("startDate") as string || new Date().toISOString().split('T')[0];

    // Deactivate old active assignments
    await supabase.from("assignments")
        .update({ status: "completed" })
        .eq("user_id", userId)
        .eq("status", "active");

    const { error } = await supabase.from("assignments").insert({
        user_id: userId,
        program_id: programId,
        status: "active",
        start_date: startDate
    });

    if (error) {
        console.error("Assignment Error:", error);
        return;
    }

    revalidatePath(`/portal/admin/patients/${userId}`);
}
