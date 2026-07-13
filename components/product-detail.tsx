import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { EnquiryDialog } from "@/components/enquiry-dialog";
import { WhatsAppIcon } from "@/components/icons";
import { ProductGrid } from "@/components/product-grid";
import { siteConfig } from "@/lib/site";
import { products, type Product } from "@/lib/products";

const ACCENTS: Record<Product["subcategory"], string> = {
  "Co-ord Sets": "bg-coral text-coral-foreground",
  "T-Shirts": "bg-sky text-sky-foreground",
  Sweatshirts: "bg-meadow text-meadow-foreground",
  "Frocks & Dresses": "bg-bubblegum text-bubblegum-foreground",
  "Pinafore Sets": "bg-sunshine text-sunshine-foreground",
};

export function ProductDetail({ product }: { product: Product }) {
  const whatsappText = `Hi! I'm interested in the ${product.name} (${product.color}, ${product.sizes}) from ${siteConfig.name}. Could you share more details?`;
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    whatsappText
  )}`;
  const accent = ACCENTS[product.subcategory] ?? "bg-coral text-coral-foreground";

  const related = products
    .filter((p) => p.id !== product.id && p.subcategory === product.subcategory)
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-coral"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to catalog
      </Link>

      <div className="grid gap-8 md:grid-cols-2 md:gap-10">
        <div className="relative">
          <div className="tag-scallop-top absolute inset-x-0 top-0 z-10 h-3 bg-card" />
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-muted shadow-[0_1px_2px_rgba(30,42,50,0.06),0_8px_20px_-8px_rgba(30,42,50,0.18)]">
            <Image
              src={product.image}
              alt={`${product.name} in ${product.color}`}
              fill
              priority
              sizes="(min-width: 768px) 45vw, 90vw"
              className="object-contain"
            />
          </div>

          <div
            className={`absolute right-3 top-4 flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-bold shadow-md ${accent} rotate-3`}
          >
            <span className="block size-1.5 rounded-full bg-white/70" aria-hidden />
            {product.subcategory}
          </div>
        </div>

        <div className="flex flex-col">
          <p className="text-sm font-semibold uppercase tracking-wide text-coral">
            {product.category === "boys" ? "Boys" : "Girls"} · {product.subcategory}
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-2 text-base text-muted-foreground">
            {product.color} · Sizes {product.sizes}
          </p>

          <p className="mt-5 max-w-md text-base leading-relaxed text-ink/80">
            {product.description}
          </p>

          <div className="stitch-border mt-6 flex flex-col gap-3 rounded-2xl bg-card p-4">
            <p className="text-sm font-semibold text-ink">
              Interested in this outfit?
            </p>
            <div className="flex flex-col gap-2 sm:flex-row">
              <EnquiryDialog product={product} />
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-whatsapp px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-whatsapp/90"
              >
                <WhatsAppIcon className="size-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-14">
          <h2 className="font-display text-2xl font-bold text-ink">
            You might also like
          </h2>
          <div className="mt-5">
            <ProductGrid products={related} />
          </div>
        </div>
      )}
    </div>
  );
}
