"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FEATURED_PRODUCTS } from "@/lib/data";
import ProductCard from "./ProductCard";
import CategoryTabs from "./CategoryTabs";

export default function FeaturedSection() {
  const [categoryFilter, setCategoryFilter] = useState("all");

  const filtered = categoryFilter === "all"
    ? FEATURED_PRODUCTS
    : FEATURED_PRODUCTS.filter((p) => p.category === categoryFilter);

  return (
    <section className="px-4 pb-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-brand-purple font-black text-base uppercase tracking-wide">
          Thực Đơn
        </h2>
        <button className="text-brand-orange text-xs font-semibold hover:underline">
          Xem tất cả →
        </button>
      </div>

      {/* Category filter */}
      <div className="-mx-4 mb-4">
        <CategoryTabs onChange={setCategoryFilter} />
      </div>

      {/* Product grid */}
      <motion.div
        layout
        className="grid grid-cols-2 gap-3"
      >
        {filtered.map((product, i) => (
          <motion.div
            key={product.id}
            layout
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ delay: i * 0.05 }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </motion.div>

      {filtered.length === 0 && (
        <div className="py-12 text-center text-brand-muted">
          <span className="text-4xl">☕</span>
          <p className="mt-2 text-sm">Không có sản phẩm trong danh mục này</p>
        </div>
      )}
    </section>
  );
}
