import { Card } from "@/components/ui/Card";
import { createClient } from "@/lib/supabase/server";
import { Users, AlertCircle, CheckCircle2 } from "lucide-react";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function AdminDashboardPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) redirect("/portal/login");

    // Check Role
    const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

    if (profile?.role !== 'clinician') {
        return (
            <div className="flex flex-col items-center justify-center min-h-[50vh]">
                <h1 className="text-2xl font-bold text-red-600">Access Denied</h1>
                <p className="text-stone-600">You do not have clinician privileges.</p>
            </div>
        );
    }

    // 1. Fetch All Patients
    const { data: patients } = await supabase
        .from("profiles")
        .select("id, full_name, email, created_at")
        .eq("role", "patient");

    // 2. Fetch Recent Logs (Last 7 Days) for these patients
    const patientIds = patients?.map(p => p.id) || [];
    const { data: logs } = await supabase
        .from("pain_logs")
        .select("*")
        .in("user_id", patientIds)
        .order("log_date", { ascending: false });

    // 3. Process Alerts
    const alerts = [];
    const highPainThreshold = 7;
    const inactivityDays = 3;
    const now = new Date();

    if (patients) {
        for (const p of patients) {
            const pLogs = logs?.filter(l => l.user_id === p.id) || [];
            const lastLog = pLogs[0]; // Most recent

            // Check High Pain (Any log in last 2 days)
            const recentHighPainLog = pLogs.find(l => {
                const daysSince = Math.floor((now.getTime() - new Date(l.log_date).getTime()) / (1000 * 3600 * 24));
                return daysSince <= 2 && l.pain_level >= highPainThreshold;
            });

            if (recentHighPainLog) {
                alerts.push({
                    type: "pain_spike",
                    id: p.id,
                    patient: p.full_name,
                    value: recentHighPainLog.pain_level,
                    date: recentHighPainLog.log_date,
                    message: `Reported level ${recentHighPainLog.pain_level} pain.`
                });
            }

            // Check Inactivity
            if (lastLog) {
                const daysSince = Math.floor((now.getTime() - new Date(lastLog.log_date).getTime()) / (1000 * 3600 * 24));
                if (daysSince > inactivityDays) {
                    alerts.push({
                        type: "inactive",
                        id: p.id,
                        patient: p.full_name,
                        value: daysSince,
                        date: lastLog.log_date,
                        message: `No activity for ${daysSince} days.`
                    });
                }
            } else {
                // Never logged - New Patient
                alerts.push({
                    type: "new",
                    id: p.id,
                    patient: p.full_name,
                    value: 0,
                    date: p.created_at,
                    message: "New patient. No logs yet."
                });
            }
        }
    }

    const totalPatients = patients?.length || 0;
    const activeAlertCount = alerts.length;

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="font-heading text-3xl font-bold text-brand-dark">
                        Clinician Dashboard
                    </h1>
                    <p className="text-stone-600">Overview of patient activity and alerts.</p>
                </div>
                <div className="bg-brand-teal text-white px-4 py-2 rounded-lg font-medium">
                    {totalPatients} Total Patients
                </div>
            </div>

            {/* ACTIONABLE ALERTS SECTION */}
            <div className="mb-10">
                <h2 className="font-heading text-xl font-bold text-brand-dark mb-4 flex items-center gap-2">
                    <AlertCircle className="text-red-600 w-5 h-5" />
                    Action Required ({activeAlertCount})
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* 1. PAIN ALERTS */}
                    {alerts.filter(a => a.type === 'pain_spike').map((alert, idx) => (
                        <div key={`pain-${idx}`} className="p-4 rounded-xl border border-l-4 border-l-red-500 shadow-sm bg-white">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-bold text-stone-800">{alert.patient}</h3>
                                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded bg-red-50 text-red-600">
                                    High Pain
                                </span>
                            </div>
                            <p className="text-stone-600 text-sm mb-3">Reported level <span className="font-bold text-red-600">{alert.value}/10</span> pain.</p>
                            <Link href={`https://wa.me/?text=Hi ${alert.patient.split(' ')[0]}, I noticed your pain levels were high yesterday. How are you feeling today?`} target="_blank" className="text-sm font-bold text-brand-teal hover:underline flex items-center gap-1">
                                Check in on WhatsApp &rarr;
                            </Link>
                        </div>
                    ))}

                    {/* 2. INACTIVITY ALERTS */}
                    {alerts.filter(a => a.type === 'inactive' || a.type === 'new').map((alert, idx) => (
                        <div key={`ghost-${idx}`} className="p-4 rounded-xl border border-l-4 border-l-amber-500 shadow-sm bg-white">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-bold text-stone-800">{alert.patient}</h3>
                                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded bg-amber-50 text-amber-600">
                                    {alert.type === 'new' ? 'New Patient' : 'Ghost Alert'}
                                </span>
                            </div>
                            <p className="text-stone-600 text-sm mb-3">
                                {alert.type === 'new' ? 'No activity logged yet.' : `Inactive for ${alert.value} days.`}
                            </p>
                            <Link href={`https://wa.me/?text=Hi ${alert.patient.split(' ')[0]}, noticed you haven't logged your exercises lately. Everything okay?`} target="_blank" className="text-sm font-bold text-brand-teal hover:underline flex items-center gap-1">
                                Nudge on WhatsApp &rarr;
                            </Link>
                        </div>
                    ))}

                    {/* 3. COMPLETION (Green) */}
                    {alerts.filter(a => a.type === 'completed').map((alert, idx) => (
                        <div key={`done-${idx}`} className="p-4 rounded-xl border border-l-4 border-l-green-500 shadow-sm bg-white">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-bold text-stone-800">{alert.patient}</h3>
                                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded bg-green-50 text-green-600">
                                    Ready for Next
                                </span>
                            </div>
                            <p className="text-stone-600 text-sm mb-3">Program duration complete.</p>
                            <Link href={`/portal/admin/patients/${alert.id}`} className="text-sm font-bold text-brand-teal hover:underline flex items-center gap-1">
                                Assign Next Phase &rarr;
                            </Link>
                        </div>
                    ))}
                </div>

                {activeAlertCount === 0 && (
                    <div className="p-8 bg-green-50 text-green-700 border border-green-200 rounded-xl flex items-center justify-center gap-2">
                        <CheckCircle2 className="w-5 h-5" />
                        <span className="font-medium">All clear! No urgent alerts.</span>
                    </div>
                )}
            </div>

            <div className="bg-white rounded-xl border border-stone-200 p-6">
                <h2 className="font-heading text-xl font-bold text-brand-dark mb-4">Patient Directory</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-stone-100 text-stone-500 text-sm">
                                <th className="p-3 font-medium">Name</th>
                                <th className="p-3 font-medium">Status</th>
                                <th className="p-3 font-medium">Last Log</th>
                                <th className="p-3 font-medium">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {patients?.map((p) => {
                                const pLogs = logs?.filter(l => l.user_id === p.id) || [];
                                const lastLog = pLogs[0];
                                const lastLogDate = lastLog ? new Date(lastLog.log_date) : null;
                                const isInactive = lastLogDate ? (new Date().getTime() - lastLogDate.getTime()) / (1000 * 3600 * 24) > 3 : true;

                                return (
                                    <tr key={p.id} className="border-b border-stone-50 hover:bg-stone-50">
                                        <td className="p-3 font-medium text-stone-700">{p.full_name}</td>
                                        <td className="p-3">
                                            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${isInactive ? 'bg-amber-50 text-amber-700' : 'bg-green-50 text-green-700'}`}>
                                                {isInactive ? 'Needs Attention' : 'Active'}
                                            </span>
                                        </td>
                                        <td className="p-3 text-sm text-stone-500">
                                            {lastLogDate ? lastLogDate.toLocaleDateString() : 'Never'}
                                        </td>
                                        <td className="p-3">
                                            <Link href={`/portal/admin/patients/${p.id}`} className="text-brand-teal text-sm font-medium hover:underline">
                                                View Profile
                                            </Link>
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
