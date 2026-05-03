import { Product } from "@/types/product";
import { ProductCard } from "./ProductCard";

type ProductGridProps = {
  products: Product[];
};

export function ProductGrid({ products }: ProductGridProps) {
  if (!products.length) {
    return (
      <div className="hard-border bg-asphalt px-6 py-16 text-center">
        <p className="font-display text-4xl uppercase text-bone">No drops found</p>
        <p className="mt-3 text-sm text-bone/60">
          The rack is empty for that filter combo.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}
