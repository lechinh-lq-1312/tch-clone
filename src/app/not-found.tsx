import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white px-6 text-center">
      <span className="text-6xl mb-4">☕</span>
      <h2 className="text-brand-purple font-bold text-xl mb-2">Trang không tìm thấy</h2>
      <p className="text-brand-muted text-sm mb-6">Trang bạn tìm kiếm không tồn tại.</p>
      <Link
        href="/"
        className="bg-brand-orange text-white font-bold px-8 py-3 rounded-full text-sm"
      >
        Về trang chủ
      </Link>
    </div>
  );
}
