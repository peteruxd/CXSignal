export function NpsAgent() {
  return (
    <div className="space-y-4">
      <header>
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
          NPS & customer feedback analyser
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Bring NPS verbatims, survey data, and support tickets into a single
          view to understand where customers feel the most friction.
        </p>
      </header>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="md:col-span-2 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/40">
          <p className="text-xs font-medium text-slate-700 mb-2 dark:text-slate-300">
            Paste or import feedback
          </p>
          <textarea
            className="w-full h-40 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-50 dark:placeholder:text-slate-500"
            placeholder="Paste NPS comments, survey answers, or ticket summaries here..."
          />
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/20">
          <p className="text-xs font-medium text-slate-700 mb-2 dark:text-slate-300">
            Themes & impact (placeholder)
          </p>
          <p className="text-xs text-slate-500">
            This card will summarise themes (e.g. onboarding, collaboration,
            reliability) and estimate their impact on NPS, churn, and
            sentiment—helping PMs make clearer tradeoffs.
          </p>
        </div>
      </div>
    </div>
  );
}

