"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const navLinks = [
    { name: "产品中心", href: "/product" },
    { name: "解决方案", href: "/solutions" },
    { name: "核心技术", href: "/technology" },
    { name: "应用案例", href: "/cases" },
    { name: "关于我们", href: "/about" },
];

export function Header() {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6 animate-in fade-in slide-in-from-top-4 duration-1000">
            <nav className="glass flex items-center justify-between w-full max-w-7xl px-8 py-4 rounded-full border-white/20 shadow-2xl">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center group-hover:bg-accent transition-colors">
                        <span className="text-primary-foreground font-black text-xs">A</span>
                    </div>
                    <span className="font-sans font-black text-xl tracking-tighter">AGRINOVA</span>
                </Link>

                <div className="hidden md:flex items-center gap-10">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-xs font-bold uppercase tracking-widest text-foreground/60 hover:text-primary transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                <Link
                    href="/about"
                    className="bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest px-6 py-3 rounded-full hover:bg-accent hover:text-accent-foreground transition-all active:scale-95"
                >
                    预约演示
                </Link>
            </nav>
        </header>
    );
}
