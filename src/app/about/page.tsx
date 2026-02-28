"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone, MessageSquare } from "lucide-react";

export default function AboutPage() {
    return (
        <main className="pt-32 min-h-screen bg-background grain mesh-gradient">
            <section className="container mx-auto px-6 py-20 flex flex-col md:flex-row gap-20 items-center">
                <div className="md:w-1/2">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-display-fluid text-8xl mb-12">
                            农业 <br /><span className="text-secondary italic">核心。</span>
                        </h1>
                        <p className="text-xl text-foreground/50 leading-relaxed mb-12 max-w-xl">
                            AgriNova 的创立是为了弥合生物必然性与技术能力之间的鸿沟。我们不只是开发软件；我们正在为一个饥渴的星球构建数字基础。
                        </p>

                        <div className="grid grid-cols-2 gap-8 mb-12 border-t border-foreground/5 pt-12">
                            <div className="group cursor-default">
                                <div className="text-[10px] font-black uppercase tracking-widest text-primary/30 mb-2 group-hover:text-accent transition-colors">全球总部</div>
                                <div className="text-sm font-bold">帕罗奥图, 加州</div>
                            </div>
                            <div className="group cursor-default">
                                <div className="text-[10px] font-black uppercase tracking-widest text-primary/30 mb-2 group-hover:text-accent transition-colors">成立于</div>
                                <div className="text-sm font-bold">2024</div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 30 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="md:w-1/2 w-full"
                >
                    <div className="glass p-12 rounded-[3.5rem] border-white/20 shadow-2xl shadow-primary/5 hover:shadow-accent/5 transition-all duration-700">
                        <h2 className="text-3xl font-bold mb-8">建立联系。</h2>
                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground/40">姓名</label>
                                <input type="text" className="w-full bg-primary/5 border border-foreground/5 rounded-2xl px-6 py-4 focus:border-accent/40 outline-none transition-all" placeholder="陈默" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground/40">专业邮箱</label>
                                <input type="email" className="w-full bg-primary/5 border border-foreground/5 rounded-2xl px-6 py-4 focus:border-accent/40 outline-none transition-all" placeholder="chen@terrace.ag" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground/40">关注领域</label>
                                <select className="w-full bg-primary/5 border border-foreground/5 rounded-2xl px-6 py-4 focus:border-accent/40 outline-none transition-all appearance-none cursor-pointer">
                                    <option>智慧种植</option>
                                    <option>畜牧智能</option>
                                    <option>水产核心</option>
                                    <option>政府 / ESG</option>
                                </select>
                            </div>
                            <button className="w-full bg-primary text-primary-foreground py-6 rounded-2xl font-black uppercase tracking-[0.4em] hover:bg-accent hover:text-accent-foreground transition-all active:scale-95 mt-6">
                                预约演示
                            </button>
                        </form>
                    </div>
                </motion.div>
            </section>

            {/* Global Presence */}
            <section className="py-40 bg-card border-t border-foreground/5">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-12"
                    >
                        {[
                            { label: "直接咨询", value: "HQ@AGRINOVA.AI", icon: Mail },
                            { label: "全球办公室", value: "帕罗奥图 • 奥斯劳 • 新加坡", icon: MapPin },
                            { label: "技术支持中心", value: "+1 (888) TERRA-OS", icon: Phone }
                        ].map((contact, i) => (
                            <div key={i} className="flex flex-col items-center text-center group cursor-default">
                                <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <contact.icon className="w-6 h-6 text-primary group-hover:text-accent transition-colors" />
                                </div>
                                <div className="text-[10px] font-black uppercase tracking-[0.3em] text-foreground/30 mb-2">{contact.label}</div>
                                <div className="text-xl font-bold group-hover:text-primary transition-colors">{contact.value}</div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </section>
        </main>
    );
}
