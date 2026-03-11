"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Product } from "@/lib/data";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
      whileHover={{ y: -8 }}
      className="card-soft overflow-hidden"
    >
      <div className="relative h-72 bg-[#fcf3ef]">
        <Image src={product.image} alt={product.name} fill className="object-cover transition duration-500 hover:scale-105" />
        {product.badge ? (
          <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#b78262] shadow-soft">
            {product.badge}
          </span>
        ) : null}
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#c28c73]">{product.category}</span>
          <span className="font-semibold text-rose">{product.price}</span>
        </div>
        <h3 className="mt-3 font-heading text-2xl text-text">{product.name}</h3>
        <p className="mt-3 text-sm leading-7 text-muted">{product.description}</p>
        <div className="mt-5 flex gap-3">
          <button className="button-primary">Add to Cart</button>
          <button className="button-secondary">View Product</button>
        </div>
      </div>
    </motion.article>
  );
}
