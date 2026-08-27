import { type ReactNode } from 'react';

export function SectionHeading({ index, title }: { index: string; title: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className="font-mono text-sm text-brand-400 font-semibold">{index}.</span>
      <h2 className="text-2xl sm:text-3xl font-bold text-ink-50 tracking-tight">{title}</h2>
      <div className="h-px flex-1 bg-gradient-to-r from-ink-700 to-transparent" />
    </div>
  );
}

export function SectionShell({ id, children }: { id: string; children: ReactNode }) {
  return (
    <section id={id} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">{children}</div>
    </section>
  );
}
