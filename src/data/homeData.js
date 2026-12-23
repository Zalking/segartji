import heroLemonBanner from "@/assets/images/hero-lemon-banner.png";
import instagramIcon from "@/assets/icons/instagram.webp";
import tiktokIcon from "@/assets/icons/tiktok.webp";
import youtubeIcon from "@/assets/icons/youtube.webp";
import jasmineGreenTeaImage from "@/assets/images/products/jasmine-green-tea.webp";
import lycheeTeaImage from "@/assets/images/products/lychee-tea.webp";
import peachTeaImage from "@/assets/images/products/peach-tea.webp";
import thaiTeaImage from "@/assets/images/products/thai-tea.webp";
import tehLemonImage from "@/assets/images/products/teh-lemon.webp";

const imageBase = "http://127.0.0.1:8000/images";

export const heroLemonBannerImage = heroLemonBanner;

const futureDate = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString();
};

export const promoSlides = [
  {
    id: 1,
    title: "Teh Lemon Segartji",
    headline: "TEH LEMON\nSEGARTJI",
    signature: "Signature",
    subtitle: "Diskon 30%",
    description: "Kesegaran teh pilihan dipadukan lemon asli berkualitas premium.",
    originalPrice: 28000,
    promoPrice: 19900,
    discount: "30%",
    endDate: futureDate(2),
    image: heroLemonBanner,
    route: "/menu/teh-lemon",
    backgroundClass: "from-[#052e16] via-[#14532d] to-[#166534]",
  },
  {
    id: 2,
    title: "Lychee Tea",
    headline: "LYCHEE TEA\nSEGARTJI",
    signature: "Fresh Pick",
    subtitle: "Diskon 20%",
    description: "Teh dingin lembut dengan aroma leci manis yang segar.",
    originalPrice: 25000,
    promoPrice: 20000,
    discount: "20%",
    endDate: futureDate(4),
    image: heroLemonBanner,
    route: "/menu/lychee-tea",
    backgroundClass: "from-[#064e3b] via-[#047857] to-[#22c55e]",
  },
  {
    id: 3,
    title: "Peach Tea",
    headline: "PEACH TEA\nSEGARTJI",
    signature: "Buy 1 Get 1",
    subtitle: "Promo Beli 1 Gratis 1",
    description: "Peach tea harum, ringan, dan cocok untuk teman santai sore.",
    originalPrice: null,
    promoPrice: 20900,
    discount: "B1G1",
    endDate: futureDate(3),
    image: heroLemonBanner,
    route: "/menu/peach-tea",
    backgroundClass: "from-[#14532d] via-[#166534] to-[#facc15]",
  },
];

export const socialPromos = [
  {
    id: "instagram",
    platform: "Instagram",
    actionText: "Follow",
    title: "INSTAGRAM",
    description: "Update promo terbaru, giveaway, dan menu baru setiap minggu.",
    voucher: 10000,
    icon: instagramIcon,
    url: "https://instagram.com/segartji",
    backgroundClass: "bg-[linear-gradient(135deg,#833AB4,#FD1D1D,#FCAF45)]",
    buttonTextColor: "#C13584",
    voucherTextColor: "#DB2777",
  },
  {
    id: "tiktok",
    platform: "TikTok",
    actionText: "Follow",
    title: "TIKTOK",
    description: "Lihat video minuman viral, behind the scene, dan challenge menarik.",
    voucher: 10000,
    icon: tiktokIcon,
    url: "https://tiktok.com/@segartji",
    backgroundClass: "bg-[linear-gradient(135deg,#111827,#020617)]",
    buttonTextColor: "#111827",
    voucherTextColor: "#0F766E",
  },
  {
    id: "youtube",
    platform: "YouTube",
    actionText: "Subscribe",
    title: "YOUTUBE",
    description: "Tonton proses pembuatan minuman premium, vlog, dan promo eksklusif.",
    voucher: 20000,
    icon: youtubeIcon,
    url: "https://youtube.com/@segartji",
    backgroundClass: "bg-[linear-gradient(135deg,#DC2626,#991B1B)]",
    buttonTextColor: "#DC2626",
    voucherTextColor: "#DC2626",
  },
];

export const voucherSteps = [
  { id: 1, title: "Follow Instagram", icon: "Instagram" },
  { id: 2, title: "Follow TikTok", icon: "Music2" },
  { id: 3, title: "Subscribe YouTube", icon: "Youtube" },
  { id: 4, title: "Upload Screenshot", icon: "Smartphone" },
  { id: 5, title: "Voucher Masuk Otomatis", icon: "BadgePercent" },
  { id: 6, title: "Gunakan Saat Checkout", icon: "ShoppingBag" },
];

export const bestSellerProducts = [
  {
    id: 1,
    slug: "teh-lemon",
    name: "Teh Lemon Segartji",
    price: 19900,
    rating: 4.9,
    reviews: 128,
    badge: "BEST SELLER",
    image: tehLemonImage,
    image_path: "teh-lemon.png",
    fallback: heroLemonBanner,
  },
  {
    id: 2,
    slug: "lychee-tea",
    name: "Lychee Tea",
    price: 20900,
    rating: 4.8,
    reviews: 96,
    badge: "NEW",
    image: lycheeTeaImage,
    image_path: "lychee-tea.png",
    fallback: heroLemonBanner,
  },
  {
    id: 3,
    slug: "peach-tea",
    name: "Peach Tea",
    price: 20900,
    rating: 4.8,
    reviews: 87,
    badge: "BEST SELLER",
    image: peachTeaImage,
    image_path: "peach-tea.png",
    fallback: heroLemonBanner,
  },
  {
    id: 4,
    slug: "jasmine-green-tea",
    name: "Jasmine Green Tea",
    price: 17900,
    rating: 4.9,
    reviews: 74,
    badge: "NEW",
    image: jasmineGreenTeaImage,
    image_path: "jasmine-green-tea.png",
    fallback: heroLemonBanner,
  },
  {
    id: 5,
    slug: "thai-tea",
    name: "Thai Tea",
    price: 22900,
    rating: 4.9,
    reviews: 112,
    badge: "PROMO",
    image: thaiTeaImage,
    image_path: "thai-tea.png",
    fallback: heroLemonBanner,
  },
];

export const getProductImageUrl = (product) =>
  product?.image || (product?.image_path ? `${imageBase}/${product.image_path}` : product?.fallback);
