import Header from "@/components/layout/Header";
import BottomNav from "@/components/layout/BottomNav";
import HeroBanner from "@/components/home/HeroBanner";
import AddressBar from "@/components/home/AddressBar";
import PromotionSection from "@/components/home/PromotionSection";
import FlashSaleSection from "@/components/home/FlashSaleSection";
import FeaturedSection from "@/components/home/FeaturedSection";

export default function HomePage() {
  return (
    <>
      <Header showBack={false} />
      <main className="flex-1 overflow-y-auto bg-white">
        {/* Hero banner carousel */}
        <HeroBanner />

        {/* Address / delivery bar */}
        <div className="px-4 py-3 border-b border-brand-gray">
          <AddressBar />
        </div>

        {/* Promotions — Bộ sưu tập */}
        <PromotionSection />

        {/* Divider */}
        <div className="mx-4 h-px bg-brand-gray" />

        {/* Flash sale */}
        <FlashSaleSection />

        {/* Divider */}
        <div className="mx-4 h-px bg-brand-gray" />

        {/* Featured menu */}
        <div className="pt-4">
          <FeaturedSection />
        </div>
      </main>
      <BottomNav />
    </>
  );
}
