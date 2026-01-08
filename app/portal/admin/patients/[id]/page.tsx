import { createClient } from "@/lib/supabase/server";
import { Card } from "@/components/ui/Card";
import { ChevronLeft, Plus, Calendar } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { assignProgram } from "./actions";

export default async function PatientDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const supabase = await createClient();
    const { id } = await params;

    // Fetch Patient Profile
    const { data: patient } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", id)
        .single();

    if (!patient) return <div>Patient not found</div>;

    // Fetch Active Assignments
    const { data: assignments } = await supabase
        .from("assignments")
        .select("*, programs(title)")
        .eq("user_id", id)
        .eq("status", "active");

    // Fetch All Available Programs for Dropdown
    const { data: allPrograms } = await supabase
        .from("programs")
        .select("*");

    return (
        <div>
            <Link href="/portal/admin/patients" className="inline-flex items-center text-sm text-stone-500 hover:text-brand-dark mb-6">
                <ChevronLeft className="w-4 h-4 mr-1" />
                Back to Patients
            </Link>

            <div className="flex items-start justify-between mb-8">
                <div>
                    <h1 className="font-heading text-3xl font-bold text-brand-dark">{patient.full_name}</h1>
                    <p className="text-stone-600">{patient.email}</p>
                </div>
                <div className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                    Active Patient
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Main Content: Logs & Progress (Placeholder for now) */}
                {/* Main Content: Logs & Progress */}
                <div className="md:col-span-2 space-y-8">
                    <Card className="p-6">
                        <h3 className="font-heading font-bold text-lg text-brand-dark mb-4">Recent Pain Logs</h3>

                        {/* Data Fetching */}
                        {(async () => {
                            const { data: logs } = await supabase
                                .from("pain_logs")
                                .select("*")
                                .eq("user_id", id)
                                .order("log_date", { ascending: false });

                            if (!logs || logs.length === 0) {
                                return (
                                    <div className="p-8 text-center bg-stone-50 rounded-lg border border-stone-100 text-stone-500">
                                        No logs recorded yet.
                                    </div>
                                );
                            }

                            return (
                                <div className="space-y-4">
                                    {logs.map((log) => (
                                        <div key={log.id} className="flex items-start gap-4 p-4 rounded-lg bg-stone-50 border border-stone-100">
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${log.pain_level >= 7 ? 'bg-red-100 text-red-700' :
                                                log.pain_level >= 4 ? 'bg-amber-100 text-amber-700' :
                                                    'bg-green-100 text-green-700'
                                                }`}>
                                                {log.pain_level}
                                            </div>
                                            <div>
                                                <p className="font-medium text-stone-800">
                                                    {new Date(log.log_date).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
                                                </p>
                                                {log.notes && <p className="text-stone-600 text-sm mt-1">{log.notes}</p>}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            );
                        })()}
                    </Card>
                </div>

                {/* Sidebar: Programs */}
                <div className="space-y-6">
                    <Card className="p-6">
                        <h3 className="font-heading font-bold text-lg text-brand-dark mb-4">Active Programs</h3>

                        {assignments && assignments.length > 0 ? (
                            <div className="space-y-3 mb-6">
                                {assignments.map((assignment) => (
                                    <div key={assignment.id} className="p-3 bg-brand-teal/5 border border-brand-teal/20 rounded-lg">
                                        <p className="font-medium text-brand-dark">{assignment.programs?.title}</p>
                                        <div className="flex items-center text-xs text-stone-500 mt-1">
                                            <Calendar className="w-3 h-3 mr-1" />
                                            Starts {new Date(assignment.start_date || assignment.created_at).toLocaleDateString()}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-sm text-stone-500 mb-6">No active programs.</p>
                        )}

                        <form action={assignProgram} className="border-t border-stone-100 pt-4">
                            <input type="hidden" name="userId" value={id} />
                            <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wider mb-2">
                                Assign New Program
                            </label>
                            <div className="flex gap-2">
                                <select
                                    name="programId"
                                    className="flex-1 text-sm border border-stone-300 rounded-lg px-2 py-2 outline-none focus:border-brand-teal"
                                    required
                                >
                                    <option value="">Select Program...</option>
                                    {allPrograms?.map(p => (
                                        <option key={p.id} value={p.id}>{p.title}</option>
                                    ))}
                                </select>
                                <button type="submit" className="p-2 bg-brand-dark text-white rounded-lg hover:bg-slate-700 transition-colors">
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>
                        </form>
                    </Card>
                </div>
            </div >
        </div >
    );
}
