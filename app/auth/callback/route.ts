import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
    const { searchParams, origin } = new URL(request.url);
    const code = searchParams.get("code");
    // if "next" is in param, use it as the redirect URL
    const next = searchParams.get("next") ?? "/portal/dashboard";

    if (code) {
        const supabase = await createClient();
        const { error } = await supabase.auth.exchangeCodeForSession(code);
        if (!error) {
            return NextResponse.redirect(`${origin}${next}`);
        }

        // Handle exchange error
        const errorMessage = error.message || "Verification Failed";
        return NextResponse.redirect(`${origin}/portal/login?error=${encodeURIComponent(errorMessage)}`);
    }

    // Handle missing code
    return NextResponse.redirect(`${origin}/portal/login?error=Invalid%20Request`);
}
