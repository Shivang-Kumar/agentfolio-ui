import {
  Bot,
  Briefcase,
  FolderGit2,
  Brain,
  FileText,
} from "lucide-react";

import SuggestionCard from "./SuggestionCard";

interface WelcomeScreenProps {
  onSuggestionClick: (message: string) => void;
}

export default function WelcomeScreen({
  onSuggestionClick,
}: WelcomeScreenProps) {
  return (
    <div className="flex h-full items-center justify-center px-6">

      <div className="w-full max-w-6xl">

        <div className="mb-16 text-center">

          <div className="mx-auto mb-8 flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 shadow-2xl shadow-violet-900/40">
            <Bot size={54} className="text-white" />
          </div>

          <h1 className="mb-6 text-6xl font-bold tracking-tight text-white">
            Meet Your AI Guide
          </h1>

          <p className="mx-auto max-w-3xl text-lg leading-9 text-zinc-400">
            Ask me anything about my projects, architecture,
            backend development, AI engineering,
            Splunk experience or technical decisions.
          </p>

        </div>

        <div className="grid gap-6 md:grid-cols-2">

          <SuggestionCard
            icon={Briefcase}
            title="Tell me about your experience"
            description="Professional journey, achievements and responsibilities."
            onClick={() => onSuggestionClick("Tell me about your experience")}
          />

          <SuggestionCard
            icon={FolderGit2}
            title="Explain AgentFolio"
            description="Architecture, AI workflow and implementation details."
            onClick={() => onSuggestionClick("Explain AgentFolio")}
          />

          <SuggestionCard
            icon={Brain}
            title="Technical Skills"
            description="Java, Spring Boot, Splunk, AI and system design."
            onClick={() => onSuggestionClick("Tell me about your technical skills")}
          />

          <SuggestionCard
            icon={FileText}
            title="Why should we hire Shivang?"
            description="Strengths, achievements and engineering mindset."
            onClick={() => onSuggestionClick("Why should we hire Shivang?")}
          />

        </div>

      </div>

    </div>
  );
}