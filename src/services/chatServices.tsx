import { API } from "@/api/api";

export async function streamChat(
  sessionId: string,
  message: string,
  onToken: (token: string) => void
) {
  try {
    const response = await fetch(
      `${API.BASE_URL}/api/v1/chat?sessionId=${sessionId}&message=${encodeURIComponent(
        message
      )}`
    );

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    if (!response.body) {
      throw new Error("Streaming not supported.");
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();

      if (done) {
        break;
      }

      const chunk = decoder.decode(value, { stream: true });

      const lines = chunk.split("\n");

      for (const line of lines) {
        if (!line.startsWith("data:")) {
          continue;
        }

        const token = line.substring(5);

        if (!token || token === "[DONE]") {
          continue;
        }

        onToken(token);
      }
    }
  } catch (error) {
    console.error("Streaming Error:", error);
    throw error;
  }
}