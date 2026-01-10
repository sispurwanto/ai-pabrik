// src/llm/providers/GroqProvider.js
import { LLMProvider } from "../types.js";

export class GroqProvider extends LLMProvider {
  constructor({ apiKey, model }) {
    super();
    this.apiKey = apiKey;
    this.model = model;
  }

  async chat(messages, options = {}) {
    const res = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${this.apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: this.model,
          messages,
          temperature: options.temperature ?? 0.2,
        }),
      }
    );

    if (!res.ok) {
      throw new Error(`Groq error: ${await res.text()}`);
    }

    const data = await res.json();
    return data.choices?.[0]?.message?.content ?? "";
  }
}
