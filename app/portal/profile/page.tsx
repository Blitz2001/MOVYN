import { createClient } from "@/lib/supabase/server";
import { Card } from "@/components/ui/Card";
import { User, Mail, Calendar } from "lucide-react";
import { redirect } from "next/navigation";

export default async function ProfilePage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) redirect("/portal/login");

    const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

    if (!profile) return <div>Profile not found</div>;

    return (
        <div className="max-w-2xl mx-auto">
            <h1 className="font-heading text-3xl font-bold text-brand-dark mb-8">My Profile</h1>

            <Card className="p-8">
                <div className="flex items-start gap-6">
                    <div className="w-20 h-20 bg-brand-teal/10 rounded-full flex items-center justify-center text-brand-teal">
                        <User className="w-10 h-10" />
                    </div>
                    <div className="space-y-4 flex-1">
                        <div>
                            <label className="text-xs font-bold text-stone-400 uppercase tracking-wider block mb-1">Full Name</label>
                            <div className="font-medium text-lg text-brand-dark">{profile.full_name}</div>
                        </div>
                        <div>
                            <label className="text-xs font-bold text-stone-400 uppercase tracking-wider block mb-1">Email Address</label>
                            <div className="flex items-center gap-2 text-stone-600">
                                <Mail className="w-4 h-4" />
                                {profile.email}
                            </div>
                        </div>
                        <div>
                            <label className="text-xs font-bold text-stone-400 uppercase tracking-wider block mb-1">Member Since</label>
                            <div className="flex items-center gap-2 text-stone-600">
                                <Calendar className="w-4 h-4" />
                                {new Date(profile.created_at).toLocaleDateString()}
                            </div>
                        </div>
                    </div>
                </div>
            </Card>

            <div className="mt-8 p-4 bg-stone-50 rounded-lg text-sm text-stone-500 border border-stone-100 flex gap-2">
                <span className="font-bold">Note:</span>
                To update your details or change your password, please contact MOVYN support or your assigned clinician.
            </div>
        </div>
    );
}
