import { RotateCcw, Trash2 } from 'lucide-react';
import ReviewCard from './ReviewCard';
import SkeletonCard from './SkeletonCard';

export default function ReviewGrid({
  reviews,
  isGenerating,
  onCopyReview,
  onRegenerate,
  onClear,
}) {
  const hasReviews = reviews.length > 0;

  return (
    <section
      id="results"
      className="min-h-64 scroll-mt-6 rounded-lg border border-white/10 bg-craft-panel p-5 shadow-xl shadow-black/20 sm:p-6 lg:p-8"
    >
      <div className="mb-5 flex flex-col gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-craft-orange">
            Results
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-white">
            {isGenerating
              ? 'Crafting your review…'
              : hasReviews
                ? 'Review generated'
                : 'Generated review'}
          </h2>
        </div>

        {hasReviews && (
          <div className="flex flex-wrap gap-2">
            <ActionButton onClick={onRegenerate} icon={RotateCcw} label="Regenerate" />
            <ActionButton onClick={onClear} icon={Trash2} label="Clear" variant="muted" />
          </div>
        )}
      </div>

      {isGenerating && (
        <div className="mx-auto max-w-3xl">
          <SkeletonCard />
        </div>
      )}

      {!isGenerating && hasReviews && (
        <div className="mx-auto grid max-w-3xl gap-4">
          {reviews.map((review, index) => (
            <ReviewCard
              key={review.id}
              review={review}
              index={index}
              onCopyReview={onCopyReview}
            />
          ))}
        </div>
      )}

      {!isGenerating && !hasReviews && (
        <div className="flex min-h-48 items-center justify-center rounded-lg border border-dashed border-craft-line bg-[#111111]/70 p-8 text-center">
          <p className="max-w-md text-sm leading-7 text-craft-muted">
            Your generated review cards will appear here after you choose the details and press
            generate.
          </p>
        </div>
      )}
    </section>
  );
}

function ActionButton({ icon: Icon, label, onClick, variant = 'default' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex min-h-10 items-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold transition hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-orange-300 focus:ring-offset-2 focus:ring-offset-craft-panel ${
        variant === 'muted'
          ? 'border-craft-line bg-[#111111] text-gray-300 hover:border-red-400/70 hover:text-red-100'
          : 'border-orange-400/35 bg-orange-500/10 text-orange-100 hover:border-craft-orange hover:text-white'
      }`}
    >
      <Icon size={16} aria-hidden="true" />
      {label}
    </button>
  );
}
