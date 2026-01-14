export function UxReviewAgent() {
  return (
    <div className="space-y-4">
      <header>
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
          UX design review agent
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Turn UX reviews into structured friction logs with clear
          recommendations and a shared language for tradeoffs.
        </p>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2 dark:border-slate-800 dark:bg-slate-900/40">
          <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
            Describe the flow or attach notes
          </p>
          <textarea
            className="w-full h-32 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-fuchsia-500 focus:border-fuchsia-500 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-50 dark:placeholder:text-slate-500"
            placeholder="E.g. Checkout flow on mobile, issues with address form and promo code entry…"
          />
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2 dark:border-slate-800 dark:bg-slate-900/20">
          <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
            Heuristics & opportunities (placeholder)
          </p>
          <p className="text-xs text-slate-500">
            In a full version, this panel would map issues against UX
            heuristics, severity, user types, and expected impact—ready to drop
            into a prioritisation discussion.
          </p>
        </div>
      </div>
    </div>
  );
}

