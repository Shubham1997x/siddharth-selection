"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { PackageSearch } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import type { Product } from "@/lib/products";

export function ProductGrid({ products }: { products: Product[] }) {
  const gridRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !gridRef.current) return;

    const cards = gridRef.current.querySelectorAll("[data-product-card]");
    if (cards.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.05,
          ease: "power2.out",
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [products]);

  if (products.length === 0) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-3xl border-2 border-dashed border-border bg-card px-8 py-14 text-center">
        <PackageSearch className="size-10 text-coral" aria-hidden />
        <p className="font-display text-lg font-semibold text-ink">
          No outfits found
        </p>
        <p className="text-sm text-muted-foreground">
          Try a different search term or pick another category.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={gridRef}
      className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 md:gap-6"
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
