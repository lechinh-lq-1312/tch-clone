"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CATEGORIES } from "@/lib/data";
import { cn } from "@/lib/utils";

interface CategoryTabsProps {
  onChange?: (categoryId: string) => void;
}

export default function CategoryTabs({ onChange }: CategoryTabsProps) {
  const [active, setActive] = useState("all");

  const handleSelect = (id: string) => {
    setActive(id);
    onChange?.(id);
  };

  return (
    <div className="scroll-x px-4 py-2 gap-2">
      {CATEGORIES.map((cat) => {
        const isActive = active === cat.id;
        return (
          <motion.button
            key={cat.id}
            whileTap={{ scale: 0.93 }}
            onClick={() => handleSelect(cat.id)}
            className={cn(
              "relative flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all shrink-0",
              isActive
                ? "bg-brand-orange text-white shadow-badge"
                : "bg-brand-gray text-brand-muted hover:bg-brand-border"
            )}
          >
            <span className="text-sm">{cat.icon}</span>
            <span>{cat.name}</span>
            {isActive && (
              <motion.div
                layoutId="cat-active"
                className="absolute inset-0 bg-brand-orange rounded-full -z-10"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
          </motion.button>
        );
      })}
    </div>
  );
}
