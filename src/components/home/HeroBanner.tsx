"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BANNERS } from "@/lib/data";

// Placeholder drink SVGs as inline components
function DrinkPlaceholder({ color, size = 120 }: { color: string; size?: number }) {
  return (
    <svg width={size} height={size * 1.3} viewBox="0 0 100 130" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Cup body */}
      <path d="M25 40 L30 115 Q50 125 70 115 L75 40 Z" fill="rgba(255,255,255,0.25)" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5"/>
      {/* Straw */}
      <rect x="55" y="5" width="6" height="70" rx="3" fill="rgba(255,255,255,0.6)"/>
      {/* Ice cubes */}
      <rect x="35" y="70" width="15" height="15" rx="3" fill={color} opacity="0.5"/>
      <rect x="52" y="80" width="12" height="12" rx="3" fill={color} opacity="0.4"/>
      {/* Drink color fill */}
      <path d="M26 55 L30 115 Q50 125 70 115 L74 55 Z" fill={color} opacity="0.7"/>
      {/* Foam/cream on top */}
      <ellipse cx="50" cy="40" rx="25" ry="8" fill="rgba(255,255,255,0.8)"/>
      <ellipse cx="42" cy="38" rx="8" ry="5" fill="white" opacity="0.9"/>
      <ellipse cx="58" cy="39" rx="6" ry="4" fill="white" opacity="0.9"/>
    </svg>
  );
}

const DRINK_COLORS = ["#8FBC8F", "#D2691E", "#228B22"];

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = useCallback((next: number) => {
    setDirection(next > current ? 1 : -1);
    setCurrent(next);
  }, [current]);

  // Auto-advance
  useEffect(() => {
    const id = setInterval(() => {
      go((current + 1) % BANNERS.length);
    }, 4000);
    return () => clearInterval(id);
  }, [current, go]);

  const banner = BANNERS[current];

  return (
    <div className="relative overflow-hidden rounded-none" style={{ background: banner.bgColor }}>
      <AnimatePresence mode="wait" initial={false} custom={direction}>
        <motion.div
          key={banner.id}
          custom={direction}
          initial={{ opacity: 0, x: direction * 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction * -60 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="relative px-6 pt-8 pb-6 flex items-end justify-between min-h-[220px]"
          style={{ background: banner.bgColor }}
        >
          {/* Text content */}
          <div className="flex-1 z-10">
            {/* TCH Logo text */}
            <div className="mb-3">
              <div className="text-white/80 text-[10px] font-bold tracking-widest uppercase leading-none">THE</div>
              <div className="text-white/80 text-[10px] font-bold tracking-widest uppercase leading-none">COFFEE</div>
              <div className="text-white/80 text-[10px] font-bold tracking-widest uppercase leading-none">HOUSE</div>
            </div>

            {/* Main headline */}
            <h1 className="text-white font-black leading-[0.9] mb-1" style={{ fontSize: "clamp(28px,8vw,40px)" }}>
              {banner.title}
            </h1>
            {banner.subtitle && (
              <div className="flex items-center gap-2 text-white/90 font-bold text-sm mb-4">
                <span className="w-4 h-[2px] bg-white/70 rounded" />
                <span>{banner.subtitle}</span>
                <span className="w-4 h-[2px] bg-white/70 rounded" />
              </div>
            )}

            {/* CTA button */}
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="bg-white text-brand-orange font-black text-sm px-5 py-2 rounded-full shadow-badge hover:shadow-lg transition-shadow"
            >
              {banner.ctaText} →
            </motion.button>
          </div>

          {/* Drink image placeholder */}
          <div className="relative shrink-0 mr-2">
            {banner.badge && (
              <motion.div
                initial={{ scale: 0, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 400 }}
                className="absolute -top-2 -right-2 z-10 bg-white rounded-full w-16 h-16 flex flex-col items-center justify-center shadow-badge"
              >
                <span className="text-[8px] font-black text-brand-orange leading-none">LIMITED</span>
                <span className="text-[8px] font-black text-brand-orange leading-none">OFFER</span>
                <span className="text-lg">👑</span>
              </motion.div>
            )}
            <DrinkPlaceholder color={DRINK_COLORS[current % DRINK_COLORS.length]} size={100} />
          </div>

          {/* Decorative blobs */}
          <div className="absolute bottom-0 right-0 w-32 h-32 rounded-full opacity-20" style={{ background: "rgba(255,255,255,0.2)", transform: "translate(30%, 30%)" }} />
          <div className="absolute top-0 right-1/4 w-20 h-20 rounded-full opacity-10" style={{ background: "rgba(255,255,255,0.3)" }} />
        </motion.div>
      </AnimatePresence>

      {/* Dot indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-20">
        {BANNERS.map((_, i) => (
          <button
            key={i}
            onClick={() => go(i)}
            className={`carousel-dot transition-all duration-300 ${i === current ? "active" : ""}`}
            aria-label={`Banner ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
