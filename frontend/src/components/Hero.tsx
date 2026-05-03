"use client";

import { motion } from "framer-motion";
import { ArrowRight, Flame, Sparkles } from "lucide-react";
import Link from "next/link";

const heroImage =
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1800&q=88";

export function Hero() {
  return (
    <section className="noise relative min-h-[calc(100vh-5rem)] overflow-hidden border-b border-bone/10 bg-ink">
      <img
        src={heroImage}
        alt="DROPZONE streetwear editorial"
        className="absolute inset-0 h-full w-full object-cover opacity-58"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#050505_0%,rgba(5,5,5,0.82)_34%,rgba(5,5,5,0.34)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-ink to-transparent" />

      <div className="relative mx-auto flex min-h-[calc(100vh-5rem)] max-w-7xl items-center px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-5xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 bg-ember px-4 py-2 text-xs font-black uppercase text-bone"
          >
            <Flame size={16} />
            Drop 05 Live Now
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.6 }}
            className="mt-6 font-display text-[clamp(4.2rem,13vw,11rem)] uppercase leading-[0.78] text-bone"
          >
            DROPZONE
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.55 }}
            className="mt-5 max-w-2xl text-2xl font-black uppercase leading-tight text-acid sm:text-4xl"
          >
            Wear the street. Own the drop.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.55 }}
            className="mt-5 max-w-xl text-base leading-7 text-bone/72"
          >
            Heavy silhouettes, sharp graphics, and city-built essentials made
            for the night shift, the front row, and every corner in between.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32, duration: 0.55 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <Link
              href="/shop"
              className="inline-flex h-14 items-center justify-center gap-3 bg-bone px-6 text-sm font-black uppercase text-ink transition hover:bg-acid"
            >
              Shop Collection
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/new-drops"
              className="inline-flex h-14 items-center justify-center gap-3 border border-acid px-6 text-sm font-black uppercase text-acid transition hover:bg-acid hover:text-ink"
            >
              New Drops
              <Sparkles size={18} />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
