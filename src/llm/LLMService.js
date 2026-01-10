// src/llm/LLMService.js
import { createProvider } from "./providers/index.js";
import { llmConfig } from "../config/llm.config.js";

class LLMService {
  constructor() {
    this.provider = createProvider(llmConfig);
  }

  async chat(messages, options = {}) {
    return this.provider.chat(messages, options);
  }

  /**
   * Helper untuk prompt sederhana
   */
  async ask(systemPrompt, userPrompt, options = {}) {
    return this.chat(
      [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      options
    );
  }
}

export const llmService = new LLMService();
