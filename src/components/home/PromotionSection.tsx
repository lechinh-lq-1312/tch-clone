"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Clock } from "lucide-react";
import { PROMOTIONS, type Promotion } from "@/lib/data";
import Badge from "@/components/ui/Badge";
import CountdownTimer from "@/components/ui/CountdownTimer";

function PromotionCard({ promo }: { promo: Promotion }) {
  // Gradient backgrounds based on bannerBg
  const gradients: Record<string, string> = {
    "#A8D5A2": "linear-gradient(135deg, #A8D5A2 0%, #52B788 100%)",
    "#FFD93D": "linear-gradient(135deg, #FFD93D 0%, #F4A261 100%)",
    "#CB5430": "linear-gradient(135deg, #CB5430 0%, #E63946 100%)",
  };
  const gradient = gradients[promo.bannerBg] || `linear-gradient(135deg, ${promo.bannerBg} 0%, ${promo.bannerBg}CC 100%)`;

  return (
    <div className="rounded-2xl overflow-hidden border border-brand-border shadow-card bg-white w-full">
      {/* Banner image area */}
      <div
        className="relative h-36 flex items-center justify-center overflow-hidden"
        style={{ background: gradient }}
      >
        {/* Countdown badge top-right */}
        {promo.timeLeft && (
          <div className="absolute top-3 right-3 flex items-center gap-1 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1">
            <Clock size={11} className="text-brand-orange" />
            <span className="text-[11px] font-bold text-brand-orange">{promo.timeLeft}</span>
          </div>
        )}

        {/* Promo title */}
        <div className="px-4 text-center">
          <h3
            className="font-black text-white leading-tight drop-shadow-lg"
            style={{ fontSize: "clamp(16px,5vw,22px)", textShadow: "0 2px 8px rgba(0,0,0,0.3)" }}
          >
            {promo.title.toUpperCase()}
          </h3>
          {promo.code && (
            <div className="mt-2 inline-block bg-white/25 backdrop-blur-sm rounded-lg px-3 py-1">
              <span className="text-white text-xs font-bold">Nhập mã: </span>
              <span className="text-white text-xs font-black tracking-wider">{promo.code}</span>
            </div>
          )}
        </div>

        {/* Decorative circles */}
        <div className="absolute -bottom-6 -left-6 w-20 h-20 rounded-full bg-white/10" />
        <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-white/10" />
      </div>

      {/* Card body */}
      <div className="p-4">
        <p className="text-brand-text font-semibold text-sm leading-snug mb-2">{promo.title}</p>
        {promo.description && (
          <p className="text-brand-muted text-xs mb-3">{promo.description}</p>
        )}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-brand-muted text-xs">
            <Clock size={11} />
            <span>{promo.startDate} - {promo.endDate}</span>
          </div>
          <Badge variant="active">ĐANG DIỄN RA</Badge>
        </div>
      </div>
    </div>
  );
}

export default function PromotionSection() {
  const [current, setCurrent] = useState(0);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + PROMOTIONS.length) % PROMOTIONS.length);
  }, []);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % PROMOTIONS.length);
  }, []);

  return (
    <section className="px-4 py-5">
      {/* Section header */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-brand-purple font-black text-lg tracking-wide uppercase">
          BỘ SƯU TẬP
        </h2>
        <div className="flex gap-2">
          <button
            onClick={prev}
            className="w-7 h-7 rounded-full border border-brand-border flex items-center justify-center hover:border-brand-orange hover:text-brand-orange active:scale-90 transition-all"
          >
            <ChevronLeft size={14} />
          </button>
          <button
            onClick={next}
            className="w-7 h-7 rounded-full border border-brand-border flex items-center justify-center hover:border-brand-orange hover:text-brand-orange active:scale-90 transition-all"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* Card carousel */}
      <div className="relative overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            <PromotionCard promo={PROMOTIONS[current]} />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-1.5 mt-3">
        {PROMOTIONS.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === current ? "w-5 bg-brand-orange" : "w-1.5 bg-brand-border"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
