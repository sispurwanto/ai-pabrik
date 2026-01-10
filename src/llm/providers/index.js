// src/llm/providers/index.js
import { OllamaProvider } from "./OllamaProvider.js";
import { GroqProvider } from "./GroqProvider.js";

export function createProvider(config) {
  switch (config.provider) {
    case "ollama":
      return new OllamaProvider({
        baseUrl: config.ollama.url,
        model: config.ollama.model,
      });

    case "groq":
      return new GroqProvider({
        apiKey: config.groq.apiKey,
        model: config.groq.model,
      });

    default:
      throw new Error(`Unknown LLM provider: ${config.provider}`);
  }
}
