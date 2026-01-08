import { createClient } from "@/lib/supabase/server";
import { Card } from "@/components/ui/Card";
import { Plus, FileText, Clock, ChevronRight } from "lucide-react";
import Link from "next/link";
import { createProgram } from "./actions";

export default async function ProgramsPage() {
    const supabase = await createClient();

    // RLS: "Clinicians can view all programs" (Need to verify this policy exists, or add it)
    const { data: programs } = await supabase
        .from("programs")
        .select("*")
        .order("created_at", { ascending: false });

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="font-heading text-3xl font-bold text-brand-dark">
                        Rehab Programs
                    </h1>
                    <p className="text-stone-600">Manage templates for patient assignment.</p>
                </div>
                {/* Simple Modal Trigger (using Details/Summary for MVP or just a form toggler? Let's use a details block for now or a separate page. Sticky form is easiest for MVP) */}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* List */}
                <div className="lg:col-span-2 space-y-4">
                    {programs && programs.length > 0 ? (
                        programs.map((program) => (
                            <Link key={program.id} href={`/portal/admin/programs/${program.id}`} className="block">
                                <div className="bg-white p-4 rounded-xl border border-stone-200 flex items-center justify-between hover:border-brand-teal transition-colors group">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 bg-brand-teal/5 text-brand-teal rounded-lg">
                                            <FileText className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-brand-dark group-hover:text-brand-teal transition-colors">{program.title}</h3>
                                            <div className="flex items-center text-xs text-stone-500 mt-1 space-x-3">
                                                <span className="flex items-center">
                                                    <Clock className="w-3 h-3 mr-1" />
                                                    {program.duration_weeks} Weeks
                                                </span>
                                                <span>•</span>
                                                <span className="truncate max-w-[200px]">{program.description}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <ChevronRight className="w-5 h-5 text-stone-300 group-hover:text-brand-teal" />
                                </div>
                            </Link>
                        ))
                    ) : (
                        <div className="text-center py-12 bg-stone-50 rounded-xl border border-stone-100 border-dashed">
                            <p className="text-stone-500">No programs found.</p>
                        </div>
                    )}
                </div>

                {/* Create Form */}
                <div>
                    <Card className="p-6 sticky top-24">
                        <h3 className="font-heading font-bold text-lg text-brand-dark mb-4">Create New Template</h3>
                        <form action={createProgram} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-stone-700 mb-1">Program Title</label>
                                <input name="title" type="text" placeholder="e.g. Neck Stability - Phase 1" className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm focus:border-brand-teal outline-none" required />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-stone-700 mb-1">Description</label>
                                <textarea name="description" rows={3} placeholder="Brief goal..." className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm focus:border-brand-teal outline-none" required />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-stone-700 mb-1">Duration (Weeks)</label>
                                <select name="duration" className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm focus:border-brand-teal outline-none">
                                    <option value="1">1 Week (Test/Short)</option>
                                    <option value="2">2 Weeks</option>
                                    <option value="4">4 Weeks</option>
                                    <option value="6">6 Weeks</option>
                                    <option value="8">8 Weeks</option>
                                    <option value="12">12 Weeks</option>
                                </select>
                            </div>

                            <button type="submit" className="w-full py-2 bg-brand-dark text-white rounded-lg font-medium hover:bg-stone-800 transition-colors flex items-center justify-center gap-2">
                                <Plus className="w-4 h-4" />
                                Create Program
                            </button>
                        </form>
                    </Card>
                </div>
            </div>
        </div>
    );
}
