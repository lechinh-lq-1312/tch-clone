"use client";

import { User, Gift, MapPin, Bell, ChevronRight, LogIn } from "lucide-react";
import Header from "@/components/layout/Header";
import BottomNav from "@/components/layout/BottomNav";

const MENU_ITEMS = [
  { icon: Gift,   label: "Ưu đãi của tôi",     badge: "3" },
  { icon: MapPin, label: "Địa chỉ đã lưu",      badge: null },
  { icon: Bell,   label: "Thông báo",            badge: "5" },
];

export default function AccountPage() {
  return (
    <>
      <Header title="Tài khoản" showBack={false} />
      <main className="flex-1 overflow-y-auto bg-brand-gray">
        {/* Login prompt */}
        <div className="bg-white px-6 py-8 mb-3">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-brand-orange-soft rounded-full flex items-center justify-center">
              <User size={28} className="text-brand-orange" />
            </div>
            <div>
              <h2 className="text-brand-purple font-bold text-base mb-1">Xin chào! 👋</h2>
              <p className="text-brand-muted text-xs mb-3">Đăng nhập để tích điểm & ưu đãi</p>
              <button className="flex items-center gap-2 bg-brand-orange text-white text-xs font-bold px-4 py-2 rounded-full">
                <LogIn size={14} />
                Đăng nhập
              </button>
            </div>
          </div>
        </div>

        {/* Points card */}
        <div className="mx-4 mb-3 bg-gradient-to-r from-brand-orange to-brand-orange-mid rounded-2xl p-4 text-white">
          <p className="text-white/80 text-xs mb-1">Điểm Thà của bạn</p>
          <p className="text-3xl font-black">0</p>
          <p className="text-white/70 text-xs mt-1">Đăng nhập để xem điểm tích lũy</p>
        </div>

        {/* Menu items */}
        <div className="bg-white mx-4 rounded-2xl overflow-hidden mb-4">
          {MENU_ITEMS.map(({ icon: Icon, label, badge }, i) => (
            <button
              key={label}
              className={`w-full flex items-center gap-3 px-4 py-4 hover:bg-brand-gray transition-colors ${i > 0 ? "border-t border-brand-gray" : ""}`}
            >
              <div className="w-9 h-9 bg-brand-orange-soft rounded-xl flex items-center justify-center">
                <Icon size={18} className="text-brand-orange" />
              </div>
              <span className="flex-1 text-brand-text text-sm font-medium text-left">{label}</span>
              {badge && (
                <span className="w-5 h-5 bg-brand-orange text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  {badge}
                </span>
              )}
              <ChevronRight size={16} className="text-brand-muted" />
            </button>
          ))}
        </div>

        {/* Version */}
        <p className="text-center text-brand-muted text-xs pb-6">v1.0.0 · The Coffee House</p>
      </main>
      <BottomNav />
    </>
  );
}
