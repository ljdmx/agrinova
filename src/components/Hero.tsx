"use client";

import { motion } from "framer-motion";

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.3
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: [0.33, 1, 0.68, 1] as const
        }
    }
};

export default function Hero() {
    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden grain mesh-gradient">
            {/* Cinematic Background (DDFM §22) */}
            <div className="absolute inset-0 z-0 bg-background">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2000')] bg-cover bg-center opacity-[0.85]" />
                <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/60 to-background z-10" />
                <div className="absolute inset-0 opacity-[0.06] z-20 pointer-events-none"
                    style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3%3Cfilter id='noiseFilter'%3%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3%3C/filter%3%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3%3C/svg%3")` }}
                />
            </div>

            <motion.div
                className="relative z-30 container mx-auto px-6 flex flex-col items-center text-center"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <motion.h1
                    variants={itemVariants}
                    className="text-display-fluid max-w-6xl mb-8 font-black leading-[1.1]"
                >
                    用智慧农业<br />
                    <span className="text-primary italic">重塑大地母体。</span>
                </motion.h1>

                <motion.p
                    variants={itemVariants}
                    className="text-xl text-foreground/60 max-w-2xl mb-12"
                >
                    AI × 物联网 × 数据平台。 <br />
                    为可持续发展的粮食未来，构建全球最值得信赖的数字基础设施。
                </motion.p>

                <motion.div
                    variants={itemVariants}
                    className="flex flex-col sm:flex-row items-center gap-6"
                >
                    <button className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold text-lg hover:bg-primary/90 transition-all active:scale-95 shadow-xl shadow-primary/20">
                        探索平台
                    </button>
                    <button className="border border-foreground/10 hover:bg-foreground/5 px-8 py-4 rounded-full font-bold text-lg transition-all active:scale-95">
                        查看架构
                    </button>
                </motion.div>

                {/* System Pulse (Phase 8) */}
                <motion.div
                    variants={itemVariants}
                    className="mt-20 flex items-center gap-6 bg-primary/5 px-6 py-3 rounded-full border border-primary/10 glass"
                >
                    <div className="relative">
                        <div className="w-2 h-2 bg-primary rounded-full animate-ping opacity-40" />
                        <div className="absolute inset-0 w-2 h-2 bg-primary rounded-full" />
                    </div>
                    <div className="flex flex-col items-start leading-none mt-1">
                        <span className="text-[12px] font-black uppercase tracking-widest text-primary mb-1">系统状态: 运行中</span>
                        <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest">全球多模态监控已就绪</span>
                    </div>
                    <svg width="60" height="15" className="opacity-40">
                        {[...Array(12)].map((_, i) => {
                            // Use deterministic calculation and toFixed() to prevent floating-point SSR hydration mismatch
                            const randomHeight = Number(((Math.sin(i * 100) * 0.5 + 0.5) * 8 + 4).toFixed(2));
                            const randomY = Number((7 - (Math.cos(i * 50) * 0.5 + 0.5) * 5).toFixed(2));
                            return (
                                <motion.rect
                                    key={i}
                                    x={i * 5}
                                    y={randomY}
                                    width="1.5"
                                    height={randomHeight}
                                    fill="oklch(var(--primary))"
                                    animate={{ height: [4, 12, 4] }}
                                    transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1 }}
                                />
                            );
                        })}

                    </svg>
                </motion.div>
            </motion.div>

            {/* Floating Meta Stats (FSPC §19) */}
            <motion.div
                className="absolute bottom-12 left-0 right-0 z-30 flex justify-center gap-12 px-6 overflow-x-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 1.5, ease: "easeOut" }}
            >
                {[
                    { label: "实时节点", value: "12,400+" },
                    { label: "数据处理", value: "2.8 PB" },
                    { label: "产量提升", value: "+24%" },
                    { label: "资源节约", value: "3.5B 加仑" }
                ].map((stat, i) => (
                    <div key={i} className="flex flex-col items-center group cursor-default">
                        <span className="text-display text-2xl font-black mb-1 tabular-nums group-hover:text-accent transition-colors">{stat.value}</span>
                        <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-foreground/40">{stat.label}</span>
                    </div>
                ))}
            </motion.div>
        </section>
    );
}
