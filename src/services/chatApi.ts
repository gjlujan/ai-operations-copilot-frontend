import { apiPost } from "./api";
import type { ChatResponse } from "../types/chat";

export function sendChatMessage(message: string): Promise<ChatResponse> {
  return apiPost<ChatResponse>("/chat", { message });
}
