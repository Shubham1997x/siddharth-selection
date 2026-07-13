import { Hero } from "@/components/hero";
import { Catalog } from "@/components/catalog";
import { products } from "@/lib/products";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <Hero />
      <Catalog products={products} />
    </main>
  );
}
