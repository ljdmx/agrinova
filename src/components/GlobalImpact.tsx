"use client";

import { motion } from "framer-motion";
import { Globe2, Droplets, Zap, TrendingUp } from "lucide-react";

const stats = [
    { label: "累计节约水资源", value: "128.4B", unit: "加仑", icon: Droplets, color: "text-blue-400" },
    { label: "平均产量提升", value: "22", unit: "%", icon: TrendingUp, color: "text-emerald-400" },
    { label: "能源效率优化", value: "31", unit: "%", icon: Zap, color: "text-amber-400" },
    { label: "监测土地面积", value: "850M", unit: "英亩", icon: Globe2, color: "text-indigo-400" },
];

export default function GlobalImpact() {
    return (
        <section className="py-40 bg-background relative overflow-hidden">
            {/* Background Decorative Element */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-20">
                    <div className="lg:w-1/2">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-[10px] font-black uppercase tracking-widest mb-8 glass"
                        >
                            全球足迹
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] mb-8"
                        >
                            重塑 <span className="text-accent italic">全球</span> 农业版图。
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-xl text-foreground/50 leading-relaxed mb-12 max-w-xl"
                        >
                            从加利福尼亚的果园到东南亚的水稻梯田，AgriNova 正在为应对全球气候挑战提供实时、可验证的影响力的基础设施。
                        </motion.p>

                        <div className="grid grid-cols-2 gap-8">
                            {stats.map((stat, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.3 + i * 0.1 }}
                                    className="p-8 rounded-3xl bg-card border border-foreground/5 glass hover:border-primary/20 transition-all group"
                                >
                                    <stat.icon className={`w-6 h-6 ${stat.color} mb-4 group-hover:scale-110 transition-transform`} />
                                    <div className="text-3xl font-black mb-1 tabular-nums">
                                        {stat.value}<span className="text-sm font-bold text-foreground/40 ml-1">{stat.unit}</span>
                                    </div>
                                    <div className="text-[10px] font-black uppercase tracking-widest text-foreground/30">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="lg:w-1/2 relative h-[500px] w-full flex items-center justify-center">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2 }}
                            className="relative w-full h-full max-w-[400px]"
                        >
                            {/* Layers of floating glass planes */}
                            <motion.div
                                animate={{ y: [-5, 5, -5] }}
                                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute inset-0 top-10 right-10 bottom-20 left-10 rounded-[2.5rem] bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 backdrop-blur-md rotate-3 transform-gpu"
                            />

                            <motion.div
                                animate={{ y: [5, -5, 5] }}
                                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                                className="absolute inset-10 rounded-[2.5rem] bg-card/60 border border-white/10 backdrop-blur-2xl shadow-2xl -rotate-6 transform-gpu flex items-center justify-center overflow-hidden glass"
                            >
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl rounded-full" />

                                <div className="relative z-10 grid grid-cols-2 gap-4 p-8 w-full h-full">
                                    <div className="flex flex-col justify-end">
                                        <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 mb-4 flex items-center justify-center">
                                            <div className="w-2 h-2 bg-primary rounded-full animate-ping opacity-60" />
                                            <div className="absolute w-2 h-2 bg-primary rounded-full" />
                                        </div>
                                        <div className="text-[10px] uppercase font-black tracking-widest text-primary mb-1">活跃节点</div>
                                        <div className="text-2xl font-bold tabular-nums">12,400+</div>
                                    </div>
                                    <div className="flex flex-col justify-start items-end text-right">
                                        <div className="text-[10px] uppercase font-black tracking-widest text-accent mb-1">同步带宽</div>
                                        <div className="text-xl font-bold tabular-nums">4.2 PB/s</div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Floating Validation Badge */}
                            <div className="absolute bottom-1/4 -right-12 glass px-6 py-4 rounded-full border-white/10 shadow-2xl animate-bounce-slow">
                                <div className="flex items-center gap-3">
                                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                    <span className="text-[10px] font-black uppercase tracking-widest text-foreground/80">全球网格在线</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
