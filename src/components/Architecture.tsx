"use client";

import { motion } from "framer-motion";

const layers = [
    { id: "ai", title: "AI 智能层", color: "text-accent", desc: "预测建模与自主工作流编排。" },
    { id: "platform", title: "TerraOS 云核心", color: "text-primary", desc: "可扩展的数据摄取与多租户隔离。" },
    { id: "iot", title: "物联网传感器矩阵", color: "text-secondary", desc: "全球遥测节点网与无人机巡逻。" },
];

export default function Architecture() {
    return (
        <section className="py-32 bg-card relative overflow-hidden perspective-1000">
            <div className="container mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
                <div className="order-2 md:order-1">
                    <h2 className="text-4xl font-black mb-8">为本世纪设计的 <br /><span className="italic">技术堆栈。</span></h2>
                    <div className="space-y-12">
                        {layers.map((layer, i) => (
                            <motion.div
                                key={layer.id}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.2 }}
                                className="group cursor-default"
                            >
                                <div className="flex items-center gap-4 mb-4">
                                    <span className={`text-xs font-black uppercase tracking-widest ${layer.color}`}>第 0{3 - i} 层</span>
                                    <div className="h-px flex-1 bg-foreground/10" />
                                </div>
                                <h3 className="text-2xl font-bold mb-2 group-hover:text-accent transition-colors">{layer.title}</h3>
                                <p className="text-foreground/50 max-w-sm">{layer.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="order-1 md:order-2 relative h-[600px] flex items-center justify-center transform-gpu rotate-y-[-15deg] rotate-x-[10deg]">
                    {/* Abstract Architecture Illustration in SVG */}
                    <svg viewBox="0 0 500 500" className="w-full h-full drop-shadow-2xl">
                        <defs>
                            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" style={{ stopColor: 'oklch(75% 0.25 170)', stopOpacity: 1 }} />
                                <stop offset="100%" style={{ stopColor: 'oklch(25% 0.05 165)', stopOpacity: 1 }} />
                            </linearGradient>
                            <filter id="glow">
                                <feGaussianBlur stdDeviation="5" result="coloredBlur" />
                                <feMerge>
                                    <feMergeNode in="coloredBlur" />
                                    <feMergeNode in="SourceGraphic" />
                                </feMerge>
                            </filter>
                        </defs>

                        {/* 3D-like stacking effect */}
                        {[0, 1, 2].map((i) => (
                            <motion.g
                                key={i}
                                initial={{ y: 150, opacity: 0, scale: 0.8 }}
                                whileInView={{ y: 0, opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1.2, delay: i * 0.3, ease: [0.33, 1, 0.68, 1] }}
                            >
                                {/* Shadow/Base */}
                                <path
                                    d={`M100,${100 + i * 100} L400,${100 + i * 100} L450,${150 + i * 100} L150,${150 + i * 100} Z`}
                                    fill="black"
                                    opacity="0.05"
                                    transform="translate(10, 10)"
                                />
                                {/* Main Plate */}
                                <path
                                    d={`M100,${100 + i * 100} L400,${100 + i * 100} L450,${150 + i * 100} L150,${150 + i * 100} Z`}
                                    fill={i === 0 ? "url(#grad1)" : i === 1 ? "currentColor" : "currentColor"}
                                    className={i === 0 ? "" : i === 1 ? "text-primary/60" : "text-primary/30"}
                                    style={{ filter: i === 0 ? 'url(#glow)' : 'none' }}
                                />
                            </motion.g>
                        ))}

                        {/* Kinetic Data Lines */}
                        <motion.path
                            d="M275,150 L275,300"
                            stroke="url(#grad1)"
                            strokeWidth="2"
                            strokeDasharray="10 10"
                            fill="none"
                            initial={{ pathLength: 0 }}
                            whileInView={{ pathLength: 1 }}
                            transition={{ duration: 2, delay: 1 }}
                        />
                    </svg>

                    {/* Floating High-Tech Particles */}
                    {[...Array(5)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute w-2 h-2 bg-accent rounded-full"
                            animate={{
                                y: [0, -300],
                                x: [0, (i % 2 === 0 ? 50 : -50)],
                                opacity: [0, 1, 0],
                                scale: [0.5, 1.5, 0.5]
                            }}
                            transition={{
                                duration: 5 + i,
                                repeat: Infinity,
                                delay: i * 0.8,
                                ease: "easeInOut"
                            }}
                            style={{ bottom: '20%', left: `${30 + i * 15}%` }}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
