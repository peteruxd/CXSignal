import { useState } from "react";
import type { AgentKey, Persona } from "./types";
import { Login } from "./components/Login";
import { Layout } from "./components/Layout";
import { JourneyAgent } from "./components/agents/JourneyAgent";
import { NpsAgent } from "./components/agents/NpsAgent";
import { UxReviewAgent } from "./components/agents/UxReviewAgent";
import { IllustrationReviewAgent } from "./components/agents/IllustrationReviewAgent";

interface UserSession {
  name: string;
  email: string;
  persona: Persona;
  loginAt: string;
}

function App() {
  const [session, setSession] = useState<UserSession | null>(null);
  const [selectedAgent, setSelectedAgent] = useState<AgentKey>("journey");

  if (!session) {
    return (
      <Login
        onLogin={({ name, email, persona }) => {
          setSession({
            name,
            email,
            persona,
            loginAt: new Date().toISOString()
          });
        }}
      />
    );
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
      persona={session.persona}
      userName={session.name}
      selectedAgent={selectedAgent}
      onAgentChange={setSelectedAgent}
      onSignOut={() => {
        setSession(null);
        setSelectedAgent("journey");
      }}
    >
      {renderAgent()}
    </Layout>
  );
}

export default App;

