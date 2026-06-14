"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { RoleGuide } from "@/data/roles";
import { Check, X, AlertTriangle, ShieldAlert, Clock, Info, Award } from "lucide-react";

interface LaneGuideProps {
  role: RoleGuide;
}

// Fallback avatar helper to handle unloaded images gracefully
function HeroAvatar({ src, name }: { src: string; name: string }) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-2 border-mlbb-navy-accent relative bg-mlbb-navy-dark flex items-center justify-center group-hover:border-mlbb-gold transition-colors duration-300 shadow-[inset_0_0_15px_rgba(0,0,0,0.6)]">
      {!hasError ? (
        <img
          src={src}
          alt={name}
          className="w-full h-full object-cover"
          onError={() => setHasError(true)}
        />
      ) : null}
      {hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-mlbb-purple-light to-mlbb-navy-accent text-mlbb-gold font-heading text-4xl font-bold select-none">
          {name[0]}
        </div>
      )}
    </div>
  );
}

export default function LaneGuide({ role }: LaneGuideProps) {
  // Animation variants for entering content
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100 } },
  };

  return (
    <motion.div
      key={role.id}
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-10"
    >
      {/* Title & Description Header */}
      <motion.div variants={itemVariants} className="bg-mlbb-navy-light/40 border border-mlbb-navy-light p-6 md:p-8 rounded-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-mlbb-purple/20 rounded-full blur-[80px] pointer-events-none" />
        
        <span className="text-sm font-semibold uppercase tracking-widest text-mlbb-gold font-heading">
          Panduan Detail
        </span>
        <h2 className="text-4xl md:text-5xl font-heading font-bold text-white tracking-wide mt-1 uppercase">
          Strategi {role.name}
        </h2>
        <p className="text-gray-300 mt-4 text-base md:text-lg max-w-3xl leading-relaxed">
          {role.description}
        </p>
      </motion.div>

      {/* Core Principles */}
      <motion.div variants={itemVariants} className="bg-mlbb-navy-light/40 border border-mlbb-navy-light p-6 md:p-8 rounded-lg">
        <h3 className="text-2xl font-heading font-bold text-white tracking-wide uppercase flex items-center gap-2 mb-6">
          <Info className="w-5 h-5 text-mlbb-gold" />
          Prinsip Utama Laning
        </h3>
        <ul className="space-y-4">
          {role.principles.map((principle, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start gap-3 text-gray-300 text-sm md:text-base leading-relaxed"
            >
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-mlbb-gold/10 text-mlbb-gold shrink-0 text-xs font-bold font-heading border border-mlbb-gold/30 mt-0.5">
                {index + 1}
              </span>
              <p>{principle}</p>
            </motion.li>
          ))}
        </ul>
      </motion.div>

      {/* DOs & DON'Ts Columns */}
      <motion.div variants={itemVariants} className="grid md:grid-cols-2 gap-6">
        {/* DOs */}
        <div className="bg-emerald-950/20 border border-emerald-900/40 p-6 md:p-8 rounded-lg shadow-lg">
          <h4 className="text-xl font-heading font-bold text-emerald-400 tracking-wider uppercase flex items-center gap-2 mb-6">
            <div className="p-1 rounded bg-emerald-500/10 text-emerald-400">
              <Check className="w-5 h-5" />
            </div>
            Yang Harus Dilakukan (Do&apos;s)
          </h4>
          <ul className="space-y-4">
            {role.dos.map((item, index) => (
              <li key={index} className="flex items-start gap-3 text-gray-300 text-sm md:text-base">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0 animate-pulse" />
                <p>{item}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* DON'Ts */}
        <div className="bg-red-950/20 border border-red-900/40 p-6 md:p-8 rounded-lg shadow-lg">
          <h4 className="text-xl font-heading font-bold text-rose-400 tracking-wider uppercase flex items-center gap-2 mb-6">
            <div className="p-1 rounded bg-rose-500/10 text-rose-400">
              <X className="w-5 h-5" />
            </div>
            Yang Harus Dihindari (Don&apos;ts)
          </h4>
          <ul className="space-y-4">
            {role.donts.map((item, index) => (
              <li key={index} className="flex items-start gap-3 text-gray-300 text-sm md:text-base">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-2 shrink-0 animate-pulse" />
                <p>{item}</p>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      {/* Timeline Priority Breakdown */}
      <motion.div variants={itemVariants} className="bg-mlbb-navy-light/40 border border-mlbb-navy-light p-6 md:p-8 rounded-lg">
        <h3 className="text-2xl font-heading font-bold text-white tracking-wide uppercase flex items-center gap-2 mb-8">
          <Clock className="w-5 h-5 text-mlbb-gold" />
          Prioritas Fase Permainan
        </h3>
        <div className="grid md:grid-cols-3 gap-6 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-[28px] left-[10%] right-[10%] h-[2px] bg-mlbb-navy-accent -z-10" />

          {/* Early Game */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left relative">
            <div className="w-12 h-12 rounded-full bg-mlbb-navy-accent border-2 border-mlbb-gold text-mlbb-gold flex items-center justify-center font-heading font-bold text-lg mb-4 shadow-[0_0_10px_rgba(240,192,64,0.3)]">
              0-5m
            </div>
            <h4 className="font-heading text-xl font-bold text-white uppercase tracking-wide">Early Game</h4>
            <p className="text-gray-400 text-sm mt-2 leading-relaxed">
              {role.priorities.early}
            </p>
          </div>

          {/* Mid Game */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left relative">
            <div className="w-12 h-12 rounded-full bg-mlbb-navy-accent border-2 border-mlbb-purple-light text-mlbb-purple-light flex items-center justify-center font-heading font-bold text-lg mb-4 shadow-[0_0_10px_rgba(44,27,77,0.3)]">
              5-12m
            </div>
            <h4 className="font-heading text-xl font-bold text-white uppercase tracking-wide">Mid Game</h4>
            <p className="text-gray-400 text-sm mt-2 leading-relaxed">
              {role.priorities.mid}
            </p>
          </div>

          {/* Late Game */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left relative">
            <div className="w-12 h-12 rounded-full bg-mlbb-navy-accent border-2 border-red-500 text-red-500 flex items-center justify-center font-heading font-bold text-lg mb-4 shadow-[0_0_10px_rgba(239,68,68,0.3)]">
              12m+
            </div>
            <h4 className="font-heading text-xl font-bold text-white uppercase tracking-wide">Late Game</h4>
            <p className="text-gray-400 text-sm mt-2 leading-relaxed">
              {role.priorities.late}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Recommended Meta Heroes */}
      <motion.div variants={itemVariants} className="bg-mlbb-navy-light/40 border border-mlbb-navy-light p-6 md:p-8 rounded-lg">
        <h3 className="text-2xl font-heading font-bold text-white tracking-wide uppercase flex items-center gap-2 mb-6">
          <Award className="w-5 h-5 text-mlbb-gold" />
          Rekomendasi Hero Meta Terkuat
        </h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {role.metaHeroes.map((hero, index) => {
            const isTierSPlus = hero.tier === "S+";
            return (
              <div
                key={index}
                className="bg-mlbb-navy-dark/50 border border-mlbb-navy-light/50 hover:border-mlbb-gold/30 p-5 rounded-lg flex flex-col items-center text-center relative overflow-hidden group transition-all duration-300"
              >
                {/* Tier Badge */}
                <span className={`absolute top-2 right-2 px-2 py-0.5 rounded text-xs font-bold font-heading border ${
                  isTierSPlus
                    ? "bg-red-500/10 text-red-400 border-red-500/20 shadow-[0_0_10px_rgba(239,68,68,0.1)]"
                    : "bg-mlbb-gold/10 text-mlbb-gold border-mlbb-gold/20 shadow-[0_0_10px_rgba(240,192,64,0.1)]"
                }`}>
                  {hero.tier}
                </span>

                {/* Hero Avatar */}
                <HeroAvatar src={hero.imagePath} name={hero.name} />

                {/* Hero Name */}
                <h4 className="font-heading text-xl font-bold text-white tracking-wide mt-2 uppercase">
                  {hero.name}
                </h4>

                {/* Hero Description */}
                <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                  {hero.description}
                </p>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Common Mistakes */}
      <motion.div variants={itemVariants} className="bg-amber-950/10 border border-amber-900/30 p-6 md:p-8 rounded-lg">
        <h3 className="text-2xl font-heading font-bold text-amber-500 tracking-wide uppercase flex items-center gap-2 mb-6">
          <ShieldAlert className="w-5 h-5" />
          Kesalahan Umum Pemula
        </h3>
        <div className="space-y-4">
          {role.mistakes.map((mistake, index) => (
            <div key={index} className="flex gap-4 p-4 rounded bg-mlbb-navy-dark/60 border border-amber-900/10">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-amber-500/10 text-amber-500 shrink-0">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                {mistake}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
