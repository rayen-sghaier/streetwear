import { Sparkles } from "lucide-react";
import Link from "next/link";
import { ProductGrid } from "@/components/ProductGrid";
import { fetchProducts } from "@/lib/api";

export default async function NewDropsPage() {
  const products = await fetchProducts({ newArrivals: true });

  return (
    <section className="min-h-screen bg-ink px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-black uppercase text-acid">
              <Sparkles size={16} />
              New Drops
            </p>
            <h1 className="mt-2 font-display text-6xl uppercase leading-none text-bone sm:text-8xl">
              Fresh Heat
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-bone/62">
              The latest DROPZONE pieces, pulled out from the full collection
              so the newest releases are easy to grab first.
            </p>
          </div>
          <Link
            href="/shop"
            className="inline-flex h-12 items-center justify-center bg-bone px-5 text-sm font-black uppercase text-ink transition hover:bg-acid"
          >
            Shop All
          </Link>
        </div>

        <ProductGrid products={products} />
      </div>
    </section>
  );
}
