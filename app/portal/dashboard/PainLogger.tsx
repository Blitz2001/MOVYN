"use client";

import { useState } from "react";
import { logDailyPain } from "./actions";
import { Loader2, Plus } from "lucide-react";

export function PainLogger() {
    const [isOpen, setIsOpen] = useState(false);
    const [level, setLevel] = useState(5);
    const [notes, setNotes] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        const res = await logDailyPain(level, notes);

        if (res.success) {
            setIsOpen(false);
            setNotes("");
            // Optional toast success could go here
        } else {
            setMessage(res.message || "Failed to log pain.");
        }
        setLoading(false);
    };

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="px-4 py-2 bg-brand-teal text-white rounded-lg font-medium hover:bg-teal-700 transition-colors cursor-pointer text-sm flex items-center gap-2"
            >
                <Plus className="w-4 h-4" />
                Log Today&apos;s Pain
            </button>
        );
    }

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-sm p-6 relative">
                <h3 className="font-heading font-bold text-lg text-brand-dark mb-4">How are you feeling?</h3>

                {message && <div className="p-2 mb-4 bg-red-50 text-red-600 text-sm rounded">{message}</div>}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-stone-700 mb-2">Pain Level (0-10)</label>
                        <input
                            type="range"
                            min="0"
                            max="10"
                            value={level}
                            onChange={(e) => setLevel(Number(e.target.value))}
                            className="w-full accent-brand-teal"
                        />
                        <div className="flex justify-between text-xs text-stone-400 mt-1">
                            <span>No Pain</span>
                            <span className="font-bold text-brand-teal text-lg">{level}</span>
                            <span>Worst Pain</span>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-stone-700 mb-2">Notes</label>
                        <textarea
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Stiffness in lower back..."
                            className="w-full h-24 px-3 py-2 border border-stone-300 rounded-lg text-sm focus:ring-2 focus:ring-brand-teal focus:border-brand-teal outline-none resize-none"
                        />
                    </div>

                    <div className="flex gap-3 pt-2">
                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            className="flex-1 py-2 text-stone-600 hover:bg-stone-50 rounded-lg text-sm font-medium transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 py-2 bg-brand-teal text-white rounded-lg text-sm font-medium hover:bg-teal-700 transition-colors flex items-center justify-center"
                        >
                            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Save Log"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
