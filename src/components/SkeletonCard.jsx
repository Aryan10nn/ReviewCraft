export default function SkeletonCard() {
  return (
    <div className="rounded-lg border border-white/10 bg-[#111111] p-5">
      <div className="mb-5 flex items-center justify-between">
        <div className="h-6 w-28 animate-soft-pulse rounded-full bg-white/10" />
        <div className="h-9 w-20 animate-soft-pulse rounded-lg bg-white/10" />
      </div>
      <div className="space-y-3">
        <div className="h-4 w-full animate-soft-pulse rounded bg-white/10" />
        <div className="h-4 w-11/12 animate-soft-pulse rounded bg-white/10" />
        <div className="h-4 w-9/12 animate-soft-pulse rounded bg-white/10" />
      </div>
      <div className="mt-6 flex justify-end">
        <div className="h-3 w-16 animate-soft-pulse rounded bg-white/10" />
      </div>
    </div>
  );
}
