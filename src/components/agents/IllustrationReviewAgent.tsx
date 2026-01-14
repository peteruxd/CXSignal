export function IllustrationReviewAgent() {
  return (
    <div className="space-y-4">
      <header>
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
          Illustration review agent
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Keep product illustrations on-brief: aligned with tone, accessibility
          needs, and the story you want the product to tell.
        </p>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2 dark:border-slate-800 dark:bg-slate-900/40">
          <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
            Context & goals
          </p>
          <textarea
            className="w-full h-28 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-50 dark:placeholder:text-slate-500"
            placeholder="Describe where this illustration appears, who it’s for, and what it should communicate…"
          />
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2 dark:border-slate-800 dark:bg-slate-900/20">
          <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
            Review guidance (placeholder)
          </p>
          <p className="text-xs text-slate-500">
            This view would help designers and PMs critique illustrations
            against brand, inclusivity, and clarity guidelines, then log any
            friction or confusion it might create.
          </p>
        </div>
      </div>
    </div>
  );
}

