import { Bot } from "lucide-react";

export default function ChatHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/60 bg-black/50 backdrop-blur-xl">

      <div className="mx-auto flex max-w-7xl items-center gap-4 px-8 py-5">

        <div className="rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 p-3 shadow-xl">
          <Bot size={24} className="text-white" />
        </div>

        <div>
          <h1 className="text-xl font-bold text-white">
            AgentFolio
          </h1>

          <p className="text-sm text-zinc-400">
            AI Portfolio Assistant
          </p>
        </div>

      </div>

    </header>
  );
}