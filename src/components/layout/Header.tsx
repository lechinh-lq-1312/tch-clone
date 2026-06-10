"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronDown, User, Search, ShoppingCart } from "lucide-react";
import { cn } from "@/lib/utils";

interface HeaderProps {
  showBack?: boolean;
  title?: string;
  showSearch?: boolean;
  showCart?: boolean;
  cartCount?: number;
  onBack?: () => void;
}

const BRAND_OPTIONS = [
  { id: "tch", name: "The Coffee House", color: "#CB5430" },
  { id: "ut",  name: "Universal Tea",    color: "#2D6A4F" },
  { id: "fc",  name: "Flychef",          color: "#E63946" },
];

export default function Header({
  showBack = true,
  title = "The Coffee House",
  showSearch = false,
  showCart = false,
  cartCount = 0,
  onBack,
}: HeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selected, setSelected] = useState(BRAND_OPTIONS[0]);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-header">
      <div className="flex items-center justify-between px-4 h-14">
        {/* Left — back arrow */}
        <div className="w-10 flex items-center">
          {showBack && (
            <button
              onClick={onBack}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-brand-gray active:scale-90 transition-all"
              aria-label="Go back"
            >
              <ChevronLeft size={22} className="text-brand-text" />
            </button>
          )}
        </div>

        {/* Center — brand dropdown */}
        <div className="relative flex-1 flex justify-center">
          <button
            onClick={() => setDropdownOpen((o) => !o)}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-all",
              "text-brand-text font-semibold text-base",
              dropdownOpen
                ? "border-brand-orange bg-brand-orange-soft"
                : "border-brand-border bg-white hover:border-brand-orange-mid"
            )}
          >
            <span>{selected.name}</span>
            <motion.div
              animate={{ rotate: dropdownOpen ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown size={16} className="text-brand-muted" />
            </motion.div>
          </button>

          {/* Dropdown */}
          <AnimatePresence>
            {dropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="absolute top-full mt-2 left-1/2 -translate-x-1/2 w-56 bg-white rounded-2xl shadow-card-hover border border-brand-border overflow-hidden z-50"
              >
                {BRAND_OPTIONS.map((brand) => (
                  <button
                    key={brand.id}
                    onClick={() => {
                      setSelected(brand);
                      setDropdownOpen(false);
                    }}
                    className={cn(
                      "w-full flex items-center gap-3 px-4 py-3 hover:bg-brand-gray transition-colors text-left",
                      selected.id === brand.id && "bg-brand-orange-soft"
                    )}
                  >
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ background: brand.color }}
                    />
                    <span
                      className={cn(
                        "text-sm font-medium",
                        selected.id === brand.id ? "text-brand-orange font-semibold" : "text-brand-text"
                      )}
                    >
                      {brand.name}
                    </span>
                    {selected.id === brand.id && (
                      <span className="ml-auto text-brand-orange text-lg">✓</span>
                    )}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right — icons */}
        <div className="w-10 flex items-center justify-end gap-1">
          {showSearch && (
            <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-brand-gray active:scale-90 transition-all">
              <Search size={20} className="text-brand-text" />
            </button>
          )}
          {showCart ? (
            <button className="relative w-8 h-8 flex items-center justify-center rounded-full hover:bg-brand-gray active:scale-90 transition-all">
              <ShoppingCart size={20} className="text-brand-text" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-brand-orange text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  {cartCount > 9 ? "9+" : cartCount}
                </span>
              )}
            </button>
          ) : (
            <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-brand-gray active:scale-90 transition-all">
              <User size={20} className="text-brand-text" />
            </button>
          )}
        </div>
      </div>

      {/* Close dropdown on backdrop */}
      {dropdownOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setDropdownOpen(false)}
        />
      )}
    </header>
  );
}
