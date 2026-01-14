"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Layout } from "../components/Layout";
import { JourneyAgent } from "../components/agents/JourneyAgent";
import { NpsAgent } from "../components/agents/NpsAgent";
import { UxReviewAgent } from "../components/agents/UxReviewAgent";
import { IllustrationReviewAgent } from "../components/agents/IllustrationReviewAgent";
import type { AgentKey, Persona } from "../types";

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [selectedAgent, setSelectedAgent] = useState<AgentKey>("journey");
  const [persona, setPersona] = useState<Persona>("Designer");

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  useEffect(() => {
    // Get persona from sessionStorage (set during login)
    // In a full implementation, this would come from the session/database
    const storedPersona = sessionStorage.getItem("cxsignal-persona") as Persona | null;
    if (storedPersona && (storedPersona === "Designer" || storedPersona === "PM" || storedPersona === "Other")) {
      setPersona(storedPersona);
    }
  }, []);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="text-sm text-slate-600 dark:text-slate-400">Loading...</div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  const renderAgent = () => {
    switch (selectedAgent) {
      case "journey":
        return <JourneyAgent />;
      case "nps":
        return <NpsAgent />;
      case "uxReview":
        return <UxReviewAgent />;
      case "illustrationReview":
        return <IllustrationReviewAgent />;
      default:
        return null;
    }
  };

  return (
    <Layout
      persona={persona}
      userName={session.user?.name || undefined}
      selectedAgent={selectedAgent}
      onAgentChange={setSelectedAgent}
    >
      {renderAgent()}
    </Layout>
  );
}
