'use client';

import { motion } from 'framer-motion';
import { CircuitBoard, Zap, TreePine, Leaf } from 'lucide-react';

export default function Hero() {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-cyber-black">
            {/* Background Effects */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,102,255,0.05),transparent)]" />
                {/* Grid Pattern */}
                <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
            </div>

            <div className="container relative z-10 px-4 py-20 flex flex-col items-center text-center">
                {/* Animated Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center gap-2 px-3 py-1 mb-8 rounded-full bg-forest-900/50 border border-forest-500/30 text-forest-500 text-sm font-mono tracking-wider"
                >
                    <span className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse"></span>
                    DOĞA & TEKNOLOJİ ATÖLYESİ
                </motion.div>

                {/* Main Heading */}
                <div className="relative mb-6">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-2"
                    >
                        GELECEĞİ <span className="text-neon-cyan">KODLA</span>,
                    </motion.h1>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-forest-500 to-emerald-300"
                    >
                        DOĞAYI KEŞFET
                    </motion.h1>

                    {/* Decorative Elements around Text */}
                    <CircuitBoard className="absolute -top-12 -right-12 text-neon-cyan/10 w-32 h-32 hidden md:block" />
                    <TreePine className="absolute -bottom-8 -left-12 text-forest-500/10 w-24 h-24 hidden md:block" />
                </div>

                {/* Description */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="text-lg md:text-xl text-zinc-400 max-w-2xl mb-12 leading-relaxed"
                >
                    İda Kaşifleri olarak, çocuklarımızı <span className="text-neon-cyan font-medium">Arduino</span> ile teknoloji dünyasına, <span className="text-forest-500 font-medium">doğa gezileri</span> ile yaşamın kaynağına götürüyoruz.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
                >
                    <a href="/contact" className="px-8 py-4 bg-neon-blue rounded-xl text-white font-bold tracking-wide hover:bg-blue-600 transition-all hover:scale-105 shadow-[0_0_20px_rgba(0,102,255,0.3)]">
                        KAŞİF OL
                    </a>
                    <a href="/about" className="px-8 py-4 bg-transparent border border-white/10 rounded-xl text-white font-medium tracking-wide hover:bg-white/5 transition-all hover:border-white/20">
                        HİKAYEMİZİ OKU
                    </a>
                </motion.div>
            </div>

            {/* Floating Elements Animation */}
            <div className="absolute top-1/4 left-10 opacity-20 hidden lg:block">
                <Leaf className="w-16 h-16 text-forest-500 animate-bounce" style={{ animationDuration: '3s' }} />
            </div>
            <div className="absolute bottom-1/4 right-10 opacity-20 hidden lg:block">
                <Zap className="w-16 h-16 text-neon-cyan animate-pulse-slow" />
            </div>
        </section>
    );
}
