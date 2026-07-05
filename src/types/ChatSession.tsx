import type { Message } from "./Messages";

export interface ChatSession {
  sessionId: string;
  messages: Message[];
}