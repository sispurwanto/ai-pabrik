// src/llm/providers/OllamaProvider.js
import { LLMProvider } from "../types.js";

export class OllamaProvider extends LLMProvider {
  constructor({ baseUrl, model }) {
    super();
    this.baseUrl = baseUrl;
    this.model = model;
  }

  async chat(messages, options = {}) {
    const res = await fetch(`${this.baseUrl}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: this.model,
        messages,
        stream: false,
        options: {
          temperature: options.temperature ?? 0.2,
        },
      }),
    });

    if (!res.ok) {
      throw new Error(`Ollama error: ${await res.text()}`);
    }

    const data = await res.json();
    return data.message?.content ?? "";
  }
}
