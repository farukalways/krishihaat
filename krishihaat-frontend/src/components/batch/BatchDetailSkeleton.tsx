/** Shown while GET /batches/:id is in flight. */
export function BatchDetailSkeleton() {
  return (
    <div className="skeleton" aria-busy="true" aria-label="Loading batch">
      <div className="mb-6 h-4 w-56 rounded bg-line" />
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-start">
        <div>
          <div className="aspect-[4/3] rounded-2xl border border-line bg-line/70" />
          <div className="mt-6 flex gap-2">
            <div className="h-6 w-28 rounded-full bg-line" />
            <div className="h-6 w-20 rounded-full bg-line" />
          </div>
          <div className="mt-4 h-9 w-3/4 rounded bg-line" />
          <div className="mt-4 space-y-2">
            <div className="h-4 w-full max-w-2xl rounded bg-line" />
            <div className="h-4 w-5/6 max-w-2xl rounded bg-line" />
          </div>
        </div>
        <div className="rounded-2xl border border-line bg-white p-6">
          <div className="h-4 w-24 rounded bg-line" />
          <div className="mt-3 h-10 w-40 rounded bg-line" />
          <div className="mt-6 h-24 rounded bg-line" />
          <div className="mt-6 h-12 rounded-lg bg-line" />
        </div>
      </div>
    </div>
  );
}
