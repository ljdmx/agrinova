"use client";

import { motion } from "framer-motion";
import { Brain, Cpu, Globe, Lock, Workflow } from "lucide-react";

const layers = [
    {
        title: "AI 与智能层",
        desc: "自主决策引擎与预测性产量建模。",
        tech: ["TensorFlow", "PyTorch", "定制化 LLMs"],
        icon: Brain
    },
    {
        title: "数据云架构",
        desc: "支持 100 万级以上 RPS 的超大规模摄取管道。",
        tech: ["ClickHouse", "Redpanda", "Next.js 15"],
        icon: Globe
    },
    {
        title: "物联网边缘矩阵",
        desc: "具有亚米级遥测精度的弹性传感器织网。",
        icon: Cpu,
        tech: ["MQTT", "LoRaWAN", "边缘计算"]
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
    hidden: { opacity: 0, scale: 0.98, y: 20 },
    visible: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: { duration: 0.8, ease: [0.33, 1, 0.68, 1] as const }
    }
};

export default function TechnologyPage() {
    return (
        <main className="pt-32 min-h-screen bg-background grain mesh-gradient">
            {/* Tech Hero */}
            <section className="container mx-auto px-6 py-20 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-[10px] font-black uppercase tracking-widest mb-8 glass"
                >
                    技术主权
                </motion.div>
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-display-fluid mb-12"
                >
                    智能的 <span className="text-accent">金字塔。</span>
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-xl text-foreground/50 max-w-2xl mx-auto leading-relaxed"
                >
                    在硬件物质与空灵智能的交汇处构建。100% 自主研发，100% 安全。
                </motion.p>
            </section>

            {/* Technical Pyramid */}
            <section className="container mx-auto px-6 py-32 relative">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="flex flex-col gap-8 max-w-4xl mx-auto"
                >
                    {layers.map((layer, i) => (
                        <motion.div
                            key={i}
                            variants={itemVariants}
                            className={`p-10 rounded-[2.5rem] bg-card border border-foreground/5 group hover:border-accent/30 hover:shadow-2xl hover:shadow-accent/5 transition-all flex flex-col md:flex-row gap-8 items-center ${i === 0 ? 'md:w-[80%] mx-auto' : i === 1 ? 'md:w-[90%] mx-auto' : 'w-full'
                                }`}
                        >
                            <div className="w-20 h-20 rounded-2xl bg-primary/5 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                                <layer.icon className="w-10 h-10 text-primary group-hover:text-accent transition-colors" />
                            </div>
                            <div className="flex-1 text-center md:text-left">
                                <div className="text-[10px] font-black uppercase tracking-[0.3em] text-accent mb-2">第 0{3 - i} 层</div>
                                <h3 className="text-3xl font-bold mb-4">{layer.title}</h3>
                                <p className="text-foreground/50 text-sm max-w-lg mb-6">{layer.desc}</p>
                                <div className="flex flex-wrap justify-center md:justify-start gap-4">
                                    {layer.tech.map((t, idx) => (
                                        <span key={idx} className="px-3 py-1 rounded-full bg-background border border-foreground/5 text-[10px] font-bold uppercase tracking-widest text-foreground/40 transition-colors hover:text-primary">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </section>

            {/* Security Section */}
            <section className="py-40 bg-primary text-primary-foreground overflow-hidden">
                <div className="container mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-5xl font-black mb-8 italic">零信任。 <br />零泄密。</h2>
                        <p className="text-primary-foreground/50 text-xl leading-relaxed mb-12">
                            每一个遥测数据包都在源头加密，并在我们的云核心中保持在专用租户命名空间中的逻辑隔离。
                        </p>
                        <div className="space-y-6">
                            {[
                                "AES-256 字段级加密",
                                "ISO 27001 认证基础设施",
                                "专用租户隔离层",
                                "实时入侵检测"
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-4 group">
                                    <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center group-hover:bg-accent/40 transition-colors">
                                        <Lock className="w-4 h-4 text-accent" />
                                    </div>
                                    <span className="font-bold text-sm tracking-wide group-hover:text-accent transition-colors">{item}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
                        whileInView={{ opacity: 1, scale: 1, rotate: 12 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="relative h-[500px] flex items-center justify-center"
                    >
                        <div className="absolute inset-0 bg-accent/5 rounded-full blur-[120px] animate-pulse" />
                        <Workflow className="w-64 h-64 text-accent/20 hover:text-accent/30 transition-colors" />
                        <div className="absolute glass p-8 rounded-3xl max-w-sm border-white/5 shadow-2xl backdrop-blur-xl">
                            <div className="font-black text-[10px] uppercase tracking-widest text-accent mb-4">安全协议 #88</div>
                            <p className="text-sm font-bold text-primary-foreground/80 leading-relaxed italic">
                                "我们的基础设施不仅仅是存储数据；它在捍卫人类文明的农业未来。"
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>
        </main>
    );
}
