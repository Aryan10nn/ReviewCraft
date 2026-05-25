import { ClipboardCheck, KeyRound, Zap } from 'lucide-react';

const steps = [
  {
    title: 'Enter Place',
    copy: 'Add the business name and choose the style of the review.',
    icon: KeyRound,
  },
  {
    title: 'Generate',
    copy: 'The local engine mixes the saved issue set into a fresh draft instantly.',
    icon: Zap,
  },
  {
    title: 'Copy & Post',
    copy: 'Copy the generated review and paste it where you need it.',
    icon: ClipboardCheck,
  },
];

export default function HowItWorks() {
  return (
    <section className="border-y border-white/10 bg-[#111111] px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-2xl font-semibold text-white">How it works</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step.title} className="rounded-lg border border-white/10 bg-craft-panel p-5">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-orange-500/15 text-craft-orange">
                <step.icon size={22} aria-hidden="true" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-craft-muted">
                Step {index + 1}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-craft-muted">{step.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
