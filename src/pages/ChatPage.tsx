import { ChatKitExperience } from "../components/chat/ChatKitExperience";
import { LegacyChatExperience } from "../components/chat/LegacyChatExperience";

const CHAT_UI_MODE = import.meta.env.VITE_CHAT_UI_MODE ?? "chatkit";

export function ChatPage() {
  if (CHAT_UI_MODE === "legacy") {
    return <LegacyChatExperience />;
  }

  return <ChatKitExperience />;
}
