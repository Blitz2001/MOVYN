import { ShieldCheck, MapPin } from "lucide-react";

export function TrustBlock() {
    return (
        <section className="w-full py-12 bg-stone-50">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row gap-8 items-center justify-between">
                    {/* Clinician Profile */}
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-brand-teal/10 rounded-full flex items-center justify-center text-brand-teal relative overflow-hidden">
                            {/* Placeholder for clinician image, using icon for now */}
                            <ShieldCheck className="w-8 h-8" />
                        </div>
                        <div>
                            <h3 className="font-heading font-semibold text-lg text-brand-dark">
                                Kalani Athapaththu
                            </h3>
                            <p className="text-sm text-stone-600 font-sans">
                                SLMC Registered Physiotherapist
                            </p>
                            <div className="flex items-center gap-2 mt-1">
                                <span className="inline-flex items-center rounded-md bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">
                                    SLMC Reg Verified
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Location Context */}
                    <div className="flex items-start gap-3 max-w-sm">
                        <MapPin className="w-5 h-5 text-brand-teal mt-1 shrink-0" />
                        <div>
                            <p className="font-heading font-medium text-brand-dark">
                                Apex Rehab & Wellness Centre
                            </p>
                            <p className="text-sm text-stone-600">
                                Madiwela, Kotte
                            </p>
                            <a
                                href="https://maps.google.com"
                                target="_blank"
                                rel="noreferrer"
                                className="text-xs text-brand-teal font-medium hover:underline mt-1 block"
                            >
                                Get Directions &rarr;
                            </a>
                        </div>
                    </div>

                    {/* Disclaimer */}
                    <div className="max-w-xs text-xs text-stone-500 italic border-l-2 border-stone-200 pl-4">
                        &quot;Evidence-based care. No gimmicks, just movement science.&quot;
                    </div>
                </div>
            </div>
        </section>
    );
}
