"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function FinalCTA() {
    return (
        <section className="py-60 relative overflow-hidden">
            {/* Background Texture/Gradient */}
            <div className="absolute inset-0 bg-primary/5 grain" />

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="max-w-4xl mx-auto"
                >
                    <h2 className="text-5xl md:text-6xl font-black mb-12 tracking-tight leading-tight">
                        准备好重塑由<br />
                        <span className="text-primary italic">数据驱动</span>的农业未来了吗？
                    </h2>

                    <p className="text-2xl text-foreground/50 mb-16 max-w-2xl mx-auto leading-relaxed">
                        加入全球领先的运营商行列，使用 TerraOS 建立您的数字主权。
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <button className="w-full sm:w-auto bg-primary text-primary-foreground px-12 py-6 rounded-full font-black text-lg hover:bg-accent hover:text-accent-foreground transition-all active:scale-95 shadow-2xl shadow-primary/20 group">
                            立刻预约演示
                            <ArrowRight className="inline-block ml-4 group-hover:translate-x-2 transition-transform" />
                        </button>

                        <button className="w-full sm:w-auto glass border-white/10 px-12 py-6 rounded-full font-black text-lg hover:bg-white/5 transition-all">
                            获取技术手册
                        </button>
                    </div>

                    {/* Trust Indicators */}
                    <div className="mt-32 pt-12 border-t border-foreground/5 flex flex-wrap justify-center gap-16 opacity-30 grayscale hover:opacity-100 transition-opacity duration-1000">
                        {["ISO 27001", "EU AGRICULTURE", "AG-TECH CERTIFIED", "GLOBAL TRACE"].map((trust, i) => (
                            <span key={i} className="text-[10px] font-black uppercase tracking-[0.5em]">{trust}</span>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Kinetic Lines Background Decoration */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        </section>
    );
}
