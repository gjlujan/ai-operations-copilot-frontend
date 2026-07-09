import type { ChatMessage } from "../../types/chat";
import { UsageDetails } from "./UsageDetails";

type ChatMessageListProps = {
  messages: ChatMessage[];
};

export function ChatMessageList({ messages }: ChatMessageListProps) {
  return (
    <div className="chat-thread">
      {messages.map((message) => (
        <article
          key={message.id}
          className={`chat-bubble chat-${message.role}`}
        >
          <p className="chat-role">
            {message.role === "user" ? "Operador" : "Copiloto"}
          </p>
          <p className="chat-content">{message.content}</p>
          {message.role === "assistant" ? (
            <UsageDetails
              usage={message.usage}
              model={message.model}
              usedModel={message.usedModel}
            />
          ) : null}
        </article>
      ))}
    </div>
  );
}
