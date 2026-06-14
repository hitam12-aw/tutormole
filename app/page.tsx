"use client";

import { useState, useRef } from "react";
import Hero from "@/components/Hero";
import RoleCard from "@/components/RoleCard";
import LaneGuide from "@/components/LaneGuide";
import TipsTricks from "@/components/TipsTricks";
import { rolesData } from "@/data/roles";
import { Shield, Sparkles, Trophy } from "lucide-react";

export default function Home() {
  const [selectedRoleId, setSelectedRoleId] = useState(rolesData[0].id);
  const guidesRef = useRef<HTMLDivElement>(null);
  const tipsRef = useRef<HTMLDivElement>(null);

  const selectedRole = rolesData.find((r) => r.id === selectedRoleId) || rolesData[0];

  const scrollToSection = (elementRef: React.RefObject<HTMLDivElement>) => {
    elementRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleExploreClick = () => {
    scrollToSection(guidesRef);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Sticky Header Nav */}
      <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-mlbb-navy/80 border-b border-mlbb-gold/10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <div className="w-8 h-8 rounded bg-gradient-to-br from-mlbb-gold to-mlbb-gold-dark flex items-center justify-center font-heading font-bold text-mlbb-navy-dark text-xl shadow-[0_0_10px_rgba(240,192,64,0.3)]">
              M
            </div>
            <span className="font-heading text-xl font-bold tracking-wider text-white">
              MLBB <span className="text-mlbb-gold">LANING</span>
            </span>
          </div>

          <nav className="flex items-center gap-6 md:gap-8">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-sm font-heading font-semibold uppercase tracking-wider text-gray-400 hover:text-mlbb-gold transition-colors duration-200"
            >
              Beranda
            </button>
            <button
              onClick={() => scrollToSection(guidesRef)}
              className="text-sm font-heading font-semibold uppercase tracking-wider text-gray-400 hover:text-mlbb-gold transition-colors duration-200"
            >
              Panduan Role
            </button>
            <button
              onClick={() => scrollToSection(tipsRef)}
              className="text-sm font-heading font-semibold uppercase tracking-wider text-gray-400 hover:text-mlbb-gold transition-colors duration-200"
            >
              Tips Makro
            </button>
          </nav>
        </div>
      </header>

      {/* Main Sections */}
      <main className="flex-grow">
        {/* Hero Banner */}
        <div id="home">
          <Hero onExploreClick={handleExploreClick} />
        </div>

        {/* Roles Selector & Guide Section */}
        <div
          ref={guidesRef}
          id="guides"
          className="max-w-7xl mx-auto px-4 md:px-8 py-20 scroll-mt-16"
        >
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-white tracking-wide uppercase">
              Pilih Peran Anda
            </h2>
            <p className="text-gray-400 mt-2 text-sm md:text-base">
              Pilih salah satu role di bawah untuk melihat prinsip laning detail, prioritas fase game, dan kesalahan umum yang harus dihindari.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-16">
            {rolesData.map((role) => (
              <RoleCard
                key={role.id}
                id={role.id}
                name={role.name}
                laneName={role.laneName}
                iconName={role.iconName}
                description={role.description}
                isSelected={role.id === selectedRoleId}
                onClick={() => setSelectedRoleId(role.id)}
              />
            ))}
          </div>

          {/* Detailed Guide Panel */}
          <div className="relative">
            {/* Design accents */}
            <div className="absolute -left-4 top-0 bottom-0 w-[1px] bg-gradient-to-b from-mlbb-gold/30 via-transparent to-transparent hidden lg:block" />
            <LaneGuide role={selectedRole} />
          </div>
        </div>

        {/* General Macro Tips Section */}
        <div
          ref={tipsRef}
          id="tips"
          className="bg-mlbb-navy-dark border-t border-mlbb-navy-light/60 py-20 scroll-mt-16"
        >
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <TipsTricks />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-mlbb-navy-dark/80 border-t border-mlbb-navy-light/40 py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-1">
            <div className="flex items-center gap-2">
              <span className="font-heading text-lg font-bold text-white tracking-widest uppercase">
                MLBB <span className="text-mlbb-gold">Lanes</span>
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-1 text-center md:text-left">
              © {new Date().getFullYear()} MLBB Lanes. Ini adalah situs edukasi tidak resmi. Semua hak cipta dan aset adalah milik Moonton.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5 text-xs text-gray-400">
              <Trophy className="w-4 h-4 text-mlbb-gold" />
              <span>Jaminan Naik Rank</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-gray-400">
              <Sparkles className="w-4 h-4 text-mlbb-gold" />
              <span>Pengalaman Sinematik</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-gray-400">
              <Shield className="w-4 h-4 text-mlbb-gold" />
              <span>Siap Di-deploy</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
