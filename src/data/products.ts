// Single source of truth for store content. Everything here is PLACEHOLDER — edit freely.
import nysc from "@/assets/p-nysc.jpg";
import cap from "@/assets/p-cap.jpg";
import sakura from "@/assets/p-sakura.jpg";
import lastDance from "@/assets/p-lastdance.jpg";
import hoodieMidnight from "@/assets/p-hoodie-midnight.jpg";
import hoodieScript from "@/assets/p-hoodie-script.jpg";

export type Color = { name: string; hex: string };
export type Product = {
  id: string;
  name: string;
  price: number;
  images: string[];
  colors: Color[];
  sizes: string[];
  category: "tee" | "cap" | "hoodie" | "accessory";
  type: "single" | "drop";
  dropName?: string;
  inStock: boolean;
  comingSoon?: boolean;
  badge?: string;
};

const BLACK = { name: "Black", hex: "#0d0d0d" };
const WHITE = { name: "White", hex: "#f2f2f2" };
const RED = { name: "Crimson", hex: "#c30023" };
const GREY = { name: "Washed grey", hex: "#4a4a4a" };
const TEE_SIZES = ["S", "M", "L", "XL", "XXL"];
const HOODIE_SIZES = ["S", "M", "L", "XL", "XXL"];

export const singleCategories: { category: Product["category"]; label: string }[] = [
  { category: "hoodie", label: "Hoodies" },
  { category: "tee", label: "T-shirts" },
  { category: "cap", label: "Caps" },
];

export const products: Product[] = [
  { id: "ny-soul-club", name: "New York Soul Club Tee", price: 25, images: [nysc], colors: [BLACK, WHITE], sizes: TEE_SIZES, category: "tee", type: "single", inStock: true, badge: "New" },
  { id: "extraordinary-cap", name: "Extraordinary Cap", price: 15, images: [cap], colors: [BLACK, RED], sizes: ["One size"], category: "cap", type: "single", inStock: true },
  { id: "sakura-tee", name: "Sakura Tee", price: 27, images: [sakura], colors: [WHITE, BLACK], sizes: TEE_SIZES, category: "tee", type: "single", inStock: false },
  { id: "last-dance-tee", name: "The Last Dance Tee", price: 28, images: [lastDance], colors: [GREY, BLACK], sizes: TEE_SIZES, category: "tee", type: "single", inStock: true },
  { id: "after-midnight-hoodie", name: "After Midnight Hoodie", price: 45, images: [hoodieMidnight], colors: [BLACK, GREY], sizes: HOODIE_SIZES, category: "hoodie", type: "single", inStock: true, badge: "New" },
  { id: "vice-script-hoodie", name: "Vice Script Hoodie", price: 48, images: [hoodieScript], colors: [GREY, BLACK], sizes: HOODIE_SIZES, category: "hoodie", type: "single", inStock: true },
  // Drop pieces
  { id: "d-soul-night", name: "Soul Night Tee", price: 30, images: [nysc], colors: [BLACK], sizes: TEE_SIZES, category: "tee", type: "drop", dropName: "Night Shift", inStock: true, badge: "Drop" },
  { id: "d-crimson-cap", name: "Crimson Script Cap", price: 18, images: [cap], colors: [BLACK, RED], sizes: ["One size"], category: "cap", type: "drop", dropName: "Night Shift", inStock: true, badge: "Drop" },
  { id: "d-bloom", name: "Bloom Back Tee", price: 32, images: [sakura], colors: [WHITE], sizes: TEE_SIZES, category: "tee", type: "drop", dropName: "Night Shift", inStock: false, comingSoon: true, badge: "Soon" },
  { id: "d-23", name: "Twenty Three Tee", price: 32, images: [lastDance], colors: [GREY], sizes: TEE_SIZES, category: "tee", type: "drop", dropName: "Night Shift", inStock: true, badge: "Drop" },
];

export const drops = [
  { name: "Night Shift", tagline: "Made for the hours after midnight." },
];
export const activeDrop = drops[0];

export type Bundle = { id: string; name: string; productIds: string[]; price: number };
export const bundles: Bundle[] = [
  { id: "soul-fit", name: "The Soul Fit", productIds: ["ny-soul-club", "extraordinary-cap"], price: 34 },
  { id: "court-fit", name: "The Court Fit", productIds: ["last-dance-tee", "extraordinary-cap"], price: 37 },
  { id: "full-fit", name: "The Full Rotation", productIds: ["ny-soul-club", "last-dance-tee", "extraordinary-cap"], price: 58 },
];


export const getProduct = (id: string) => products.find((p) => p.id === id);
