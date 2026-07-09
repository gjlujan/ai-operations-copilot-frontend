import { useState } from "react";
import type { FormEvent } from "react";

type ChatInputProps = {
  disabled: boolean;
  onSend: (message: string) => Promise<void>;
};

export function ChatInput({ disabled, onSend }: ChatInputProps) {
  const [message, setMessage] = useState(
    "Que alertas abiertas hay y que deberia hacer el operador?"
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = message.trim();
    if (!trimmed) {
      return;
    }

    await onSend(trimmed);
  }

  return (
    <form className="chat-input-panel" onSubmit={handleSubmit}>
      <textarea
        className="chat-textarea"
        rows={4}
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        placeholder="Escribe una pregunta operativa..."
      />
      <div className="chat-actions">
        <button className="primary-button" type="submit" disabled={disabled}>
          {disabled ? "Consultando..." : "Enviar consulta"}
        </button>
      </div>
    </form>
  );
}
