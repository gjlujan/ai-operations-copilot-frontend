export type ChatUsage = {
  input_tokens: number;
  output_tokens: number;
  total_tokens: number;
  estimated_cost_usd: number;
};

export type ChatResponse = {
  answer: string;
  used_model: boolean;
  model: string | null;
  usage: ChatUsage | null;
  source: string;
};

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  usage?: ChatUsage | null;
  model?: string | null;
  usedModel?: boolean;
};
