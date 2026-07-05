import ChatHeader from "@/components/layout/ChatHeader";
import ChatInput from "@/components/chat/ChatInput";
import WelcomeScreen from "@/components/chat/WelcomeScreen";
import ChatWindow from "@/components/chat/ChatWindow";
import { useChat } from "@/hooks/useChat";

export default function ChatPage() {
  const { messages, loading, sendMessage } = useChat();

  return (
    <main className="relative flex h-screen flex-col overflow-hidden bg-gradient-to-br from-black via-zinc-950 to-black text-zinc-100">

      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-violet-700/10 blur-3xl" />
      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-indigo-700/10 blur-3xl" />

      <div className="relative z-10 flex h-full flex-col">
        <ChatHeader />

        <section className="flex-1 overflow-y-auto">
          {messages.length === 0 ? (
            <>
              <WelcomeScreen onSuggestionClick={sendMessage} />

              <ChatInput
                onSend={sendMessage}
                disabled={loading}
              />
            </>
          ) : (
            <>
              <ChatWindow
                messages={messages}
                loading={loading}
              />

              <ChatInput
                onSend={sendMessage}
                disabled={loading}
              />
            </>
          )}
        </section>
      </div>
    </main>
  );
}