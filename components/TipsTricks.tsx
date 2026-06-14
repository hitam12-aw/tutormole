"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { generalTips } from "@/data/tips";
import { Map, Target, Wrench, Eye, LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Map: Map,
  Target: Target,
  Wrench: Wrench,
  Eye: Eye,
};

export default function TipsTricks() {
  const [activeTipId, setActiveTipId] = useState(generalTips[0].id);
  const activeTip = generalTips.find((t) => t.id === activeTipId) || generalTips[0];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-white tracking-wide uppercase">
          Tips Makro Umum
        </h2>
        <p className="text-gray-400 mt-2 text-sm md:text-base">
          Menguasai lane Anda hanyalah setengah dari pertempuran. Untuk meraih kemenangan, Anda harus memahami strategi makro tingkat tinggi ini.
        </p>
      </div>

      {/* Selector Tabs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {generalTips.map((tip) => {
          const Icon = iconMap[tip.iconName] || Map;
          const isActive = tip.id === activeTipId;

          return (
            <button
              key={tip.id}
              onClick={() => setActiveTipId(tip.id)}
              className={`p-4 rounded-lg border flex flex-col items-center justify-center text-center transition-all duration-300 gap-2 ${
                isActive
                  ? "bg-mlbb-purple-light/20 border-mlbb-gold text-white shadow-[0_0_15px_rgba(240,192,64,0.15)]"
                  : "bg-mlbb-navy-light/30 border-mlbb-navy-light text-gray-400 hover:bg-mlbb-navy-light/50 hover:text-white"
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? "text-mlbb-gold" : "text-gray-500"}`} />
              <span className="font-heading font-semibold text-sm uppercase tracking-wider">
                {tip.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Tip Detail Panel */}
      <div className="bg-mlbb-navy-light/40 border border-mlbb-navy-light rounded-lg overflow-hidden min-h-[300px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTip.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="p-6 md:p-8"
          >
            {/* Category Tag & Title */}
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="px-2.5 py-0.5 rounded bg-mlbb-purple-dark text-mlbb-gold text-xs font-semibold uppercase tracking-wider border border-mlbb-gold/20">
                {activeTip.category}
              </span>
            </div>

            <h3 className="text-2xl font-heading font-bold text-white uppercase tracking-wider">
              {activeTip.title}
            </h3>
            
            <p className="text-gray-300 mt-3 text-sm md:text-base leading-relaxed border-b border-mlbb-navy-light pb-6">
              {activeTip.description}
            </p>

            {/* In-depth details */}
            <div className="mt-6 space-y-6">
              {activeTip.details.map((detailSection, sectionIndex) => (
                <div key={sectionIndex}>
                  <h4 className="font-heading text-lg font-bold text-mlbb-gold uppercase tracking-wide mb-3">
                    {detailSection.subtitle}
                  </h4>
                  <ul className="space-y-3">
                    {detailSection.points.map((point, pointIndex) => {
                      // Format bold markdown points in code representation
                      const formattedPoint = point.replace(
                        /\*\*(.*?)\*\*/g,
                        '<strong class="text-white font-semibold">$1</strong>'
                      );

                      return (
                        <li
                          key={pointIndex}
                          className="flex items-start gap-2.5 text-gray-300 text-sm md:text-base leading-relaxed"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-mlbb-gold mt-2.5 shrink-0" />
                          <p dangerouslySetInnerHTML={{ __html: formattedPoint }} />
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
