"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";

import {
  buildProductsHref,
  hasStorefrontFilters,
  PRODUCT_SORTS,
  PRODUCT_PAGE_SIZE,
  type ProductSort,
  type StorefrontProductFilters,
} from "@/lib/product-rules";
import type { Category } from "@/lib/types";

const fieldClass =
  "h-12 w-full rounded-2xl border border-border/60 bg-background px-4 font-mono text-sm outline-none transition-colors placeholder:text-subtle focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-ring";
const labelClass =
  "block font-mono text-eyebrow font-bold uppercase tracking-label text-muted-foreground";
const outlineLinkClass =
  "inline-flex min-h-11 items-center border-2 border-sign px-5 font-mono text-eyebrow font-bold uppercase tracking-label transition-colors hover:bg-sign hover:text-sign-foreground";

interface ProductFiltersProps {
  filters: StorefrontProductFilters;
  categories: Category[];
  invalidKeys?: string[];
}

function readValue(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function sameFilters(
  left: StorefrontProductFilters,
  right: StorefrontProductFilters,
): boolean {
  return (
    (left.q ?? "") === (right.q ?? "") &&
    (left.category ?? "") === (right.category ?? "") &&
    (left.minPrice ?? "") === (right.minPrice ?? "") &&
    (left.maxPrice ?? "") === (right.maxPrice ?? "") &&
    (left.inStock ?? "") === (right.inStock ?? "") &&
    left.sort === right.sort &&
    left.limit === right.limit
  );
}

export function ProductFilters({
  filters,
  categories,
  invalidKeys = [],
}: ProductFiltersProps) {
  const router = useRouter();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    // A GET form would still navigate with q=, category=, sort=newest, etc.
    // when nothing changed. Build the canonical URL ourselves and make an
    // unchanged submit a true no-op.
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const q = readValue(formData, "q");
    const category = readValue(formData, "category");
    const minPrice = readValue(formData, "minPrice");
    const maxPrice = readValue(formData, "maxPrice");
    const inStock = readValue(formData, "inStock");
    const rawSort = readValue(formData, "sort") as ProductSort;
    const sort = PRODUCT_SORTS.includes(rawSort) ? rawSort : "newest";
    const rawLimit = readValue(formData, "limit");
    const parsedLimit = Number(rawLimit);
    const limit =
      /^\d+$/.test(rawLimit) && parsedLimit >= 1 && parsedLimit <= 50
        ? parsedLimit
        : PRODUCT_PAGE_SIZE;

    const next: StorefrontProductFilters = {
      sort,
      page: 1,
      limit,
      ...(q ? { q } : {}),
      ...(category ? { category } : {}),
      ...(minPrice ? { minPrice } : {}),
      ...(maxPrice ? { maxPrice } : {}),
      ...(inStock === "true" || inStock === "false" ? { inStock } : {}),
    };

    // Page > 1 should still return to page 1 even with identical filters.
    // Invalid keys should also be cleaned from the URL by a fresh submit.
    if (
      filters.page === 1 &&
      invalidKeys.length === 0 &&
      sameFilters(next, filters)
    ) {
      return;
    }

    router.push(buildProductsHref(next, 1), { scroll: false });
  };

  return (
    <section
      aria-labelledby="product-filters-title"
      className="rounded-4xl bg-card p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-sign pb-4">
        <div>
          <p className="font-mono text-eyebrow font-medium uppercase tracking-label text-brand">
            Refine the board
          </p>
          <h2
            id="product-filters-title"
            className="mt-1 font-display text-xl uppercase leading-tight tracking-display"
          >
            Filter live goods
          </h2>
        </div>
        {hasStorefrontFilters(filters) ? (
          <Link href="/products" className={outlineLinkClass}>
            Clear all
          </Link>
        ) : null}
      </div>

      <form
        action="/products"
        method="get"
        onSubmit={handleSubmit}
        className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[minmax(0,1.6fr)_repeat(5,minmax(0,1fr))_auto]"
      >
        <div className="space-y-2">
          <label htmlFor="storefront-q" className={labelClass}>
            Search
          </label>
          <input
            id="storefront-q"
            name="q"
            type="search"
            defaultValue={filters.q ?? ""}
            placeholder="Name or description"
            minLength={2}
            maxLength={100}
            className={fieldClass}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="storefront-category" className={labelClass}>
            Department
          </label>
          <select
            id="storefront-category"
            name="category"
            defaultValue={filters.category ?? ""}
            className={fieldClass}
          >
            <option value="">All departments</option>
            {categories.map((category) => (
              <option key={category._id} value={category._id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="storefront-min-price" className={labelClass}>
            Min price
          </label>
          <input
            id="storefront-min-price"
            name="minPrice"
            type="number"
            inputMode="decimal"
            min={0}
            step="0.01"
            defaultValue={filters.minPrice ?? ""}
            placeholder="0.00"
            className={fieldClass}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="storefront-max-price" className={labelClass}>
            Max price
          </label>
          <input
            id="storefront-max-price"
            name="maxPrice"
            type="number"
            inputMode="decimal"
            min={0}
            step="0.01"
            defaultValue={filters.maxPrice ?? ""}
            placeholder="Any"
            className={fieldClass}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="storefront-stock" className={labelClass}>
            Stock
          </label>
          <select
            id="storefront-stock"
            name="inStock"
            defaultValue={filters.inStock ?? ""}
            className={fieldClass}
          >
            <option value="">Any stock</option>
            <option value="true">In stock</option>
            <option value="false">Sold out</option>
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="storefront-sort" className={labelClass}>
            Sort
          </label>
          <select
            id="storefront-sort"
            name="sort"
            defaultValue={filters.sort}
            className={fieldClass}
          >
            {PRODUCT_SORTS.map((option) => (
              <option key={option} value={option}>
                {option.replace(/_/g, " ")}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-end">
          <input type="hidden" name="limit" value={filters.limit} />
          <button type="submit" className="h-12 w-full bg-primary px-6 font-mono text-eyebrow font-bold uppercase tracking-label text-primary-foreground transition-colors hover:bg-primary/85 xl:w-auto">
            Apply filters
          </button>
        </div>
      </form>
    </section>
  );
}
