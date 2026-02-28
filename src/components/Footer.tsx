import Link from 'next/link';

export function Footer() {
    return (
        <footer className="bg-primary text-primary-foreground pt-32 pb-12 border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
                    <div className="md:col-span-2">
                        <Link href="/" className="flex items-center gap-2 mb-8 group w-fit">
                            <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center group-hover:rotate-12 transition-transform">
                                <span className="text-accent-foreground font-black text-xl">A</span>
                            </div>
                            <span className="font-sans font-black text-2xl tracking-tighter">AGRINOVA</span>
                        </Link>
                        <p className="text-primary-foreground/50 max-w-sm mb-12 leading-relaxed">
                            构建服务于全球生命的基础设施。通过智慧、正直与规模化重塑农业。
                        </p>
                        <div className="flex gap-4">
                            {['Twitter', 'LinkedIn', 'Github'].map((social) => (
                                <Link key={social} href="#" className="w-10 h-10 rounded-full border border-primary-foreground/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all">
                                    <span className="text-[10px] font-bold uppercase">{social[0]}</span>
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold mb-8 uppercase text-[10px] tracking-[0.3em] text-accent">平台产品</h4>
                        <ul className="space-y-4 text-primary-foreground/40 text-xs font-bold uppercase tracking-widest">
                            <li><Link href="/product" className="hover:text-accent transition-colors">TerraOS 核心</Link></li>
                            <li><Link href="/technology" className="hover:text-accent transition-colors">物联网传感器网络</Link></li>
                            <li><Link href="/product" className="hover:text-accent transition-colors">AI 预测套件</Link></li>
                            <li><Link href="/technology" className="hover:text-accent transition-colors">安全协议</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-8 uppercase text-[10px] tracking-[0.3em] text-accent">企业服务</h4>
                        <ul className="space-y-4 text-primary-foreground/40 text-xs font-bold uppercase tracking-widest">
                            <li><Link href="/about" className="hover:text-accent transition-colors">关于我们</Link></li>
                            <li><Link href="/cases" className="hover:text-accent transition-colors">应用案例</Link></li>
                            <li><Link href="/solutions" className="hover:text-accent transition-colors">垂直行业</Link></li>
                            <li><Link href="/about" className="hover:text-accent transition-colors">联系我们</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-12 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-primary-foreground/20">
                    <p>© 2026 AgriNova 数字基础设施。保留所有权利。</p>
                    <div className="flex gap-8">
                        <Link href="#" className="hover:text-accent transition-colors">隐私政策</Link>
                        <Link href="#" className="hover:text-accent transition-colors">服务条款</Link>
                        <Link href="#" className="hover:text-accent transition-colors">ESG 报告</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
