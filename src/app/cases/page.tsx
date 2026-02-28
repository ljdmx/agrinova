"use client";

import { motion } from "framer-motion";

const cases = [
    {
        title: "露台果园：多模态精准作业",
        location: "美国，加利福尼亚州",
        outcome: "产量提升 18%",
        desc: "为 5,000 英亩柑橘林部署了完整的物联网网格，在减少 24% 水耗的同时，提升了 A 级果品的产量。",
        image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=800"
    },
    {
        title: "OceanPulse 水产扩张项目",
        location: "欧洲，挪威",
        outcome: "死亡率降低 30%",
        desc: "陆基三文鱼养殖场利用 TerraOS 实现了 DO 水平和喂养周期的自动化，从而获得了卓越的生长率和动物健康状况。",
        image: "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?q=80&w=800"
    },
    {
        title: "国家级农业数据核心（政府项目）",
        location: "东南亚",
        outcome: "100% 可追溯性",
        desc: "将 120 万小农户数据点统一到单一的国家合规与补贴平台，服务于当地政府。",
        image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=800"
    }
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.2
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.98 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.8, ease: [0.33, 1, 0.68, 1] as const }
    }
};

export default function CaseStudiesPage() {
    return (
        <main className="pt-32 min-h-screen bg-background grain mesh-gradient">
            <section className="container mx-auto px-6 py-20 text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-display text-7xl mb-12"
                >
                    经验证的 <span className="italic">影响力。</span>
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-xl text-foreground/50 max-w-2xl mx-auto leading-relaxed"
                >
                    真实的部署。冷峻的数据。一场数字农业革命的微观物证。
                </motion.p>
            </section>

            <section className="container mx-auto px-6 py-20 pb-40">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                    {cases.map((c, i) => (
                        <motion.div
                            key={i}
                            variants={itemVariants}
                            className="group cursor-pointer"
                        >
                            <div className="aspect-[4/5] rounded-[2.5rem] bg-card overflow-hidden mb-8 border border-foreground/5 relative">
                                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                                <img src={c.image} alt={c.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110" />
                                <div className="absolute bottom-6 left-6 right-6 z-20 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                    <div className="glass p-6 rounded-2xl border-white/10 shadow-xl">
                                        <div className="text-[10px] font-black uppercase tracking-widest text-accent mb-1">{c.outcome}</div>
                                        <div className="text-sm font-bold text-white">{c.location}</div>
                                    </div>
                                </div>
                            </div>
                            <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">{c.title}</h3>
                            <p className="text-foreground/50 text-sm leading-relaxed mb-6">{c.desc}</p>
                            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-primary/40 group-hover:text-accent transition-colors">
                                阅读完整报告 <span>→</span>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </section>
        </main>
    );
}
