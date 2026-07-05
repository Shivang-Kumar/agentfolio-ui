import { useState } from "react";
import type { Message } from "@/types/Messages";
import type { ChatSession } from "@/types/ChatSession";
import { streamChat } from "@/services/chatServices";

export function useChat() {
  const [chatSession, setChatSession] = useState<ChatSession>({
    sessionId: crypto.randomUUID(),
    messages: [],
  });

  const [loading, setLoading] = useState(false);

  const sendMessage = (text: string) => {
    if (loading || !text.trim()) {
      return;
    }

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: text,
    };

    const assistantId = crypto.randomUUID();

    const assistantMessage: Message = {
      id: assistantId,
      role: "assistant",
      content: "",
    };

    setChatSession((previous) => ({
      ...previous,
      messages: [
        ...previous.messages,
        userMessage,
        assistantMessage,
      ],
    }));

    setLoading(true);

    streamChat(chatSession.sessionId, text, (token) => {
      setChatSession((previous) => ({
        ...previous,
        messages: previous.messages.map((message) =>
          message.id === assistantId
            ? {
                ...message,
                content: message.content + token,
              }
            : message
        ),
      }));
    })
      .catch(() => {
        setChatSession((previous) => ({
          ...previous,
          messages: [
            ...previous.messages,
            {
              id: crypto.randomUUID(),
              role: "assistant",
              content:
                "Sorry, I'm unable to connect to the backend at the moment.",
            },
          ],
        }));
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return {
    sessionId: chatSession.sessionId,
    messages: chatSession.messages,
    loading,
    sendMessage,
  };
}