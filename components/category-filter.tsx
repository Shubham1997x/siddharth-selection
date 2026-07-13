"use client";

import { categories, subcategoriesByCategory, type Category } from "@/lib/products";

type CategoryValue = Category | "all";

export function CategoryFilter({
  activeCategory,
  activeSubcategory,
  onCategoryChange,
  onSubcategoryChange,
}: {
  activeCategory: CategoryValue;
  activeSubcategory: string | "all";
  onCategoryChange: (value: CategoryValue) => void;
  onSubcategoryChange: (value: string | "all") => void;
}) {
  const subcategories =
    activeCategory === "all" ? [] : subcategoriesByCategory[activeCategory];

  return (
    <div className="flex max-w-4xl flex-col items-start gap-3">
      <div className="flex flex-wrap gap-2">
        <FilterPill
          active={activeCategory === "all"}
          onClick={() => onCategoryChange("all")}
        >
          All Outfits
        </FilterPill>
        {categories.map((c) => (
          <FilterPill
            key={c.id}
            active={activeCategory === c.id}
            onClick={() => onCategoryChange(c.id)}
          >
            {c.label}
          </FilterPill>
        ))}
      </div>

      {subcategories.length > 0 && (
        <div className="flex flex-wrap gap-2">
          <SubPill
            active={activeSubcategory === "all"}
            onClick={() => onSubcategoryChange("all")}
          >
            All
          </SubPill>
          {subcategories.map((sub) => (
            <SubPill
              key={sub}
              active={activeSubcategory === sub}
              onClick={() => onSubcategoryChange(sub)}
            >
              {sub}
            </SubPill>
          ))}
        </div>
      )}
    </div>
  );
}

function FilterPill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border-2 px-4 py-1.5 text-sm font-bold transition-colors ${
        active
          ? "border-coral bg-coral text-coral-foreground"
          : "border-border bg-card text-ink/70 hover:border-coral/50 hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}

function SubPill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
        active
          ? "bg-ink text-paper"
          : "bg-muted text-ink/60 hover:bg-ink/10 hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}
