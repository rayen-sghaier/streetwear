"use client";

import { motion } from "framer-motion";
import { Eye, PackageCheck } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { resolveImageUrl } from "@/lib/api";
import { Product } from "@/types/product";
import { OrderModal } from "./OrderModal";

type ProductCardProps = {
  product: Product;
  priority?: boolean;
};

export function ProductCard({ product }: ProductCardProps) {
  const productHref = `/product/${product.slug}`;
  const image = resolveImageUrl(product.images[0]);
  const [orderOpen, setOrderOpen] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="group hard-border bg-asphalt transition hover:-translate-y-1 hover:border-acid/70 hover:shadow-hard"
    >
      <Link href={productHref} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-concrete">
          <img
            src={image}
            alt={product.name}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute left-3 top-3 flex flex-wrap gap-2">
            {product.isNewDrop && (
              <span className="bg-acid px-3 py-1 text-[11px] font-black uppercase text-ink">
                New Drop
              </span>
            )}
            <span className="bg-ink/82 px-3 py-1 text-[11px] font-black uppercase text-bone backdrop-blur">
              {product.stockStatus}
            </span>
          </div>
        </div>
      </Link>

      <div className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase text-ember">
              {product.category}
            </p>
            <h3 className="mt-1 text-xl font-black uppercase leading-tight text-bone">
              {product.name}
            </h3>
          </div>
          <p className="text-xl font-black text-acid">${product.price}</p>
        </div>

        <div className="mt-4 flex min-h-8 flex-wrap gap-2">
          {product.sizes.map((size) => (
            <span
              key={size}
              className="border border-bone/15 px-2 py-1 text-[11px] font-black uppercase text-bone/72"
            >
              {size}
            </span>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <Link
            href={productHref}
            className="inline-flex h-11 items-center justify-center gap-2 border border-bone/15 text-xs font-black uppercase text-bone transition hover:border-acid hover:text-acid"
          >
            <Eye size={16} />
            View Details
          </Link>
          <button
            type="button"
            onClick={() => setOrderOpen(true)}
            className="inline-flex h-11 items-center justify-center gap-2 bg-volt text-xs font-black uppercase text-ink transition hover:bg-acid"
          >
            <PackageCheck size={16} />
            Order Now
          </button>
        </div>
      </div>
      <OrderModal
        product={product}
        open={orderOpen}
        onClose={() => setOrderOpen(false)}
      />
    </motion.article>
  );
}
