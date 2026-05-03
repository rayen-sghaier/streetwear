import { ShopClient } from "@/components/ShopClient";
import { fetchProducts } from "@/lib/api";

type ShopPageProps = {
  searchParams: {
    category?: string;
    new?: string;
  };
};

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const products = await fetchProducts();

  return (
    <section className="min-h-screen bg-ink px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <p className="text-xs font-black uppercase text-ember">Shop</p>
          <h1 className="mt-2 font-display text-6xl uppercase leading-none text-bone sm:text-8xl">
            Collection
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-bone/62">
            Browse hoodies, tees, pants, jackets, and accessories. Pick your
            size, hit WhatsApp, and lock the order fast.
          </p>
        </div>
        <ShopClient
          key={`${searchParams.category ?? "all"}-${searchParams.new ?? "false"}`}
          products={products}
          initialCategory={searchParams.category}
          initialNewOnly={searchParams.new === "true"}
        />
      </div>
    </section>
  );
}
