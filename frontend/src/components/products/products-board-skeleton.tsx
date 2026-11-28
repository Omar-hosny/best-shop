export function ProductsBoardSkeleton() {
  return (
    <div role="status" aria-busy="true" className="space-y-5">
      <span className="sr-only">Loading the live product board…</span>

      <div className="rounded-4xl bg-card p-5 sm:p-6">
        <div className="h-7 w-40 animate-pulse bg-surface" />
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {[0, 1, 2, 3, 4, 5].map((index) => (
            <div key={index} className="space-y-2">
              <div className="h-3 w-20 animate-pulse bg-surface" />
              <div className="h-12 w-full animate-pulse bg-surface" />
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="h-4 w-56 animate-pulse bg-surface" />
        <div className="h-4 w-32 animate-pulse bg-surface" />
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((index) => (
          <div key={index} className="rounded-4xl bg-card p-4">
            <div className="aspect-4/3 w-full animate-pulse bg-surface" />
            <div className="mt-4 h-3 w-20 animate-pulse bg-surface" />
            <div className="mt-2 h-4 w-4/5 animate-pulse bg-surface" />
            <div className="mt-5 h-6 w-28 animate-pulse bg-surface" />
            <div className="mt-4 h-3 w-24 animate-pulse bg-surface" />
          </div>
        ))}
      </div>

      <div className="flex justify-center gap-3">
        <div className="h-11 w-28 animate-pulse bg-surface" />
        <div className="h-11 w-40 animate-pulse bg-surface" />
        <div className="h-11 w-28 animate-pulse bg-surface" />
      </div>
    </div>
  );
}
