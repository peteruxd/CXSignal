export function JourneyAgent() {
  return (
    <div className="space-y-4">
      <header>
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
          Journey mapping agent
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Capture key user journeys, surface friction hotspots, and turn them
          into prioritised opportunities.
        </p>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/40">
          <p className="text-xs font-medium text-slate-700 mb-2 dark:text-slate-300">
            Quick capture
          </p>
          <p className="text-xs text-slate-500 mb-3">
            Drop in notes from research calls, tickets, or internal feedback.
          </p>
          <textarea
            className="w-full h-32 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-sky-500 focus:border-sky-500 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-50 dark:placeholder:text-slate-500"
            placeholder="E.g. New users don’t understand how to invite teammates until after first project is created…"
          />
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/20">
          <p className="text-xs font-medium text-slate-700 mb-2 dark:text-slate-300">
            Friction summary (placeholder)
          </p>
          <p className="text-xs text-slate-500">
            In a full build, this panel would use an agent to cluster friction
            points, estimate impact, and suggest journey-level opportunities to
            explore with your team.
          </p>
        </div>
      </div>
    </div>
  );
}

