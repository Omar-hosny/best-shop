import Link from "next/link";

import { ProductCard } from "@/components/home/product-card";
import { ProductFilters } from "./product-filters";
import { RetryButton } from "@/components/retry-button";
import {
  type ProductListResult,
  getCatalogCategories,
  getProducts,
} from "@/lib/product-data";
import {
  buildProductsHref,
  hasStorefrontFilters,
  type ParsedStorefrontFilters,
} from "@/lib/product-rules";
import type { Category } from "@/lib/types";

const outlineLinkClass =
  "inline-flex min-h-11 items-center border-2 border-sign px-5 font-mono text-eyebrow font-bold uppercase tracking-label transition-colors hover:bg-sign hover:text-sign-foreground";

interface ProductsBoardProps {
  parsed: ParsedStorefrontFilters;
}

export async function ProductsBoard({ parsed }: ProductsBoardProps) {
  let result: ProductListResult;
  let categories: Category[];
  try {
    [result, categories] = await Promise.all([
      getProducts(parsed.query),
      getCatalogCategories(),
    ]);
  } catch {
    return <ReadFailure />;
  }

  const { filters } = parsed;
  const pagination = result.pagination;
  const total = pagination?.total ?? result.products.length;
  const page = pagination?.page ?? 1;
  const limit = pagination?.limit ?? (result.products.length || 1);
  const totalPages = pagination?.totalPages ?? (total > 0 ? 1 : 0);
  const first = total === 0 ? 0 : (page - 1) * limit + 1;
  const last = Math.min(page * limit, total);

  return (
    <div className="space-y-5">
      {parsed.invalidKeys.length > 0 ? (
        <p
          role="status"
          className="rounded-2xl border-l-4 border-bulb bg-card px-4 py-3 text-sm leading-6 text-muted-foreground"
        >
          Ignored unsupported values for: {parsed.invalidKeys.join(", ")}.
          Showing the remaining filters only.
        </p>
      ) : null}

      <ProductFilters
        filters={filters}
        categories={categories}
        invalidKeys={parsed.invalidKeys}
      />

      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-sign pb-3 font-mono text-eyebrow font-medium uppercase tracking-label text-muted-foreground">
        <p aria-live="polite">
          {total === 0
            ? "No tags matched"
            : `Showing ${first} - ${last} of ${total} tags`}
        </p>
        <p>
          Page {page} of {Math.max(totalPages, 1)}
        </p>
      </div>

      {result.products.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {result.products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        <EmptyState hasFilters={hasStorefrontFilters(filters)} total={total} />
      )}

      {totalPages > 1 ? (
        <nav
          aria-label="Product pages"
          className="flex flex-wrap items-center gap-2"
        >
          {page > 1 ? (
            <Link
              href={buildProductsHref(filters, page - 1)}
              className={outlineLinkClass}
            >
              Previous
            </Link>
          ) : null}
          <p className="px-2 font-mono text-eyebrow font-bold uppercase tracking-label text-muted-foreground">
            Page {page} of {totalPages} · {total} products
          </p>
          {page < totalPages ? (
            <Link
              href={buildProductsHref(filters, page + 1)}
              className={outlineLinkClass}
            >
              Next
            </Link>
          ) : null}
        </nav>
      ) : null}
    </div>
  );
}

function EmptyState({
  hasFilters,
  total,
}: {
  hasFilters: boolean;
  total: number;
}) {
  const title = total > 0 ? "No products on this page" : "No tags on this hook";
  const copy =
    total > 0
      ? "That page is past the end of the current result set. Move back a page or clear the filters."
      : "Nothing in the live catalog matches these filters. No substitute goods have been shown in their place.";

  return (
    <div role="status" className="rounded-4xl bg-card p-6 sm:p-8">
      <h2 className="font-display text-xl uppercase leading-tight tracking-display">
        {title}
      </h2>
      <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
        {copy}
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/products" className={outlineLinkClass}>
          Clear filters
        </Link>
        {hasFilters ? <RetryButton /> : null}
      </div>
    </div>
  );
}

function ReadFailure() {
  return (
    <div className="rounded-4xl bg-card p-6 sm:p-8">
      <h2 className="font-display text-[clamp(1.5rem,3vw,2rem)] uppercase leading-tight tracking-display">
        This board could not be read
      </h2>
      <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">
        The live catalog or department list did not answer. No substitute
        products or prices have been shown in its place.
      </p>
      <div className="mt-7 flex flex-wrap gap-3">
        <RetryButton />
        <Link href="/" className={outlineLinkClass}>
          Back to storefront
        </Link>
      </div>
    </div>
  );
}
