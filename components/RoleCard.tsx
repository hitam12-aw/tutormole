"use client";

import { motion } from "framer-motion";
import { Coins, ShieldAlert, Sparkles, Sword, Compass, LucideIcon } from "lucide-react";

// Explicit icon mapping to avoid dynamic bundler issues
const iconMap: Record<string, LucideIcon> = {
  Coins: Coins,
  ShieldAlert: ShieldAlert,
  Sparkles: Sparkles,
  Sword: Sword,
  Compass: Compass,
};

interface RoleCardProps {
  id: string;
  name: string;
  laneName: string;
  iconName: string;
  description: string;
  isSelected: boolean;
  onClick: () => void;
}

export default function RoleCard({
  name,
  laneName,
  iconName,
  description,
  isSelected,
  onClick,
}: RoleCardProps) {
  const IconComponent = iconMap[iconName] || Sword;

  return (
    <motion.button
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`relative w-full text-left p-5 rounded-lg border transition-all duration-300 overflow-hidden flex flex-col justify-between min-h-[160px] cursor-pointer ${
        isSelected
          ? "bg-gradient-to-br from-mlbb-navy-light to-mlbb-purple-dark border-mlbb-gold shadow-[0_0_20px_rgba(240,192,64,0.2)]"
          : "bg-mlbb-navy-light/40 hover:bg-mlbb-navy-light/70 border-mlbb-navy-light hover:border-mlbb-purple/50 shadow-md hover:shadow-[0_0_20px_rgba(44,27,77,0.3)]"
      }`}
    >
      {/* Selection Glow Indicator */}
      {isSelected && (
        <span className="absolute top-0 right-0 w-24 h-24 bg-mlbb-gold/10 rounded-full blur-xl pointer-events-none" />
      )}

      {/* Header Info */}
      <div className="flex items-start justify-between w-full">
        <div>
          <span className="text-xs uppercase font-semibold text-gray-500 tracking-wider">
            {laneName}
          </span>
          <h3 className="font-heading text-2xl font-bold text-white tracking-wide mt-0.5">
            {name}
          </h3>
        </div>
        
        {/* Icon container */}
        <div
          className={`p-2.5 rounded ${
            isSelected
              ? "bg-mlbb-gold text-mlbb-navy-dark shadow-[0_0_10px_rgba(240,192,64,0.4)]"
              : "bg-mlbb-navy-accent text-gray-400 group-hover:text-mlbb-gold"
          } transition-colors duration-300`}
        >
          <IconComponent className="w-5 h-5" />
        </div>
      </div>

      {/* Bottom Description */}
      <p className="text-sm text-gray-400 mt-4 leading-relaxed line-clamp-2">
        {description}
      </p>

      {/* Bottom Border Accent for Selected card */}
      <span
        className={`absolute bottom-0 left-0 w-full h-[3px] transition-transform duration-500 origin-left ${
          isSelected ? "bg-mlbb-gold scale-x-100" : "bg-transparent scale-x-0"
        }`}
      />
    </motion.button>
  );
}
