import { useState } from "react";
import { ChatInput } from "./ChatInput";
import { ChatMessageList } from "./ChatMessageList";
import { sendChatMessage } from "../../services/chatApi";
import type { ChatMessage } from "../../types/chat";

function createMessageId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function LegacyChatExperience() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSend(message: string) {
    setLoading(true);
    setError("");

    const userMessage: ChatMessage = {
      id: createMessageId(),
      role: "user",
      content: message,
    };

    setMessages((current) => [...current, userMessage]);

    try {
      const response = await sendChatMessage(message);
      const assistantMessage: ChatMessage = {
        id: createMessageId(),
        role: "assistant",
        content: response.answer,
        usage: response.usage,
        model: response.model,
        usedModel: response.used_model,
      };
      setMessages((current) => [...current, assistantMessage]);
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "No se pudo completar la consulta."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page-grid">
      <section className="card">
        <p className="eyebrow">Consultas operativas</p>
        <h2>Chat asistido por IA</h2>
        <p className="card-helper">
          Consulta alertas, recursos afectados, prioridades y resumenes
          operativos.
        </p>
      </section>

      <ChatInput disabled={loading} onSend={handleSend} />

      {error ? <p className="page-error">{error}</p> : null}

      <ChatMessageList messages={messages} />
    </div>
  );
}
