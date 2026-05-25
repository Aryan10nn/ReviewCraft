import { LoaderCircle, Sparkles } from 'lucide-react';
import { toneOptions } from '../utils/toneModifiers';

const lengthOptions = [
  { key: 'short', label: 'Short', detail: '1-2 sentences' },
  { key: 'medium', label: 'Medium', detail: '3-4 sentences' },
  { key: 'long', label: 'Long', detail: '5-6 sentences' },
];

export default function GeneratorForm({
  placeName,
  setPlaceName,
  tone,
  setTone,
  length,
  setLength,
  onGenerate,
  isGenerating,
}) {
  return (
    <div className="rounded-lg border border-white/10 bg-craft-panel p-5 shadow-xl shadow-black/20 sm:p-6 lg:p-8">
      <div className="mb-6">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-craft-orange">
          Generator
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-white">Create one review</h2>
      </div>

      <div className="grid gap-6">
        <label className="block">
          <span className="text-sm font-semibold text-white">Business / Place Name</span>
          <input
            value={placeName}
            onChange={(event) => setPlaceName(event.target.value)}
            placeholder="e.g. Fit24"
            className="mt-3 w-full rounded-lg border border-craft-line bg-[#111111] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-craft-orange focus:ring-2 focus:ring-orange-500/20"
          />
        </label>

        <div>
          <p className="text-sm font-semibold text-white">Review Tone</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {toneOptions.map((option) => {
              const active = tone === option.key;

              return (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => setTone(option.key)}
                  className={`rounded-full border px-4 py-2 text-sm font-semibold transition hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-orange-300 focus:ring-offset-2 focus:ring-offset-craft-panel ${
                    active
                      ? 'border-craft-orange bg-craft-orange text-white shadow-glow'
                      : 'border-craft-line bg-[#111111] text-gray-300 hover:border-orange-400/70 hover:text-white'
                  }`}
                  title={option.description}
                >
                  <span aria-hidden="true">{option.icon}</span>{' '}
                  {option.shortLabel ?? option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Review Length</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {lengthOptions.map((option) => {
              const active = length === option.key;

              return (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => setLength(option.key)}
                  className={`rounded-lg border p-4 text-left transition hover:scale-[1.01] focus:outline-none focus:ring-2 focus:ring-orange-300 focus:ring-offset-2 focus:ring-offset-craft-panel ${
                    active
                      ? 'border-craft-orange bg-orange-500/15 text-white'
                      : 'border-craft-line bg-[#111111] text-gray-300 hover:border-orange-400/70'
                  }`}
                >
                  <span className="block text-sm font-bold">{option.label}</span>
                  <span className="mt-1 block text-xs text-craft-muted">{option.detail}</span>
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={onGenerate}
          disabled={isGenerating}
          className="sticky bottom-3 z-20 inline-flex w-full items-center justify-center gap-3 rounded-lg bg-craft-orange px-5 py-4 text-sm font-bold text-white shadow-glow transition hover:scale-[1.01] hover:bg-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-300 focus:ring-offset-2 focus:ring-offset-craft-panel disabled:cursor-not-allowed disabled:opacity-60 sm:static"
        >
          {isGenerating ? (
            <>
              <LoaderCircle className="animate-spin" size={18} aria-hidden="true" />
              Crafting your review…
            </>
          ) : (
            <>
              <Sparkles size={18} aria-hidden="true" />
              Generate Review
            </>
          )}
        </button>
      </div>
    </div>
  );
}
