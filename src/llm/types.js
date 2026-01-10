// src/llm/types.js
export class LLMProvider {
  /**
   * @param {Array<{role: string, content: string}>} messages
   * @param {object} options
   * @returns {Promise<string>}
   */
  async chat(messages, options = {}) {
    throw new Error("Not implemented");
  }
}
