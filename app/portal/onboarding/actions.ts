"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createProfile(prevState: any, formData: FormData) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        return { success: false, message: "Unauthorized" };
    }

    const fullName = formData.get("fullName") as string;

    if (!fullName) {
        return { success: false, message: "Name is required." };
    }

    const { error } = await supabase.from("profiles").upsert({
        id: user.id,
        email: user.email!,
        full_name: fullName,
        role: "patient" // Ensure role is set
    });

    if (error) {
        console.error("Profile Creation Error:", error);
        return { success: false, message: `Error: ${error.message} (Code: ${error.code})` };
    }

    revalidatePath("/portal/dashboard");
    redirect("/portal/dashboard");
}
