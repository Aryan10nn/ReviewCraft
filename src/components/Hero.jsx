import { ArrowDown, Sparkles } from 'lucide-react';

export default function Hero({ onStart }) {
  return (
    <section className="relative flex min-h-[78vh] items-center border-b border-white/10 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-4xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-400/25 bg-orange-500/10 px-4 py-2 text-sm font-medium text-orange-200">
          <Sparkles size={16} aria-hidden="true" />
          Browser-only review drafting
        </div>
        <h1 className="text-4xl font-extrabold leading-tight tracking-normal text-white sm:text-5xl lg:text-6xl">
          ReviewCraft
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-xl font-semibold leading-relaxed text-orange-100 sm:text-2xl">
          Turn your real experience into one natural review — instantly.
        </p>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-craft-muted sm:text-lg">
          Enter the place name, choose the tone, and generate a natural review without
          accounts, API keys, or backend calls.
        </p>
        <button
          type="button"
          onClick={onStart}
          className="mt-8 inline-flex items-center gap-3 rounded-lg bg-craft-orange px-6 py-3 text-sm font-bold text-white shadow-glow transition hover:scale-[1.02] hover:bg-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-300 focus:ring-offset-2 focus:ring-offset-craft-black"
        >
          <ArrowDown size={18} aria-hidden="true" />
          Start Generating
        </button>
      </div>
    </section>
  );
}
