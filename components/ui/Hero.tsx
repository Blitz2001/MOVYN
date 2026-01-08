"use client";
import { WhatsAppCTA } from "./WhatsAppCTA";
import { motion } from "framer-motion";

export function Hero() {
    // Basic interaction setup handled via Framer Motion props directly

    return (
        <section className="relative w-full pt-20 pb-32 overflow-hidden bg-stone-50">
            <div className="container mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="max-w-3xl">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="inline-block px-3 py-1 bg-brand-teal/10 text-brand-teal text-xs font-semibold rounded-full mb-6"
                        >
                            AI-Ready Digital Physiotherapy
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                            className="font-heading text-5xl md:text-7xl font-bold text-brand-dark tracking-tight leading-[1.1] mb-6"
                        >
                            Motion Made <br />
                            <span className="text-brand-teal">Better.</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
                            className="font-sans text-xl text-stone-600 mb-8 max-w-xl leading-relaxed"
                        >
                            Evidence-based recovery for corporate professionals and athletes.
                            No gimmicks, just biomechanics and data-driven care.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
                            className="flex flex-col sm:flex-row gap-4 items-start"
                        >
                            <WhatsAppCTA message="Hi, I have pain and need an assessment." />
                            <div className="flex items-center gap-2 px-4 py-3 text-stone-500 text-sm">
                                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                                Available for New Patients
                            </div>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, x: 20 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                        className="relative hidden lg:block h-[600px] w-full group perspective-1000"
                    >
                        {/* Hover Container - Removed Card Styling for 'Floating' look */}
                        <div className="relative w-full h-full transition-transform duration-500 ease-out transform group-hover:scale-[1.02]">
                            {/* Applied a mask-image to fade edges or using a radial gradient overlay if mask is tricky, 
                                but since these are transparent PNGs (hopefully), we just need to fit them well. 
                                PRO TIP: If the images have a background (white/grey), we can use mix-blend-mode: multiply 
                                to hide white backgrounds on a white page, OR use a mask. 
                                Assuming user wants a 'blob' shape:
                            */}
                            <div className="absolute inset-0 z-10 w-full h-full flex items-center justify-center">
                                {/* Blob Background for organic feel */}
                                <div className="absolute w-[80%] h-[80%] bg-gradient-to-tr from-brand-teal/10 to-blue-500/10 rounded-full blur-3xl animate-pulse-slow"></div>

                                <motion.img
                                    src="/images/hero_gen_tech_1767885335600.png"
                                    alt="Advanced Bio-Mechanics"
                                    className="relative w-full h-full object-contain drop-shadow-2xl z-20"
                                    style={{
                                        maskImage: "radial-gradient(circle at center, black 60%, transparent 100%)",
                                        WebkitMaskImage: "radial-gradient(circle at center, black 60%, transparent 100%)"
                                    }}
                                    initial={{ opacity: 1 }}
                                />
                            </div>

                            {/* Hover Image (App/Dashboard) - Fades in on hover */}
                            <div className="absolute inset-0 z-20 w-full h-full flex items-center justify-center pointer-events-none group-hover:pointer-events-auto">
                                <motion.img
                                    src="/images/hero_gen_app_1767885365683.png"
                                    alt="MOVYN Patient Dashboard"
                                    className="relative w-[90%] h-auto object-contain drop-shadow-2xl"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileHover={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.6, ease: "easeOut" }}
                                />
                            </div>
                        </div>

                        {/* Decorative Background Blotches - Adjusted position */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-teal/5 rounded-full blur-[100px] -z-10"></div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
