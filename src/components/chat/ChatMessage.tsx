import { Bot, User } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import type { Message } from "@/types/Messages";

interface Props {
  message: Message;
}

export default function ChatMessage({ message }: Props) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex w-full gap-4 ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      {!isUser && (
        <Avatar className="mt-1 h-10 w-10 border border-violet-500/30 bg-violet-600">
          <AvatarFallback className="bg-violet-600 text-white">
            <Bot size={18} />
          </AvatarFallback>
        </Avatar>
      )}

      <div
        className={`max-w-3xl rounded-3xl px-6 py-4 shadow-lg transition-all ${
          isUser
            ? "rounded-br-md bg-gradient-to-r from-violet-600 to-indigo-600 text-white"
            : "rounded-bl-md border border-zinc-800 bg-zinc-900 text-zinc-100"
        }`}
      >
        <p className="whitespace-pre-wrap break-words text-[16px] leading-8">
          {message.content}
        </p>
      </div>

      {isUser && (
        <Avatar className="mt-1 h-10 w-10 border border-zinc-700 bg-zinc-800">
          <AvatarFallback className="bg-zinc-800 text-zinc-300">
            <User size={18} />
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}