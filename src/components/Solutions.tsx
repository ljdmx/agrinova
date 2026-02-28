"use client";

import { motion } from "framer-motion";
import { Sprout, Beef, Fish, Landmark } from "lucide-react";

const solutions = [
    { title: "智慧种植", desc: "为大田作物和果园提供自主灌溉与施肥解决方案。", icon: Sprout, roi: "产量提升 +18%" },
    { title: "畜牧管理", desc: "为乳制品和家禽养殖提供精准健康追踪与设施自动化。", icon: Beef, roi: "死亡率降低 -30%" },
    { title: "水产养殖", desc: "为陆基养殖提供水质自动化与智能喂养系统。", icon: Fish, roi: "生长速率提升 +22%" },
    { title: "政府 API", desc: "国家级数字农业监测与补贴管理系统。", icon: Landmark, roi: "100% 可追溯性" },
];

export default function SolutionsSection() {
    return (
        <section className="py-32 bg-background relative grain mesh-gradient">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-display-fluid mb-6">垂直领域 <span className="text-primary italic">卓越。</span></h2>
                    <p className="text-xl text-foreground/50 max-w-2xl mx-auto">为现代农业景观的每一个维度提供工程化解决方案。</p>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={{
                        hidden: { opacity: 0 },
                        visible: {
                            opacity: 1,
                            transition: {
                                staggerChildren: 0.1,
                                delayChildren: 0.2
                            }
                        }
                    }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
                >
                    {solutions.map((item, i) => (
                        <motion.div
                            key={i}
                            variants={{
                                hidden: { opacity: 0, y: 30, scale: 0.95 },
                                visible: {
                                    opacity: 1,
                                    y: 0,
                                    scale: 1,
                                    transition: {
                                        duration: 0.8,
                                        ease: "easeOut"
                                    }
                                }
                            }}
                            className="p-10 rounded-[2.5rem] bg-card border border-white/10 shadow-lg backdrop-blur-xl hover:border-accent/40 transition-all group glass hover:shadow-2xl hover:shadow-accent/5 hover:-translate-y-2 duration-500"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center mb-8 group-hover:bg-accent/10 transition-colors group-hover:scale-110">
                                <item.icon className="w-8 h-8 text-primary group-hover:text-accent transition-colors" />
                            </div>
                            <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">{item.title}</h3>
                            <p className="text-foreground/50 text-sm leading-relaxed mb-8">{item.desc}</p>
                            <div className="pt-6 border-t border-foreground/5 flex items-center justify-between">
                                <span className="text-[10px] font-black uppercase tracking-widest text-accent">{item.roi}</span>
                                <span className="text-primary font-bold text-sm cursor-pointer hover:underline group-hover:text-accent transition-colors">了解更多</span>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
