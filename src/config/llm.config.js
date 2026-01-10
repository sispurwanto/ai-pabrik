// src/config/llm.config.js
export const llmConfig = {
  provider: process.env.LLM_PROVIDER || "ollama",

  ollama: {
    url: process.env.OLLAMA_URL || "http://localhost:11434",
    model: process.env.OLLAMA_MODEL || "llama3.1:8b",
  },

  groq: {
    apiKey: process.env.GROQ_API_KEY,
    model: process.env.GROQ_MODEL || "llama-3.1-70b-versatile",
  },
};
