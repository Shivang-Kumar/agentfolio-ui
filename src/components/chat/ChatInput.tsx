import { useState } from "react";
import { SendHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

export default function ChatInput({
  onSend,
  disabled = false,
}: ChatInputProps) {
  const [value, setValue] = useState("");

  const handleSend = () => {
    if (!value.trim() || disabled) {
      return;
    }

    onSend(value.trim());
    setValue("");
  };

  return (
    <div className="sticky bottom-0 w-full bg-gradient-to-t from-black via-black/95 to-transparent px-6 pb-8 pt-6">

      <div className="mx-auto max-w-4xl">

        <div className="flex items-center gap-3 rounded-3xl border border-zinc-800 bg-zinc-900/90 p-3 shadow-2xl backdrop-blur-xl">

          <Input
            value={value}
            disabled={disabled}
            placeholder={
              disabled
                ? "AgentFolio is thinking..."
                : "Ask me anything about Shivang..."
            }
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSend();
              }
            }}
            className="border-0 bg-transparent text-base text-zinc-100 shadow-none placeholder:text-zinc-500 focus-visible:ring-0"
          />

          <Button
            onClick={handleSend}
            disabled={disabled}
            size="icon"
            className="h-12 w-12 rounded-2xl bg-violet-600 hover:bg-violet-500"
          >
            <SendHorizontal size={18} />
          </Button>

        </div>

      </div>

    </div>
  );
}