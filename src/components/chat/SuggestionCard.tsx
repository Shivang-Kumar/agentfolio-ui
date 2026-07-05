import type { LucideIcon } from "lucide-react";

interface SuggestionCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  onClick: () => void;
}

export default function SuggestionCard({
  icon: Icon,
  title,
  description,
  onClick,
}: SuggestionCardProps) {
  return (
    <button
      onClick={onClick}
      className="group flex w-full items-center gap-5 rounded-3xl border border-zinc-800 bg-zinc-900/60 p-7 text-left backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-violet-500 hover:bg-zinc-900 hover:shadow-2xl hover:shadow-violet-900/20"
    >
      <div className="rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 p-4 text-white transition-transform duration-300 group-hover:scale-110">
        <Icon size={26} />
      </div>

      <div>
        <h3 className="text-lg font-semibold text-zinc-100">
          {title}
        </h3>

        <p className="mt-2 text-sm leading-6 text-zinc-400">
          {description}
        </p>
      </div>
    </button>
  );
}