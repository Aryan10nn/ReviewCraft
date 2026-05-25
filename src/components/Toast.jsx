import { CheckCircle2 } from 'lucide-react';

export default function Toast({ toast }) {
  if (!toast) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex max-w-[calc(100vw-2.5rem)] animate-fade-up items-center gap-3 rounded-lg border border-emerald-400/30 bg-[#111111] px-4 py-3 text-sm font-semibold text-emerald-100 shadow-2xl shadow-black/40">
      <CheckCircle2 size={18} className="shrink-0 text-emerald-300" aria-hidden="true" />
      <span>{toast.message}</span>
    </div>
  );
}
