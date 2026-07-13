"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";
import { MapPin, Shirt } from "lucide-react";
import { siteConfig } from "@/lib/site";

export function Hero() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "back.out(1.7)" } });
      tl.from("[data-hero-photo]", { scale: 1.08, opacity: 0, duration: 0.8, ease: "power2.out" })
        .from(
          "[data-hero-tag]",
          { y: -20, rotate: -8, opacity: 0, duration: 0.6 },
          "-=0.4"
        )
        .from(
          "[data-hero-title]",
          { y: 24, opacity: 0, duration: 0.7, ease: "power3.out" },
          "-=0.3"
        )
        .from(
          "[data-hero-sub]",
          { y: 16, opacity: 0, duration: 0.6, ease: "power3.out" },
          "-=0.4"
        )
        .from(
          "[data-hero-badge]",
          { y: 16, opacity: 0, duration: 0.5, stagger: 0.1, ease: "power3.out" },
          "-=0.3"
        );

      gsap.to("[data-hero-tag]", {
        rotate: 6,
        duration: 2.2,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: 1,
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative isolate flex min-h-[420px] items-center overflow-hidden text-coral-foreground sm:min-h-[480px]"
    >
      <div data-hero-photo className="absolute inset-0 -z-10">
        <Image
          src="/images/hero/hero-kids-blue.jpg"
          alt="Two happy kids in colorful outfits and beanies"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_25%]"
        />
        <div className="absolute inset-0 bg-linear-to-r from-coral/10 via-coral/60 to-coral/10" />
        <div className="absolute inset-0 bg-linear-to-t from-ink/80 via-transparent to-transparent" />
      </div>

      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-start px-4 py-14 text-left sm:px-6">
        <div
          data-hero-tag
          className="mb-4 flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-ink shadow-[0_3px_0_0_rgba(43,35,32,0.15)]"
        >
          <Shirt className="size-3.5 text-coral" aria-hidden />
          Kids Wear Catalog
        </div>

        <h1
          data-hero-title
          className="font-display text-4xl font-extrabold leading-tight drop-shadow-sm sm:text-5xl"
        >
          {siteConfig.name}
        </h1>

        <p
          data-hero-sub
          className="mt-3 max-w-lg text-base text-coral-foreground/95 drop-shadow-sm sm:text-lg"
        >
          {siteConfig.tagline}
        </p>

        <div
          data-hero-badge
          className="mt-5 flex items-center gap-1.5 rounded-full border-2 border-white/50 bg-black/10 px-3 py-1 text-sm font-semibold backdrop-blur-sm"
        >
          <MapPin className="size-4" aria-hidden />
          {siteConfig.city}
        </div>
      </div>
    </section>
  );
}
