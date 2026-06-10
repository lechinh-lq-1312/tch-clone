// ── Mock data cho TCH Clone ───────────────────────────────────────────────────

export interface Brand {
  id: string;
  name: string;
  tagline: string;
  logo: string;
  color: string;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  badge?: string;
  bgColor: string;
  textColor: string;
  ctaText: string;
  image: string;
}

export interface Promotion {
  id: string;
  title: string;
  description: string;
  bannerBg: string;
  startDate: string;
  endDate: string;
  code?: string;
  status: "active" | "upcoming" | "ended";
  timeLeft?: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  isBestSeller?: boolean;
  isNew?: boolean;
  rating?: number;
  badge?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count?: number;
}

// ── Brands ───────────────────────────────────────────────────────────────────
export const BRANDS: Brand[] = [
  {
    id: "tch",
    name: "The Coffee House",
    tagline: "Nụ cười là hương vị ngọt ngào nhất trong mỗi ngày mới.",
    logo: "/tch-logo.svg",
    color: "#CB5430",
  },
  {
    id: "universal-tea",
    name: "Universal Tea",
    tagline: "Trải nghiệm vị giác đa dạng và thú vị.",
    logo: "/ut-logo.svg",
    color: "#2D6A4F",
  },
  {
    id: "flychef",
    name: "Flychef",
    tagline: "Bữa ăn ngon — giao tận nơi.",
    logo: "/fc-logo.svg",
    color: "#E63946",
  },
];

// ── Banners (Hero Carousel) ───────────────────────────────────────────────────
export const BANNERS: Banner[] = [
  {
    id: "b1",
    title: "MUA 1 TẶNG 1",
    subtitle: "ÁP DỤNG CẢ TUẦN",
    badge: "LIMITED OFFER",
    bgColor: "#CB5430",
    textColor: "#FFFFFF",
    ctaText: "ORDER NOW",
    image: "/hero-matcha.png",
  },
  {
    id: "b2",
    title: "FREESHIP MỌI ĐƠN",
    subtitle: "ĐƠN TỪ 50K",
    bgColor: "#2C1F50",
    textColor: "#FFFFFF",
    ctaText: "ĐẶT NGAY",
    image: "/hero-coffee.png",
  },
  {
    id: "b3",
    title: "ĐẶC QUYỀN THÀ",
    subtitle: "ĐIỂM THƯỞNG X2",
    bgColor: "#1B4332",
    textColor: "#FFFFFF",
    ctaText: "KHÁM PHÁ",
    image: "/hero-tea.png",
  },
];

// ── Promotions (Bộ sưu tập) ───────────────────────────────────────────────────
export const PROMOTIONS: Promotion[] = [
  {
    id: "p1",
    title: "Giảm 40% Đơn Từ 10 Ly + Freeship",
    description: "Áp dụng từ 500K. Nhập mã BOMBA4",
    bannerBg: "#A8D5A2",
    startDate: "10/06 00:00",
    endDate: "11/06 23:59",
    code: "BOMBA4",
    status: "active",
    timeLeft: "1d 10h",
  },
  {
    id: "p2",
    title: "1 Ly 49K + Freeship",
    description: "Voucher tại mục Ưu đãi. Áp dụng ngay hôm nay",
    bannerBg: "#FFD93D",
    startDate: "10/06 00:00",
    endDate: "10/06 23:59",
    code: "FLASH49",
    status: "active",
    timeLeft: "9h 15m",
  },
  {
    id: "p3",
    title: "Mua 1 Tặng 1 Cả Tuần",
    description: "Áp dụng cho tất cả đồ uống. Đặc quyền Thà",
    bannerBg: "#CB5430",
    startDate: "09/06 00:00",
    endDate: "15/06 23:59",
    code: "TANG1W",
    status: "active",
    timeLeft: "5d 14h",
  },
];

// ── Flash Sale Products ───────────────────────────────────────────────────────
export const FLASH_SALE_PRODUCTS: Product[] = [
  {
    id: "fs1",
    name: "Trà Đào Cam Sả - Đá",
    price: 49000,
    originalPrice: 59000,
    image: "/product-tra-dao.png",
    category: "tea",
    isBestSeller: true,
  },
  {
    id: "fs2",
    name: "Matcha Latte Tây Bắc",
    price: 49000,
    originalPrice: 55000,
    image: "/product-matcha.png",
    category: "tea",
    isBestSeller: true,
  },
  {
    id: "fs3",
    name: "Bạc Xỉu Ca Cao",
    price: 49000,
    originalPrice: 49000,
    image: "/product-bacxiu.png",
    category: "coffee",
  },
  {
    id: "fs4",
    name: "Cà Phê Sữa Đá",
    price: 49000,
    originalPrice: 45000,
    image: "/product-caphe.png",
    category: "coffee",
    isBestSeller: true,
  },
  {
    id: "fs5",
    name: "Hồng Trà Sữa Trân Châu",
    price: 49000,
    originalPrice: 52000,
    image: "/product-hongtrasua.png",
    category: "tea",
  },
];

// ── Menu Categories ───────────────────────────────────────────────────────────
export const CATEGORIES: Category[] = [
  { id: "all",        name: "Tất Cả",        icon: "🍵" },
  { id: "coffee",     name: "Cà Phê",        icon: "☕" },
  { id: "tea",        name: "Trà & Trái Cây", icon: "🍑" },
  { id: "matcha",     name: "Matcha",         icon: "🍵" },
  { id: "smoothie",   name: "Sinh Tố",        icon: "🥤" },
  { id: "food",       name: "Bánh & Snack",   icon: "🥐" },
  { id: "signature",  name: "Đặc Quyền Thà",  icon: "⭐" },
];

// ── Featured Products (Menu) ──────────────────────────────────────────────────
export const FEATURED_PRODUCTS: Product[] = [
  {
    id: "m1",
    name: "Cà Phê Sữa Đá",
    price: 45000,
    image: "/product-caphe.png",
    category: "coffee",
    isBestSeller: true,
    rating: 4.8,
  },
  {
    id: "m2",
    name: "Matcha Latte Tây Bắc",
    price: 55000,
    image: "/product-matcha.png",
    category: "matcha",
    isNew: true,
    rating: 4.9,
  },
  {
    id: "m3",
    name: "Trà Đào Cam Sả - Đá",
    price: 59000,
    image: "/product-tra-dao.png",
    category: "tea",
    isBestSeller: true,
    rating: 4.7,
  },
  {
    id: "m4",
    name: "Bạc Xỉu Ca Cao",
    price: 49000,
    image: "/product-bacxiu.png",
    category: "coffee",
    rating: 4.6,
  },
  {
    id: "m5",
    name: "Hồng Trà Sữa Trân Châu",
    price: 52000,
    image: "/product-hongtrasua.png",
    category: "tea",
    rating: 4.5,
  },
  {
    id: "m6",
    name: "Đào Cánh Tiên",
    price: 65000,
    image: "/product-daocanhtan.png",
    category: "signature",
    isNew: true,
    badge: "ĐẶC QUYỀN",
    rating: 4.9,
  },
  {
    id: "m7",
    name: "Trà Sữa Socola",
    price: 55000,
    image: "/product-trasua.png",
    category: "tea",
    rating: 4.4,
  },
  {
    id: "m8",
    name: "Bánh Croissant Bơ",
    price: 35000,
    image: "/product-croissant.png",
    category: "food",
    rating: 4.3,
  },
];

// ── Utility ───────────────────────────────────────────────────────────────────
export const formatPrice = (price: number): string =>
  price.toLocaleString("vi-VN") + "đ";
