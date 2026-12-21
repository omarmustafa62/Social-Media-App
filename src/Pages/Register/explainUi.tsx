import type { ReactNode } from "react";

export function Code({ children }: { children: string }) {
  return (
    <pre
      dir="ltr"
      className="mt-3 overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 p-4 text-left font-mono text-[13px] leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-200"
    >
      <code>{children}</code>
    </pre>
  );
}

export function K({ children }: { children: string }) {
  return (
    <code
      dir="ltr"
      className="mx-1 inline-block rounded-md border border-slate-200 bg-slate-100 px-1.5 py-0.5 font-mono text-[0.85em] text-cyan-700 dark:border-slate-700 dark:bg-slate-800 dark:text-cyan-300"
    >
      {children}
    </code>
  );
}

export function Step({ n, title }: { n: string; title: string }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 text-sm font-bold text-white shadow-lg shadow-cyan-500/20">
        {n}
      </span>
      <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">{title}</h2>
    </div>
  );
}

export function Card({ children }: { children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-slate-200/70 bg-white/90 p-5 shadow-lg shadow-slate-200/40 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-slate-950/60 sm:p-6">
      {children}
    </section>
  );
}

export function ExplainPage({ children }: { children: ReactNode }) {
  return (
    <div
      dir="rtl"
      className="min-h-[calc(100vh-4rem)] w-full bg-gradient-to-br from-cyan-50 via-white to-blue-50 px-4 py-10 text-right dark:from-slate-950 dark:via-slate-950 dark:to-slate-900"
    >
      <div className="mx-auto w-full max-w-3xl space-y-6">{children}</div>
    </div>
  );
}
