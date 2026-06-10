import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Coffee House Delivery",
  description: "Nụ cười là hương vị ngọt ngào nhất trong mỗi ngày mới.",
  keywords: ["coffee", "the coffee house", "delivery", "cà phê", "trà sữa"],
  openGraph: {
    title: "The Coffee House Delivery",
    description: "Đặt đồ uống yêu thích — giao tận nơi.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#CB5430",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>
        <div className="min-h-screen bg-brand-gray flex justify-center">
          <div className="app-shell w-full">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
