"use client";

import { motion } from "framer-motion";
import { Sprout, Beef, Fish, Landmark, ArrowRight, BarChart3, TrendingUp, Clock } from "lucide-react";

const industries = [
    {
        id: "planting",
        title: "精准种植",
        short: "ROI: 产量提升 +18%",
        icon: Sprout,
        desc: "为大田作物和果园提供自主灌溉与施肥。我们不只是浇水；我们根据土壤的代谢率进行精准校准。",
        metrics: [
            { label: "节约用水", value: "32亿 加仑/年", icon: Clock },
            { label: "能源削减", value: "-22%", icon: TrendingUp },
            { label: "产量提升", value: "+18%", icon: BarChart3 }
        ],
        layers: ["物联网导水传感器", "蒸散发 AI", "自动阀门控制"]
    },
    {
        id: "livestock",
        title: "畜牧智能",
        short: "ROI: 死亡率降低 -30%",
        icon: Beef,
        desc: "精准健康追踪与环境自动化。我们的平台在疾病显现之前就能识别出压力风险。",
        metrics: [
            { label: "疾病预防", value: "99%", icon: Clock },
            { label: "饲料效率", value: "+14%", icon: TrendingUp },
            { label: "健康准确度", value: "98.5%", icon: BarChart3 }
        ],
        layers: ["可穿戴生物特征识别", "设施 AI 控制", "预测性健康核心"]
    },
    {
        id: "aquaculture",
        title: "智慧水产",
        short: "ROI: 生长提升 +22%",
        icon: Fish,
        desc: "为陆基养殖提供精准水质自动化与智能喂养。用清晰的数据换取清澈的水质。",
        metrics: [
            { label: "氧气稳定性", value: "100%", icon: Clock },
            { label: "FCR 降低", value: "0.15", icon: TrendingUp },
            { label: "生长周期", value: "-12%", icon: BarChart3 }
        ],
        layers: ["多指标水质探头", "DO 预测控制", "智能喂养系统"]
    }
];

export default function Solutions() {
    return (
        <main className="pt-32 min-h-screen bg-background grain mesh-gradient">
            <section className="container mx-auto px-6 py-20">
                <div className="max-w-3xl">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-display-fluid mb-12"
                    >
                        垂直行业 <br />主权。
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-2xl text-foreground/50 leading-relaxed"
                    >
                        为每一门农业学科的独特生理约束而量身定制的专用智能引擎。
                    </motion.p>
                </div>
            </section>

            <section className="container mx-auto px-6 py-20 flex flex-col gap-40 pb-60">
                {industries.map((industry, i) => (
                    <motion.div
                        key={industry.id}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="grid lg:grid-cols-2 gap-20 items-center"
                    >
                        <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                            <motion.div
                                initial={{ opacity: 0, x: i % 2 === 1 ? 20 : -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="flex items-center gap-4 mb-8"
                            >
                                <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center glass group-hover:bg-accent/10 transition-colors">
                                    <industry.icon className="w-8 h-8 text-primary" />
                                </div>
                                <div className="text-sm font-black uppercase tracking-[0.3em] text-accent">{industry.short}</div>
                            </motion.div>
                            <h2 className="text-5xl font-black mb-8">{industry.title}</h2>
                            <p className="text-xl text-foreground/60 leading-relaxed max-w-xl mb-12">{industry.desc}</p>

                            <div className="space-y-4 mb-12">
                                <div className="text-xs font-black uppercase tracking-widest text-primary/30 mb-4">典型部署方案层</div>
                                {industry.layers.map((layer, idx) => (
                                    <div key={idx} className="flex items-center gap-4 text-xs font-bold text-foreground/80">
                                        <ArrowRight className="w-4 h-4 text-accent" />
                                        {layer}
                                    </div>
                                ))}
                            </div>

                            <button className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold text-lg hover:bg-accent hover:text-accent-foreground transition-all active:scale-95 shadow-xl shadow-primary/20">
                                阅读白皮书
                            </button>
                        </div>

                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={{
                                hidden: { opacity: 0 },
                                visible: {
                                    opacity: 1,
                                    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
                                }
                            }}
                            className={`grid grid-cols-1 md:grid-cols-2 gap-4 ${i % 2 === 1 ? 'lg:order-1' : ''}`}
                        >
                            {industry.metrics.map((metric, idx) => (
                                <motion.div
                                    key={idx}
                                    variants={{
                                        hidden: { opacity: 0, y: 30, scale: 0.95 },
                                        visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8 } }
                                    }}
                                    className={`p-8 rounded-3xl border border-foreground/5 shadow-sm group glass hover:border-accent/30 hover:-translate-y-1 transition-all ${idx === 2 ? 'md:col-span-2' : ''}`}
                                >
                                    <metric.icon className="w-6 h-6 text-accent mb-6" />
                                    <div className="text-xs uppercase font-black tracking-widest text-foreground/40 mb-2">{metric.label}</div>
                                    <div className="text-3xl font-black tabular-nums">{metric.value}</div>
                                </motion.div>
                            ))}
                            <motion.div
                                variants={{
                                    hidden: { opacity: 0, y: 30, scale: 0.95 },
                                    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8 } }
                                }}
                                className="bg-card rounded-3xl border border-foreground/5 p-8 flex items-center justify-center min-h-[200px] md:col-span-2 overflow-hidden relative glass"
                            >
                                <div className="text-[10px] font-black uppercase tracking-[0.5em] text-foreground/10 italic z-10">Architectural Overlay</div>
                                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </motion.div>
                        </motion.div>
                    </motion.div>
                ))}
            </section>
        </main>
    );
}
