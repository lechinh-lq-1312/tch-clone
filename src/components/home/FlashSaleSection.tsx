"use client";

import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import { FLASH_SALE_PRODUCTS } from "@/lib/data";
import ProductCard from "./ProductCard";
import CountdownTimer from "@/components/ui/CountdownTimer";

// 9 hours 15 mins in seconds
const FLASH_SECONDS = 9 * 3600 + 15 * 60;

export default function FlashSaleSection() {
  return (
    <section className="px-4 py-4">
      {/* Header */}
      <div className="flex items-start justify-between mb-1">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <Zap size={16} className="text-brand-orange" fill="#CB5430" />
            <h2 className="text-brand-purple font-black text-base uppercase tracking-wide">
              1 LY 49K + FREESHIP
            </h2>
          </div>
          <p className="text-brand-purple/70 text-xs font-semibold uppercase tracking-wide">
            (VOUCHER TẠI MỤC ƯU ĐÃI)
          </p>
        </div>
      </div>

      {/* Countdown */}
      <div className="flex items-center gap-2 mb-4">
        <span className="text-brand-muted text-xs">Khuyến mãi còn hiệu lực trong:</span>
        <CountdownTimer targetSeconds={FLASH_SECONDS} variant="inline" />
      </div>

      {/* Products horizontal scroll */}
      <div className="scroll-x pb-2 -mx-4 px-4">
        {FLASH_SALE_PRODUCTS.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.07, duration: 0.3 }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
