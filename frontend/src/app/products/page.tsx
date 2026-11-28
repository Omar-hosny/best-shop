import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { ProductsBoard } from "@/components/products/products-board";
import { ProductsBoardSkeleton } from "@/components/products/products-board-skeleton";
import { parseStorefrontProductFilters } from "@/lib/product-rules";

export const metadata: Metadata = {
  title: "All products",
  description:
    "Search, filter, sort, and page through the live Best Shop catalog.",
};

interface ProductsPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default function ProductsPage({ searchParams }: ProductsPageProps) {
  return (
    <main id="main" className="border-b-2 border-sign bg-background">
      <div className="border-b-2 border-sign bg-card">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-2 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 font-mono text-eyebrow font-medium uppercase tracking-label text-muted-foreground transition-colors hover:text-brand"
          >
            Storefront
          </Link>
          <span aria-hidden="true" className="hidden h-4 w-px bg-border sm:block" />
          <p className="font-mono text-eyebrow font-medium uppercase tracking-label text-muted-foreground">
            Full catalog
          </p>
          <p className="ml-auto inline-flex items-center gap-2 font-mono text-eyebrow font-bold uppercase tracking-label text-brand">
            <span
              aria-hidden="true"
              className="size-2.5 rounded-full border border-sign bg-bulb"
            />
            Live read
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="border-b-2 border-sign pb-6">
          <p className="font-mono text-eyebrow font-medium uppercase tracking-label text-brand">
            Every tag, one board
          </p>
          <h1 className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] uppercase leading-[1.05] tracking-display">
            The full catalog
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
            Search by name or description, narrow by department, price, and
            stock, then sort the live result. Every figure comes from the API;
            nothing here is sampled or invented.
          </p>
        </div>

        {/* searchParams is request-time data: read it inside Suspense so the
            static shell can still be prerendered. */}
        <div className="mt-8">
          <Suspense fallback={<ProductsBoardSkeleton />}>
            <ProductsResults searchParams={searchParams} />
          </Suspense>
        </div>
      </div>
    </main>
  );
}

async function ProductsResults({ searchParams }: ProductsPageProps) {
  const parsed = parseStorefrontProductFilters(await searchParams);
  return <ProductsBoard parsed={parsed} />;
}
