import type { AIProvider } from "@/types";

export interface AIConfig {
  provider: AIProvider;
  model: string;
  maxTokens: number;
  temperature: number;
}

const providerModels: Record<AIProvider, string> = {
  openai: "gpt-4.1",
  anthropic: "claude-sonnet-4-20250514",
  google: "gemini-2.0-flash",
};

function getProvider(): AIProvider {
  const provider = process.env.AI_PROVIDER as AIProvider | undefined;
  if (provider && provider in providerModels) {
    return provider;
  }
  return "openai";
}

export function getAIConfig(): AIConfig {
  const provider = getProvider();
  return {
    provider,
    model: process.env.AI_MODEL ?? providerModels[provider],
    maxTokens: Number(process.env.AI_MAX_TOKENS ?? 4096),
    temperature: Number(process.env.AI_TEMPERATURE ?? 0.7),
  };
}

export function getAIApiKey(): string {
  const config = getAIConfig();
  switch (config.provider) {
    case "openai":
      return process.env.OPENAI_API_KEY ?? "";
    case "anthropic":
      return process.env.ANTHROPIC_API_KEY ?? "";
    case "google":
      return process.env.GOOGLE_AI_API_KEY ?? "";
    default:
      return "";
  }
}

export function isAIConfigured(): boolean {
  return getAIApiKey().length > 0;
}
