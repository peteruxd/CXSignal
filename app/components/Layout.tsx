"use client";

import type { ReactNode } from "react";
import { signOut } from "next-auth/react";
import { useTheme } from "../providers/ThemeProvider";
import type { AgentKey, Persona } from "../types";

const agentLabels: Record<AgentKey, string> = {
  journey: "Journey mapping agent",
  nps: "NPS & customer feedback analyser",
  uxReview: "UX design review agent",
  illustrationReview: "Illustration review agent",
};

interface LayoutProps {
  persona: Persona;
  selectedAgent: AgentKey;
  onAgentChange: (agent: AgentKey) => void;
  children: ReactNode;
  userName?: string;
}

export function Layout({
  persona,
  selectedAgent,
  onAgentChange,
  children,
  userName,
}: LayoutProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const handleSignOut = () => {
    signOut({ callbackUrl: "/login" });
  };

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-50">
      <aside className="w-72 border-r border-slate-200 bg-slate-50/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <div className="text-xs font-semibold tracking-widest text-sky-500 dark:text-sky-400 uppercase">
            CXSignal
          </div>
          <div className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Product friction intelligence
          </div>
        </div>
        <nav className="px-3 py-4 space-y-1">
          {(Object.keys(agentLabels) as AgentKey[]).map((key) => {
            const isActive = selectedAgent === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => onAgentChange(key)}
                className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                  isActive
                    ? "bg-sky-500/10 text-sky-600 border border-sky-500/40 dark:text-sky-300"
                    : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/60"
                }`}
              >
                {agentLabels[key]}
              </button>
            );
          })}
        </nav>
      </aside>
      <main className="flex-1 flex flex-col">
        <header className="h-14 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-6 bg-white/90 dark:bg-slate-950/80 backdrop-blur">
          <div>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Welcome{userName ? `, ${userName}` : ""}{" "}
              <span className="text-sky-600 dark:text-sky-300">({persona})</span>
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-500">
              Track product friction, align teams, and prioritise the right
              improvements.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-700 shadow-sm hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <span className="text-[11px]">
                {isDark ? "Dark" : "Light"}
              </span>
              <span className="text-[11px] opacity-70">
                {isDark ? "●" : "○"}
              </span>
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              className="text-xs px-3 py-1.5 rounded-full border border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Sign out
            </button>
          </div>
        </header>
        <section className="flex-1 px-6 py-4 bg-gradient-to-b from-slate-50 via-slate-50 to-slate-100 dark:from-slate-950 dark:via-slate-950 dark:to-slate-950/80">
          <div className="mx-auto max-w-5xl">{children}</div>
        </section>
      </main>
    </div>
  );
}
