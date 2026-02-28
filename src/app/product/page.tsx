"use client";

import { motion } from "framer-motion";
import { Activity, Shield, Wind, Droplets, Target, Camera } from "lucide-react";

const features = [
    {
        title: "实时监测",
        desc: "来自运营中每一英亩土地的高频多光谱遥测。",
        icon: Activity,
        stats: "0.2秒 延迟"
    },
    {
        title: "土壤动力学",
        desc: "通过地下网状传感器进行深入的水分和养分分析。",
        icon: Droplets,
        stats: "99% 精准度"
    },
    {
        title: "AI 病虫害识别",
        desc: "在 1000 万个以上的农业数据集上训练的计算机视觉模型。",
        icon: Target,
        stats: "瞬间警报"
    },
    {
        title: "气候智能",
        desc: "亚米级分辨率的微气候预测。",
        icon: Wind,
        stats: "15天 领先"
    }
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: [0.33, 1, 0.68, 1] as const }
    }
};

export default function ProductPage() {
    return (
        <main className="pt-32 min-h-screen bg-background grain mesh-gradient">
            {/* Product Hero */}
            <section className="container mx-auto px-6 py-20">
                <div className="max-w-4xl">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-display-fluid mb-12"
                    >
                        TerraOS: 现代耕作的 <span className="text-secondary italic">神经系统。</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-2xl text-foreground/50 max-w-2xl leading-relaxed"
                    >
                        统一的农业操作系统，将每一个传感器、无人机和决策集成到单一的透明界面中。
                    </motion.p>
                </div>
            </section>

            {/* Feature Grid */}
            <section className="container mx-auto px-6 py-20">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
                >
                    {features.map((feature, i) => (
                        <motion.div
                            key={i}
                            variants={itemVariants}
                            className="p-8 rounded-[2rem] bg-card border border-foreground/5 hover:border-accent/40 transition-all flex flex-col h-full group glass"
                        >
                            <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <feature.icon className="w-6 h-6 text-primary group-hover:text-accent transition-colors" />
                            </div>
                            <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                            <p className="text-foreground/50 text-sm mb-auto">{feature.desc}</p>
                            <div className="mt-8 pt-6 border-t border-foreground/5 flex items-center justify-between">
                                <span className="text-[10px] font-black uppercase tracking-widest text-accent">{feature.stats}</span>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </section>

            {/* Dashboard Preview Section */}
            <section className="py-40 bg-card overflow-hidden">
                <div className="container mx-auto px-6 flex flex-col items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-20"
                    >
                        <h2 className="text-4xl font-black mb-6 italic">精准医疗级别的严谨。</h2>
                        <p className="text-foreground/50 max-w-xl">拒绝杂乱。只显示驱动产量并保护底线的核心指标。</p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 40 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="relative w-full max-w-5xl aspect-video glass rounded-[3.5rem] shadow-2xl shadow-primary/10 border border-white/20 p-8 flex gap-8"
                    >
                        <div className="w-2/3 bg-background/50 rounded-2xl p-6 border border-white/10 flex flex-col">
                            <div className="flex justify-between items-center mb-8">
                                <div className="font-bold text-xs uppercase tracking-widest">实时冠层图</div>
                                <div className="flex gap-2">
                                    <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                                    <span className="text-[10px] font-bold text-success">健康状态</span>
                                </div>
                            </div>
                            <div className="flex-1 rounded-xl bg-primary/5 border border-dashed border-primary/20 flex items-center justify-center">
                                <span className="text-[10px] font-bold text-primary/30 uppercase tracking-[0.3em]">遥测数据可视化</span>
                            </div>
                        </div>
                        <div className="w-1/3 flex flex-col gap-4">
                            <div className="h-1/2 bg-background/50 rounded-2xl p-6 border border-white/10">
                                <div className="font-bold text-[10px] uppercase tracking-widest mb-4">土壤水分</div>
                                <div className="text-4xl font-black tabular-nums">42%</div>
                                <div className="h-1 w-full bg-primary/10 mt-4 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: '42%' }}
                                        transition={{ duration: 1.5, ease: "easeOut" }}
                                        className="h-full bg-accent"
                                    />
                                </div>
                            </div>
                            <div className="h-1/2 bg-primary text-primary-foreground rounded-2xl p-6 group cursor-default">
                                <div className="font-bold text-[10px] uppercase tracking-widest mb-4 text-accent">下次扫描</div>
                                <div className="text-lg font-bold">无人机巡逻 #14</div>
                                <p className="text-xs text-primary-foreground/50 mt-2">扫描北露台病虫害异常，12分钟后开始。</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </main>
    );
}
