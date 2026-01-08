import { createClient } from "@/lib/supabase/server";
import { User, Calendar } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function PatientsPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) redirect("/portal/login");

    // Re-verify clinician role just to be safe (or rely on layout/middleware)
    const { data: currentUser } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

    if (currentUser?.role !== 'clinician') redirect("/portal/dashboard");

    // Fetch all patients
    const { data: patients, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("role", "patient")
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Error fetching patients:", error);
    }

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="font-heading text-3xl font-bold text-brand-dark">Patients</h1>
                    <p className="text-stone-600">
                        Manage your patient list and assign programs.
                    </p>
                </div>
            </div>

            <div className="bg-white rounded-xl border border-stone-200 overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-stone-50 border-b border-stone-200 text-xs font-semibold uppercase text-stone-500 tracking-wider">
                            <th className="p-4">Name</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">Joined</th>
                            <th className="p-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                        {patients?.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="p-8 text-center text-stone-500">
                                    No patients found.
                                </td>
                            </tr>
                        ) : (
                            patients?.map((patient) => (
                                <tr key={patient.id} className="hover:bg-stone-50 transition-colors">
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-brand-teal/10 text-brand-teal flex items-center justify-center font-bold">
                                                {patient.full_name?.charAt(0) || <User className="w-5 h-5" />}
                                            </div>
                                            <div>
                                                <p className="font-medium text-brand-dark">{patient.full_name || "Unknown"}</p>
                                                <p className="text-xs text-stone-500">{patient.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                            Active
                                        </span>
                                    </td>
                                    <td className="p-4 text-sm text-stone-600">
                                        <div className="flex items-center gap-2">
                                            <Calendar className="w-4 h-4 text-stone-400" />
                                            {new Date(patient.created_at).toLocaleDateString()}
                                        </div>
                                    </td>
                                    <td className="p-4 text-right">
                                        <Link
                                            href={`/portal/admin/patients/${patient.id}`}
                                            className="text-sm font-medium text-brand-teal hover:text-teal-700"
                                        >
                                            View Details
                                        </Link>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
