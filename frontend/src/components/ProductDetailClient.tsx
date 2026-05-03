"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Check, PackageCheck, Ruler, Shirt } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { resolveImageUrl } from "@/lib/api";
import { Product } from "@/types/product";
import { OrderModal } from "./OrderModal";

type ProductDetailClientProps = {
  product: Product;
};

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const images = product.images.length ? product.images : [undefined];
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] ?? "");
  const [selectedColor, setSelectedColor] = useState(product.colors[0] ?? "");
  const [orderOpen, setOrderOpen] = useState(false);

  return (
    <section className="min-h-screen bg-ink px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-sm font-black uppercase text-bone/60 transition hover:text-acid"
        >
          <ArrowLeft size={17} />
          Back to shop
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
          <div className="grid gap-4 md:grid-cols-[6rem_1fr]">
            <div className="order-2 flex gap-3 overflow-x-auto md:order-1 md:flex-col">
              {images.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  className="h-24 w-20 shrink-0 overflow-hidden border border-bone/10 bg-concrete transition hover:border-acid md:h-28 md:w-full"
                >
                  <img
                    src={resolveImageUrl(image)}
                    alt={`${product.name} thumbnail ${index + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>

            <motion.div
              key={activeImage}
              initial={{ opacity: 0.6, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="order-1 aspect-[4/5] overflow-hidden border border-bone/10 bg-concrete md:order-2"
            >
              <img
                src={resolveImageUrl(images[activeImage])}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </motion.div>
          </div>

          <div className="lg:sticky lg:top-28">
            <div className="flex flex-wrap gap-2">
              <span className="bg-acid px-3 py-1 text-[11px] font-black uppercase text-ink">
                {product.category}
              </span>
              {product.isNewDrop && (
                <span className="bg-ember px-3 py-1 text-[11px] font-black uppercase text-bone">
                  New Drop
                </span>
              )}
              <span className="border border-bone/15 px-3 py-1 text-[11px] font-black uppercase text-bone/70">
                {product.stockStatus}
              </span>
            </div>

            <h1 className="mt-5 font-display text-5xl uppercase leading-none text-bone sm:text-7xl">
              {product.name}
            </h1>
            <p className="mt-4 text-4xl font-black text-acid">${product.price}</p>
            <p className="mt-6 max-w-2xl text-base leading-7 text-bone/68">
              {product.description}
            </p>

            <div className="mt-8 space-y-7">
              <div>
                <p className="inline-flex items-center gap-2 text-sm font-black uppercase text-bone">
                  <Ruler size={17} />
                  Size
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`h-11 min-w-12 border px-4 text-sm font-black uppercase transition ${
                        selectedSize === size
                          ? "border-acid bg-acid text-ink"
                          : "border-bone/15 text-bone hover:border-bone"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="inline-flex items-center gap-2 text-sm font-black uppercase text-bone">
                  <Shirt size={17} />
                  Color
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      className={`h-11 border px-4 text-sm font-black uppercase transition ${
                        selectedColor === color
                          ? "border-ember bg-ember text-bone"
                          : "border-bone/15 text-bone hover:border-bone"
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-[1fr_auto]">
              <button
                type="button"
                onClick={() => setOrderOpen(true)}
                className="inline-flex h-14 items-center justify-center gap-3 bg-volt px-6 text-sm font-black uppercase text-ink transition hover:bg-acid"
              >
                <PackageCheck size={19} />
                Place Order
              </button>
              <div className="inline-flex h-14 items-center justify-center gap-2 border border-bone/15 px-5 text-sm font-black uppercase text-bone/72">
                <Check size={17} />
                No account needed
              </div>
            </div>
          </div>
        </div>
      </div>
      <OrderModal
        product={product}
        open={orderOpen}
        onClose={() => setOrderOpen(false)}
        initialSize={selectedSize}
        initialColor={selectedColor}
      />
    </section>
  );
}
