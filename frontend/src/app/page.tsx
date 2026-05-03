import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { CategoryRail } from "@/components/CategoryRail";
import { Hero } from "@/components/Hero";
import { ProductGrid } from "@/components/ProductGrid";
import { SectionHeader } from "@/components/SectionHeader";
import { fetchProducts, resolveImageUrl } from "@/lib/api";

export default async function HomePage() {
  const products = await fetchProducts();
  const featured = products.filter((product) => product.isFeatured).slice(0, 4);
  const newArrivals = products.filter((product) => product.isNewDrop).slice(0, 4);

  return (
    <>
      <Hero />

      <section className="overflow-hidden border-b border-bone/10 bg-acid py-3 text-ink">
        <div className="flex animate-marquee whitespace-nowrap font-display text-4xl uppercase leading-none">
          {Array.from({ length: 8 }).map((_, index) => (
            <span key={index} className="mx-6">
              New drop online / Heavyweight fits / Order fast /
            </span>
          ))}
        </div>
      </section>

      <section className="bg-ink px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            kicker="Featured"
            title="Built Loud"
            copy="Signature DROPZONE pieces with hard silhouettes, premium textures, and enough attitude to carry the whole fit."
          />
          <div className="mt-10">
            <ProductGrid products={featured.length ? featured : products.slice(0, 4)} />
          </div>
        </div>
      </section>

      <section className="bg-bone px-4 py-20 text-ink sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-black uppercase text-ember">New arrivals</p>
              <h2 className="mt-2 font-display text-4xl uppercase leading-none sm:text-6xl">
                Fresh on the rack
              </h2>
            </div>
            <Link
              href="/new-drops"
              className="inline-flex h-12 items-center justify-center gap-2 bg-ink px-5 text-sm font-black uppercase text-bone transition hover:bg-ember"
            >
              New Drops
              <ArrowRight size={18} />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {(newArrivals.length ? newArrivals : products.slice(0, 4)).map(
              (product) => (
                <Link
                  key={product._id}
                  href={`/product/${product.slug}`}
                  className="group border border-ink/15 bg-ink text-bone transition hover:-translate-y-1 hover:shadow-redhard"
                >
                  <div className="aspect-[4/5] overflow-hidden bg-concrete">
                    <img
                      src={resolveImageUrl(product.images[0])}
                      alt={product.name}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-[11px] font-black uppercase text-acid">
                      {product.category}
                    </p>
                    <div className="mt-2 flex items-start justify-between gap-4">
                      <h3 className="text-lg font-black uppercase leading-tight">
                        {product.name}
                      </h3>
                      <span className="font-black text-ember">${product.price}</span>
                    </div>
                  </div>
                </Link>
              )
            )}
          </div>
        </div>
      </section>

      <section className="bg-ink px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            kicker="Categories"
            title="Pick Your Lane"
            copy="Hoodies, tees, pants, jackets, and accessories cut for a sharper everyday uniform."
          />
          <div className="mt-10">
            <CategoryRail />
          </div>
        </div>
      </section>

      <section className="bg-asphalt px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-center">
          <div className="overflow-hidden border border-bone/10">
            <img
              src="https://images.unsplash.com/photo-1506629905607-d9c297d6172e?auto=format&fit=crop&w=1200&q=85"
              alt="Streetwear brand editorial"
              className="h-full min-h-96 w-full object-cover"
            />
          </div>
          <div>
            <p className="text-xs font-black uppercase text-ember">Brand story</p>
            <h2 className="mt-3 font-display text-5xl uppercase leading-none text-bone sm:text-7xl">
              Cut from concrete
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-bone/68">
              DROPZONE started where streetwear actually lives: late trains,
              loud blocks, packed studios, and the first message when a drop
              goes live. Every piece is made to feel premium without losing its
              edge.
            </p>
            <Link
              href="/shop"
              className="mt-8 inline-flex h-14 items-center justify-center gap-3 bg-acid px-6 text-sm font-black uppercase text-ink transition hover:bg-volt"
            >
              Shop Collection
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
