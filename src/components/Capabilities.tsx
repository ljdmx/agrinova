"use client";

import { motion } from "framer-motion";
import { Database, Zap, Map, ShieldCheck } from "lucide-react";

const capabilities = [
    {
        title: "精准监测",
        description: "实时追踪每一个传感器、每一株植物、每一次呼吸，确保 99.9% 的正常运行时间。",
        icon: Database,
        size: "large",
        color: "bg-primary/5",
        image: "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?q=80&w=800"
    },
    {
        title: "AI 预测",
        description: "提前数周预测病虫害爆发和产量波动。",
        icon: Zap,
        size: "small",
        color: "bg-accent/10"
    },
    {
        title: "安全基础设施",
        description: "为农场最宝贵的资产——数据，提供银行级加密保护。",
        icon: ShieldCheck,
        size: "small",
        color: "bg-white/5"
    },
    {
        title: "领土分析",
        description: "多模态卫星融合，实现全球规模的农场管理与 ESG 报告。",
        icon: Map,
        size: "wide",
        color: "bg-primary/10",
        image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=1200"
    }
];

export default function Capabilities() {
    return (
        <section className="py-32 bg-background relative overflow-hidden">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8"
                >
                    <div className="max-w-2xl">
                        <h2 className="text-6xl md:text-8xl font-black mb-6 tracking-tight leading-[1.1]">构建在数字 <br /><span className="text-accent italic">基础设施之上。</span></h2>
                        <p className="text-xl text-foreground/50">为技术主权和卓越运营而设计的四个基础层。</p>
                    </div>
                    <button className="text-sm font-black uppercase tracking-widest border-b-2 border-primary pb-1 hover:text-accent hover:border-accent transition-all">
                        查看技术规范
                    </button>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-[800px]">
                    {capabilities.map((item, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ scale: 0.99 }}
                            initial={{ opacity: 0, y: 30, scale: 0.95 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: i * 0.1, ease: [0.33, 1, 0.68, 1] }}
                            className={`relative rounded-[2.5rem] p-8 overflow-hidden group border border-white/10 shadow-lg backdrop-blur-xl ${item.color} ${item.size === 'large' ? 'md:col-span-2 md:row-span-2' :
                                item.size === 'wide' ? 'md:col-span-2 md:row-span-1' : ''
                                } hover:shadow-2xl hover:border-accent/30`}
                        >
                            {item.image && (
                                <>
                                    <div
                                        className="absolute inset-0 z-0 transition-transform duration-700 group-hover:scale-105"
                                        style={{ backgroundImage: `url(${item.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                                    />
                                    <div className="absolute inset-0 z-0 bg-gradient-to-t from-background via-background/80 to-background/20 group-hover:via-background/60 transition-colors duration-500" />
                                </>
                            )}

                            <div className="relative z-10 h-full flex flex-col">
                                <div className="w-12 h-12 rounded-xl bg-background flex items-center justify-center mb-6 shadow-sm group-hover:shadow-xl group-hover:scale-110 transition-all">
                                    <item.icon className="w-6 h-6 text-primary group-hover:text-accent transition-colors" />
                                </div>
                                <div className="mt-auto">
                                    <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                                    <p className="text-foreground/60 leading-relaxed text-sm max-w-xs">{item.description}</p>
                                </div>
                            </div>

                            <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                                <div className="w-10 h-10 rounded-full border border-primary flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all">
                                    →
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
