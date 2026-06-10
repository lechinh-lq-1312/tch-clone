"use client";

import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import BottomNav from "@/components/layout/BottomNav";
import CategoryTabs from "@/components/home/CategoryTabs";
import ProductCard from "@/components/home/ProductCard";
import { FEATURED_PRODUCTS } from "@/lib/data";

export default function MenuPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const filtered = FEATURED_PRODUCTS.filter((p) => {
    const matchCat = category === "all" || p.category === category;
    const matchQ   = p.name.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQ;
  });

  return (
    <>
      <Header title="Menu" showBack={false} showSearch={false} />
      <main className="flex-1 overflow-y-auto bg-white">
        {/* Search bar */}
        <div className="px-4 py-3">
          <div className="flex items-center gap-2 bg-brand-gray rounded-xl px-3 py-2.5">
            <Search size={16} className="text-brand-muted shrink-0" />
            <input
              type="text"
              placeholder="Tìm đồ uống yêu thích..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 bg-transparent text-sm text-brand-text placeholder:text-brand-muted outline-none"
            />
            {query && (
              <button onClick={() => setQuery("")} className="text-brand-muted text-lg leading-none">×</button>
            )}
          </div>
        </div>

        {/* Category tabs */}
        <div className="border-b border-brand-gray pb-1">
          <CategoryTabs onChange={setCategory} />
        </div>

        {/* Results */}
        <div className="px-4 pt-4 pb-6">
          <div className="flex items-center justify-between mb-4">
            <p className="text-brand-muted text-xs">
              {filtered.length} sản phẩm
            </p>
            <button className="flex items-center gap-1.5 text-brand-text text-xs font-medium border border-brand-border rounded-full px-3 py-1.5 hover:border-brand-orange transition-colors">
              <SlidersHorizontal size={12} />
              Lọc
            </button>
          </div>

          <motion.div layout className="grid grid-cols-2 gap-3">
            {filtered.map((product, i) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>

          {filtered.length === 0 && (
            <div className="py-16 text-center">
              <span className="text-5xl">🔍</span>
              <p className="mt-3 text-brand-muted text-sm">Không tìm thấy sản phẩm</p>
              <button
                onClick={() => { setQuery(""); setCategory("all"); }}
                className="mt-3 text-brand-orange text-sm font-semibold"
              >
                Xóa bộ lọc
              </button>
            </div>
          )}
        </div>
      </main>
      <BottomNav />
    </>
  );
}
