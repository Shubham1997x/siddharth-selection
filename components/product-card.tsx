import Image from "next/image";
import Link from "next/link";
import { EnquiryDialog } from "@/components/enquiry-dialog";
import { WhatsAppIcon } from "@/components/icons";
import { siteConfig } from "@/lib/site";
import type { Product } from "@/lib/products";

const ACCENTS: Record<Product["subcategory"], string> = {
  "Co-ord Sets": "bg-coral text-coral-foreground",
  "T-Shirts": "bg-sky text-sky-foreground",
  Sweatshirts: "bg-meadow text-meadow-foreground",
  "Frocks & Dresses": "bg-bubblegum text-bubblegum-foreground",
  "Pinafore Sets": "bg-sunshine text-sunshine-foreground",
};

export function ProductCard({ product }: { product: Product }) {
  const whatsappText = `Hi! I'm interested in the ${product.name} (${product.color}, ${product.sizes}) from ${siteConfig.name}. Could you share more details?`;
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    whatsappText
  )}`;
  const accent = ACCENTS[product.subcategory] ?? "bg-coral text-coral-foreground";

  return (
    <article
      data-product-card
      className="group flex flex-col overflow-hidden rounded-3xl bg-card shadow-[0_1px_2px_rgba(43,35,32,0.06),0_8px_20px_-8px_rgba(43,35,32,0.18)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_1px_2px_rgba(43,35,32,0.08),0_16px_28px_-10px_rgba(43,35,32,0.24)]"
    >
      <Link href={`/products/${product.id}`} className="relative block">
        <div className="tag-scallop-top absolute inset-x-0 top-0 z-10 h-3 bg-card" />
        <div className="relative aspect-4/3 w-full overflow-hidden bg-muted">
          <Image
            src={product.image}
            alt={`${product.name} in ${product.color}`}
            fill
            sizes="(min-width: 768px) 31vw, 45vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {/* Swing tag badge — punched hole + rotation, like a real garment tag */}
        <div
          className={`absolute right-3 top-4 flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-bold shadow-md ${accent} rotate-3 transition-transform duration-300 group-hover:rotate-6`}
        >
          <span className="block size-1.5 rounded-full bg-white/70" aria-hidden />
          {product.subcategory}
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-1 px-4 pb-4 pt-3">
        <Link href={`/products/${product.id}`} className="hover:text-coral">
          <h3 className="font-display text-lg font-semibold leading-snug text-ink">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-muted-foreground">
          {product.color} · {product.sizes}
        </p>

        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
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
    </article>
  );
}
