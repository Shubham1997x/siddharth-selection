"use client";

import { useMemo, useState } from "react";
import { SearchBar } from "@/components/search-bar";
import { CategoryFilter } from "@/components/category-filter";
import { ProductGrid } from "@/components/product-grid";
import type { Category, Product } from "@/lib/products";

type CategoryValue = Category | "all";

export function Catalog({ products }: { products: Product[] }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<CategoryValue>("all");
  const [subcategory, setSubcategory] = useState<string | "all">("all");

  function handleCategoryChange(value: CategoryValue) {
    setCategory(value);
    setSubcategory("all");
  }

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return products.filter((product) => {
      if (category !== "all" && product.category !== category) return false;
      if (subcategory !== "all" && product.subcategory !== subcategory)
        return false;
      if (
        query &&
        !`${product.name} ${product.color} ${product.subcategory}`
          .toLowerCase()
          .includes(query)
      )
        return false;
      return true;
    });
  }, [products, search, category, subcategory]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-col gap-5">
        <SearchBar value={search} onChange={setSearch} />
        <CategoryFilter
          activeCategory={category}
          activeSubcategory={subcategory}
          onCategoryChange={handleCategoryChange}
          onSubcategoryChange={setSubcategory}
        />
      </div>

      <p className="mt-6 text-sm font-semibold text-muted-foreground">
        {filtered.length} {filtered.length === 1 ? "outfit" : "outfits"} found
      </p>

      <div className="mt-4">
        <ProductGrid products={filtered} />
      </div>
    </section>
  );
}
