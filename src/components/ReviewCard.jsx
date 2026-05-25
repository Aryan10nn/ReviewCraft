import { Check, ClipboardCopy } from 'lucide-react';
import { useState } from 'react';

export default function ReviewCard({ review, index, onCopyReview }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const success = await onCopyReview(review.review);

    if (success) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <article
      className="animate-fade-up rounded-lg border border-white/10 bg-[#111111] p-5 opacity-0 shadow-lg shadow-black/20"
      style={{ animationDelay: `${Math.min(index * 50, 900)}ms` }}
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <span className="rounded-full border border-orange-400/25 bg-orange-500/10 px-3 py-1 text-xs font-semibold text-orange-200">
          {review.tone}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex min-h-9 items-center gap-2 rounded-lg border px-3 py-2 text-xs font-bold transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#111111] ${
            copied
              ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-200 focus:ring-emerald-300'
              : 'border-craft-line bg-craft-panel text-gray-300 hover:border-craft-orange hover:text-white focus:ring-orange-300'
          }`}
        >
          {copied ? <Check size={15} aria-hidden="true" /> : <ClipboardCopy size={15} aria-hidden="true" />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>

      <p className="text-sm leading-[1.7] text-gray-200">{review.review}</p>

      <div className="mt-5 flex justify-end border-t border-white/10 pt-3">
        <span className="text-xs text-craft-muted">{review.charCount} chars</span>
      </div>
    </article>
  );
}
