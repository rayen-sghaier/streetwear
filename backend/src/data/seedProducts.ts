import { ProductCategory, StockStatus } from "../models/Product";

export type SeedProduct = {
  name: string;
  slug: string;
  price: number;
  description: string;
  category: ProductCategory;
  sizes: string[];
  colors: string[];
  stockStatus: StockStatus;
  isNewDrop: boolean;
  isFeatured: boolean;
  images: string[];
};

export const initialProducts: SeedProduct[] = [
  {
    name: "Rift Heavyweight Hoodie",
    slug: "rift-heavyweight-hoodie",
    price: 89,
    description:
      "A dense 460gsm fleece hoodie with a cropped street fit, oversized hood, and acid embroidery across the chest.",
    category: "Hoodies",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Washed Black", "Acid Yellow"],
    stockStatus: "In Stock",
    isNewDrop: true,
    isFeatured: true,
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1200&q=85"
    ]
  },
  {
    name: "Signal Box Tee",
    slug: "signal-box-tee",
    price: 38,
    description:
      "Boxy cotton jersey tee with cracked screen-print graphics and a heavy rib collar built for daily rotation.",
    category: "T-Shirts",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Off White", "Black", "Electric Red"],
    stockStatus: "In Stock",
    isNewDrop: true,
    isFeatured: false,
    images: [
      "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1200&q=85"
    ]
  },
  {
    name: "Concrete Cargo Pants",
    slug: "concrete-cargo-pants",
    price: 96,
    description:
      "Wide-leg cargo pants with stacked pockets, reinforced knees, and adjustable ankle pulls for a clean drop.",
    category: "Pants",
    sizes: ["28", "30", "32", "34", "36"],
    colors: ["Charcoal", "Graphite"],
    stockStatus: "Low Stock",
    isNewDrop: false,
    isFeatured: true,
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85"
    ]
  },
  {
    name: "Afterhours Bomber Jacket",
    slug: "afterhours-bomber-jacket",
    price: 142,
    description:
      "Matte nylon bomber with quilted lining, black metal hardware, and a cropped silhouette made for late exits.",
    category: "Jackets",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Smoke Grey"],
    stockStatus: "In Stock",
    isNewDrop: true,
    isFeatured: true,
    images: [
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85"
    ]
  },
  {
    name: "Static Logo Cap",
    slug: "static-logo-cap",
    price: 34,
    description:
      "Low-profile six-panel cap with distressed brim, tonal stitching, and a raised DROPZONE mark.",
    category: "Accessories",
    sizes: ["OS"],
    colors: ["Black", "Washed Grey"],
    stockStatus: "In Stock",
    isNewDrop: false,
    isFeatured: false,
    images: [
      "https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=1200&q=85"
    ]
  },
  {
    name: "Transit Sling Bag",
    slug: "transit-sling-bag",
    price: 58,
    description:
      "Water-resistant sling bag with modular compartments, metal clips, and a compact profile for city carry.",
    category: "Accessories",
    sizes: ["OS"],
    colors: ["Black", "Neon Green"],
    stockStatus: "In Stock",
    isNewDrop: true,
    isFeatured: false,
    images: [
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=1200&q=85"
    ]
  }
];
