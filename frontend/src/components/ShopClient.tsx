"use client";

import { SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { ProductGrid } from "@/components/ProductGrid";
import { categories, Product, ProductCategory, sizes } from "@/types/product";

type ShopClientProps = {
  products: Product[];
  initialCategory?: string;
  initialNewOnly?: boolean;
};

export function ShopClient({
  products,
  initialCategory,
  initialNewOnly = false
}: ShopClientProps) {
  const [category, setCategory] = useState<ProductCategory | "All">(
    categories.includes(initialCategory as ProductCategory)
      ? (initialCategory as ProductCategory)
      : "All"
  );
  const [size, setSize] = useState("");
  const [maxPrice, setMaxPrice] = useState(160);
  const [newOnly, setNewOnly] = useState(initialNewOnly);
  const [search, setSearch] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = category === "All" || product.category === category;
      const matchesSize = !size || product.sizes.includes(size);
      const matchesPrice = product.price <= maxPrice;
      const matchesNew = !newOnly || product.isNewDrop;
      const query = search.toLowerCase().trim();
      const matchesSearch =
        !query ||
        `${product.name} ${product.description} ${product.category}`
          .toLowerCase()
          .includes(query);

      return (
        matchesCategory &&
        matchesSize &&
        matchesPrice &&
        matchesNew &&
        matchesSearch
      );
    });
  }, [category, maxPrice, newOnly, products, search, size]);

  function resetFilters() {
    setCategory("All");
    setSize("");
    setMaxPrice(160);
    setNewOnly(false);
    setSearch("");
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[18rem_1fr]">
      <aside className="h-max border border-bone/10 bg-asphalt p-4 lg:sticky lg:top-28">
        <div className="flex items-center justify-between">
          <h2 className="inline-flex items-center gap-2 text-sm font-black uppercase text-bone">
            <SlidersHorizontal size={17} />
            Filters
          </h2>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 text-xs font-black uppercase text-bone/55 transition hover:text-ember"
          >
            <X size={14} />
            Reset
          </button>
        </div>

        <div className="mt-6 space-y-5">
          <label className="block">
            <span className="text-xs font-black uppercase text-bone/56">Search</span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Hoodie, cargo, cap"
              className="mt-2 h-12 w-full border border-bone/10 bg-ink px-3 text-sm text-bone outline-none transition placeholder:text-bone/30 focus:border-acid"
            />
          </label>

          <label className="block">
            <span className="text-xs font-black uppercase text-bone/56">Category</span>
            <select
              value={category}
              onChange={(event) =>
                setCategory(event.target.value as ProductCategory | "All")
              }
              className="mt-2 h-12 w-full border border-bone/10 bg-ink px-3 text-sm font-bold text-bone outline-none focus:border-acid"
            >
              <option value="All">All</option>
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-xs font-black uppercase text-bone/56">Size</span>
            <select
              value={size}
              onChange={(event) => setSize(event.target.value)}
              className="mt-2 h-12 w-full border border-bone/10 bg-ink px-3 text-sm font-bold text-bone outline-none focus:border-acid"
            >
              <option value="">Any size</option>
              {sizes.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="flex items-center justify-between text-xs font-black uppercase text-bone/56">
              Price
              <strong className="text-acid">${maxPrice}</strong>
            </span>
            <input
              type="range"
              min="30"
              max="180"
              step="5"
              value={maxPrice}
              onChange={(event) => setMaxPrice(Number(event.target.value))}
              className="mt-3 w-full accent-acid"
            />
          </label>

          <label className="flex cursor-pointer items-center justify-between border border-bone/10 bg-ink px-3 py-3">
            <span className="text-sm font-black uppercase text-bone">
              New arrivals
            </span>
            <input
              type="checkbox"
              checked={newOnly}
              onChange={(event) => setNewOnly(event.target.checked)}
              className="h-5 w-5 accent-acid"
            />
          </label>
        </div>
      </aside>

      <div>
        <div className="mb-5 flex items-center justify-between border-y border-bone/10 py-4">
          <p className="text-sm font-black uppercase text-bone/70">
            {filteredProducts.length} items
          </p>
          <p className="text-xs font-black uppercase text-acid">
            Fast order form
          </p>
        </div>
        <ProductGrid products={filteredProducts} />
      </div>
    </div>
  );
}
