import {
  Bot,
  Briefcase,
  FolderGit2,
  Brain,
  FileText,
  Info,
} from "lucide-react";

import SuggestionCard from "./SuggestionCard";

interface WelcomeScreenProps {
  onSuggestionClick: (message: string) => void;
}

export default function WelcomeScreen({
  onSuggestionClick,
}: WelcomeScreenProps) {
  return (
    <div className="flex w-full justify-center px-6 py-10">
      <div className="w-full max-w-6xl">
        {/* Hero */}
        <div className="mb-14 text-center">
          <div className="mx-auto mb-8 flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 shadow-2xl shadow-violet-900/40">
            <Bot size={54} className="text-white" />
          </div>

          <h1 className="mb-6 text-6xl font-bold tracking-tight text-white">
            Meet Your AI Guide
          </h1>

          <p className="mx-auto max-w-3xl text-lg leading-9 text-zinc-400">
            Ask me anything about my projects, architecture, backend
            development, AI engineering, Splunk experience, or technical
            decisions.
          </p>
        </div>

        {/* Info Card */}
        <div className="mx-auto mb-10 max-w-4xl rounded-2xl border border-amber-500/20 bg-amber-500/10 p-5 backdrop-blur-md">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/15">
              <Info className="h-6 w-6 text-amber-400" />
            </div>

            <div>
              <h3 className="text-lg font-semibold text-white">
                Before you get started
              </h3>

              <p className="mt-2 text-sm leading-7 text-zinc-400">
                This AI assistant is hosted on{" "}
                <span className="font-medium text-zinc-200">
                  Render&apos;s free tier
                </span>
                . If the backend has been idle, the{" "}
                <span className="font-semibold text-amber-300">
                  first response may take 30–60 seconds
                </span>{" "}
                while the server wakes up. Once active, subsequent responses are
                significantly faster.
              </p>
            </div>
          </div>
        </div>

        {/* Suggestion Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          <SuggestionCard
            icon={Briefcase}
            title="Tell me about your experience"
            description="Professional journey, achievements and responsibilities."
            onClick={() =>
              onSuggestionClick("Tell me about your experience")
            }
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
            onClick={() =>
              onSuggestionClick("Tell me about your technical skills")
            }
          />

          <SuggestionCard
            icon={FileText}
            title="Why should we hire Shivang?"
            description="Strengths, achievements and engineering mindset."
            onClick={() =>
              onSuggestionClick("Why should we hire Shivang?")
            }
          />
        </div>
      </div>
    </div>
  );
}