"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { type Product, formatPrice } from "@/lib/data";
import { cn } from "@/lib/utils";

// Inline SVG drink illustration
function DrinkIllustration({
  category,
  size = 80,
}: {
  category: string;
  size?: number;
}) {
  const colors: Record<string, { cup: string; liquid: string; foam: string }> = {
    coffee:    { cup: "#D4A574", liquid: "#6F4E37", foam: "#F5E6C8" },
    tea:       { cup: "#F4A261", liquid: "#E76F51", foam: "#FFE8D6" },
    matcha:    { cup: "#8FBC8F", liquid: "#3A7D44", foam: "#D4EDDA" },
    smoothie:  { cup: "#F8C8D4", liquid: "#E91E8C", foam: "#FFD6E0" },
    food:      { cup: "#DEB887", liquid: "#C8860A", foam: "#FFF3CD" },
    signature: { cup: "#C9B1FF", liquid: "#7B2D8B", foam: "#EDE0FF" },
  };
  const c = colors[category] || colors.coffee;

  return (
    <svg width={size} height={size * 1.15} viewBox="0 0 80 92" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Shadow */}
      <ellipse cx="40" cy="88" rx="24" ry="4" fill="rgba(0,0,0,0.08)" />
      {/* Cup body */}
      <path d="M18 28 L22 85 Q40 92 58 85 L62 28 Z" fill={c.cup} />
      {/* Liquid */}
      <path d="M19 42 L22 85 Q40 92 58 85 L61 42 Z" fill={c.liquid} />
      {/* Foam */}
      <ellipse cx="40" cy="28" rx="22" ry="8" fill={c.foam} />
      <ellipse cx="32" cy="26" rx="8" ry="5" fill="white" opacity="0.8" />
      <ellipse cx="48" cy="27" rx="6" ry="4" fill="white" opacity="0.7" />
      {/* Straw */}
      <rect x="50" y="4" width="5" height="50" rx="2.5" fill={c.liquid} opacity="0.8" />
      <rect x="50" y="4" width="5" height="50" rx="2.5" fill="white" opacity="0.3" />
      {/* Ice */}
      <rect x="26" y="55" width="12" height="11" rx="2" fill="rgba(255,255,255,0.35)" />
      <rect x="42" y="62" width="10" height="9" rx="2" fill="rgba(255,255,255,0.3)" />
      {/* Cup rim */}
      <path d="M16 25 Q40 32 64 25" stroke={c.cup} strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
}

interface ProductCardProps {
  product: Product;
  variant?: "default" | "horizontal";
  onAdd?: (product: Product) => void;
}

export default function ProductCard({
  product,
  variant = "default",
  onAdd,
}: ProductCardProps) {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    setAdded(true);
    onAdd?.(product);
    setTimeout(() => setAdded(false), 1200);
  };

  if (variant === "horizontal") {
    return (
      <motion.div
        layout
        whileTap={{ scale: 0.97 }}
        className="flex items-center gap-3 bg-white rounded-xl p-3 shadow-card border border-brand-border/40 product-card"
      >
        <div className="relative shrink-0 w-20 h-20 bg-brand-gray rounded-xl flex items-center justify-center overflow-hidden">
          <DrinkIllustration category={product.category} size={64} />
          {product.isBestSeller && (
            <div className="absolute bottom-1 right-1">
              <div className="badge-bestseller w-7 h-7 text-[7px]">BEST SELLER</div>
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-brand-text font-semibold text-sm leading-snug line-clamp-2 mb-1">
            {product.name}
          </h4>
          <div className="flex items-center gap-2">
            <span className="text-brand-text font-bold text-sm">{formatPrice(product.price)}</span>
            {product.originalPrice && product.originalPrice !== product.price && (
              <span className="text-brand-muted text-xs line-through">{formatPrice(product.originalPrice)}</span>
            )}
          </div>
        </div>
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={handleAdd}
          className={cn(
            "w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all",
            added ? "bg-brand-green" : "bg-brand-orange"
          )}
        >
          <Plus size={18} className="text-white" strokeWidth={2.5} />
        </motion.button>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileTap={{ scale: 0.95 }}
      className="product-card flex flex-col min-w-[140px] max-w-[160px]"
    >
      {/* Image area */}
      <div className="relative w-full aspect-square bg-brand-gray rounded-2xl overflow-hidden mb-2 flex items-center justify-center">
        <DrinkIllustration category={product.category} size={90} />
        {product.isBestSeller && (
          <div className="absolute bottom-2 right-2">
            <div className="badge-bestseller">BEST SELLER</div>
          </div>
        )}
        {product.isNew && (
          <div className="absolute top-2 left-2 bg-brand-green text-white text-[9px] font-black px-1.5 py-0.5 rounded-full">
            MỚI
          </div>
        )}
        {product.badge && (
          <div className="absolute top-2 left-2 bg-brand-purple text-white text-[8px] font-black px-1.5 py-0.5 rounded-full leading-tight max-w-[52px] text-center">
            {product.badge}
          </div>
        )}
      </div>

      {/* Name */}
      <h4 className="text-brand-text font-semibold text-xs leading-snug line-clamp-2 mb-1 px-0.5 flex-1">
        {product.name}
      </h4>

      {/* Price row */}
      <div className="flex items-baseline gap-1.5 mb-2 px-0.5">
        <span className="text-brand-text font-bold text-sm">{formatPrice(product.price)}</span>
        {product.originalPrice && product.originalPrice > product.price && (
          <span className="text-brand-muted text-[10px] line-through">{formatPrice(product.originalPrice)}</span>
        )}
      </div>

      {/* CTA button */}
      <motion.button
        whileTap={{ scale: 0.93 }}
        onClick={handleAdd}
        className={cn(
          "w-full py-2 rounded-lg text-xs font-bold transition-all",
          added
            ? "bg-brand-green text-white"
            : "bg-brand-orange-soft text-brand-orange hover:bg-brand-orange hover:text-white"
        )}
      >
        {added ? "✓ Đã thêm" : "CHỌN"}
      </motion.button>
    </motion.div>
  );
}
