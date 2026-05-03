import Link from "next/link";
import { categories } from "@/types/product";

const categoryImages: Record<(typeof categories)[number], string> = {
  Hoodies:
    "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=82",
  "T-Shirts":
    "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=82",
  Pants:
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=82",
  Jackets:
    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=82",
  Accessories:
    "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=900&q=82"
};

export function CategoryRail() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {categories.map((category) => (
        <Link
          key={category}
          href={`/shop?category=${encodeURIComponent(category)}`}
          className="group relative aspect-[4/5] overflow-hidden bg-concrete"
        >
          <img
            src={categoryImages[category]}
            alt={category}
            className="h-full w-full object-cover opacity-75 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-4">
            <p className="font-display text-4xl uppercase leading-none text-bone">
              {category}
            </p>
            <span className="mt-3 inline-block bg-acid px-3 py-1 text-[11px] font-black uppercase text-ink">
              Shop
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
