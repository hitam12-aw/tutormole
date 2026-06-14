"use client";

import { motion } from "framer-motion";
import { Compass, Shield, Sword, Target } from "lucide-react";

interface HeroProps {
  onExploreClick: () => void;
}

export default function Hero({ onExploreClick }: HeroProps) {
  return (
    <section className="relative min-h-[85vh] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-mlbb-purple-dark via-mlbb-navy to-mlbb-navy-dark px-4 py-20 border-b border-mlbb-gold/10">
      {/* Background Cinematic Glows */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-mlbb-purple-light/10 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-mlbb-gold/5 rounded-full filter blur-[120px] pointer-events-none" />

      {/* Decorative Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0c1324_1px,transparent_1px),linear-gradient(to_bottom,#0c1324_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-35" />

      {/* Content Container */}
      <div className="relative max-w-4xl text-center z-10 flex flex-col items-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-mlbb-gold/30 bg-mlbb-purple-dark/80 text-mlbb-gold text-xs font-semibold uppercase tracking-widest mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-mlbb-gold animate-pulse" />
          Meta Laning Season 32
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-heading text-5xl md:text-8xl font-bold tracking-tight uppercase leading-none text-white drop-shadow-md select-none"
        >
          Buat Kalian<br className="md:hidden" />
          <span className="bg-gradient-to-r from-mlbb-gold via-[#FFF080] to-mlbb-gold-dark bg-clip-text text-transparent animate-pulse">
            Yang belum Immortal
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6 text-gray-400 md:text-lg max-w-2xl text-center leading-relaxed"
        >
          Buat kaliani yang stuck di honor dan sering pake hero gajelas baca ini tolol biar immortal
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-10"
        >
          <button
            onClick={onExploreClick}
            className="group relative px-8 py-4 bg-gradient-to-r from-mlbb-gold-dark via-mlbb-gold to-mlbb-gold-dark text-mlbb-navy-dark font-heading text-xl font-bold uppercase tracking-wider rounded border border-mlbb-gold/50 shadow-[0_0_15px_rgba(240,192,64,0.3)] transition-all duration-300 hover:shadow-[0_0_25px_rgba(240,192,64,0.6)] hover:scale-105"
          >
            Pilih Role Anda
            <span className="absolute inset-0 w-full h-full bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity rounded" />
          </button>
        </motion.div>

        {/* Floating Icons/Mini-Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 w-full max-w-3xl border-t border-mlbb-navy-light pt-8"
        >
          <div className="flex flex-col items-center p-3 rounded-lg bg-mlbb-navy-light/40 border border-mlbb-navy-light">
            <Sword className="w-6 h-6 text-mlbb-gold mb-2" />
            <span className="text-white font-heading font-semibold text-lg">SERANGAN</span>
            <span className="text-xs text-gray-500">Carry Gold & Exp</span>
          </div>
          <div className="flex flex-col items-center p-3 rounded-lg bg-mlbb-navy-light/40 border border-mlbb-navy-light">
            <Shield className="w-6 h-6 text-mlbb-gold mb-2" />
            <span className="text-white font-heading font-semibold text-lg">ZONING & PEEL</span>
            <span className="text-xs text-gray-500">Garis Depan Exp & Roam</span>
          </div>
          <div className="flex flex-col items-center p-3 rounded-lg bg-mlbb-navy-light/40 border border-mlbb-navy-light">
            <Compass className="w-6 h-6 text-mlbb-gold mb-2" />
            <span className="text-white font-heading font-semibold text-lg">ROTASI PETA</span>
            <span className="text-xs text-gray-500">Tempo Mid & Jungle</span>
          </div>
          <div className="flex flex-col items-center p-3 rounded-lg bg-mlbb-navy-light/40 border border-mlbb-navy-light">
            <Target className="w-6 h-6 text-mlbb-gold mb-2" />
            <span className="text-white font-heading font-semibold text-lg">OBJEKTIF</span>
            <span className="text-xs text-gray-500">Turtle, Lord, & Turret</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
