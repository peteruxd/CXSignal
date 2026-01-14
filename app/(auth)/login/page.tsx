"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import type { Persona } from "../../types";

const personas: Persona[] = ["Designer", "PM", "Other"];

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [persona, setPersona] = useState<Persona>("Designer");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const callbackUrl = searchParams.get("callbackUrl") || "/";

  const handleGoogleSignIn = async () => {
    setIsSubmitting(true);
    try {
      const result = await signIn("google", {
        callbackUrl: callbackUrl,
        redirect: false,
      });

      if (result?.ok) {
        // Store persona in sessionStorage temporarily
        // In a full implementation, this would be sent to the server
        sessionStorage.setItem("cxsignal-persona", persona);
        router.push(callbackUrl);
      } else {
        console.error("Sign in failed:", result?.error);
        setIsSubmitting(false);
      }
    } catch (error) {
      console.error("Sign in error:", error);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
      <div className="max-w-md w-full px-8 py-10 rounded-2xl border border-slate-200 bg-white/90 shadow-xl shadow-slate-200/60 dark:border-slate-800 dark:bg-slate-950/80 dark:shadow-[0_0_80px_rgba(15,23,42,0.9)]">
        <div className="mb-6">
          <p className="text-xs font-semibold tracking-widest text-sky-600 dark:text-sky-400 uppercase">
            CXSignal
          </p>
          <h1 className="mt-1 text-xl font-semibold text-slate-900 dark:text-slate-50">
            Sign in to track product friction
          </h1>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Sign in with Google, pick your persona, and we&apos;ll take you to
            your friction dashboard.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <p className="block text-xs font-medium text-slate-600 mb-1.5 dark:text-slate-300">
              Persona
            </p>
            <div className="grid grid-cols-3 gap-2">
              {personas.map((p) => {
                const isActive = persona === p;
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPersona(p)}
                    className={`text-xs px-2.5 py-2 rounded-lg border transition-colors ${
                      isActive
                        ? "border-sky-500 bg-sky-500/5 text-sky-700 dark:bg-sky-500/10 dark:text-sky-200"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-300 dark:hover:border-slate-500"
                    }`}
                  >
                    {p}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            disabled={isSubmitting}
            onClick={handleGoogleSignIn}
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-50 shadow-sm hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed dark:bg-slate-50 dark:text-slate-900 dark:hover:bg-slate-100"
          >
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-slate-50 text-[10px] font-semibold text-slate-900 dark:bg-slate-900 dark:text-slate-50">
              G
            </span>
            {isSubmitting ? "Signing you in…" : "Continue with Google"}
          </button>

          <p className="mt-3 text-[10px] text-slate-500 dark:text-slate-500">
            By signing in, you agree to use Google OAuth for authentication.
            Your Google profile details and login timestamps will be securely
            handled by NextAuth.
          </p>
        </div>
      </div>
    </div>
  );
}
