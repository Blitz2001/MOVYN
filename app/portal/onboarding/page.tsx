"use client";

import { useActionState } from "react";
import { createProfile } from "./actions";
import { Loader2 } from "lucide-react";
import { useFormStatus } from "react-dom";

const initialState = {
    success: false,
    message: "",
};

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <button
            type="submit"
            disabled={pending}
            className="w-full py-3 bg-brand-teal text-white rounded-lg font-medium hover:bg-teal-700 transition-colors flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
        >
            {pending ? <Loader2 className="w-5 h-5 animate-spin" /> : "Complete Setup"}
        </button>
    );
}

export default function OnboardingPage() {
    const [state, formAction] = useActionState(createProfile, initialState);

    return (
        <main className="min-h-screen flex items-center justify-center bg-stone-50 p-6">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-stone-200 p-8">
                <div className="text-center mb-8">
                    <h1 className="font-heading text-2xl font-bold text-brand-dark">Welcome to MOVYN</h1>
                    <p className="text-stone-600 mt-2">Let&apos;s get to know you better.</p>
                </div>

                {state?.message && !state.success && (
                    <div className="p-3 mb-6 bg-red-50 text-red-600 text-sm rounded-lg text-center">
                        {state.message}
                    </div>
                )}

                <form action={formAction} className="space-y-6">
                    <div>
                        <label htmlFor="fullName" className="block text-sm font-medium text-stone-700 mb-1">Full Name</label>
                        <input
                            type="text"
                            id="fullName"
                            name="fullName"
                            placeholder="e.g. Ruwan Perera"
                            required
                            className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-brand-teal focus:border-brand-teal outline-none transition-all"
                        />
                    </div>

                    <div className="flex items-start gap-3 p-4 bg-stone-50 rounded-lg border border-stone-100">
                        <input
                            type="checkbox"
                            id="consent"
                            name="consent"
                            required
                            className="mt-1 w-4 h-4 text-brand-teal border-gray-300 rounded focus:ring-brand-teal"
                        />
                        <label htmlFor="consent" className="text-sm text-stone-600">
                            I consent to MOVYN tracking my exercise completion and pain levels to help clinicians adjust my recovery plan.
                        </label>
                    </div>

                    <SubmitButton />
                </form>
            </div>
        </main>
    );
}
