"use client";

import { ShoppingBag } from "lucide-react";
import Header from "@/components/layout/Header";
import BottomNav from "@/components/layout/BottomNav";

export default function OrderPage() {
  return (
    <>
      <Header title="Đơn hàng" showBack={false} />
      <main className="flex-1 flex flex-col items-center justify-center bg-white py-20 px-6">
        <div className="w-20 h-20 bg-brand-orange-soft rounded-full flex items-center justify-center mb-4">
          <ShoppingBag size={36} className="text-brand-orange" />
        </div>
        <h2 className="text-brand-purple font-bold text-lg mb-2">Chưa có đơn hàng</h2>
        <p className="text-brand-muted text-sm text-center mb-6">
          Hãy đặt đồ uống yêu thích của bạn ngay!
        </p>
        <a
          href="/menu"
          className="bg-brand-orange text-white font-bold px-8 py-3 rounded-full text-sm hover:bg-brand-orange-mid transition-colors"
        >
          Xem thực đơn
        </a>
      </main>
      <BottomNav />
    </>
  );
}
