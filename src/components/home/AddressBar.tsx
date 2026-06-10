"use client";

import { MapPin, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

export default function AddressBar() {
  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      className="w-full mx-auto flex items-center gap-2 bg-brand-orange-soft border border-brand-cream-dark rounded-xl px-4 py-3 hover:border-brand-orange transition-colors"
    >
      <MapPin size={16} className="text-brand-orange shrink-0" fill="#FEF5E7" />
      <div className="flex-1 text-left min-w-0">
        <p className="text-brand-muted text-[10px] leading-none mb-0.5">Giao đến</p>
        <p className="text-brand-text text-xs font-semibold truncate">
          Chọn địa chỉ giao hàng của bạn
        </p>
      </div>
      <ChevronRight size={14} className="text-brand-muted shrink-0" />
    </motion.button>
  );
}
