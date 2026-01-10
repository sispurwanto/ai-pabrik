import 'dotenv/config';
import axios from 'axios';
import fs from 'fs';
import path from 'path';
import { llmService } from "../llm/LLMService.js";

function loadPrompt(domain, role) {
  const filePath = path.resolve(`src/ai/prompts/${domain}/${role}.prompt.txt`);
  return fs.readFileSync(filePath, 'utf-8');
}

function renderPrompt(template, context) {
  return template
    .replace('{{QUESTION}}', context.question)
    .replace('{{INTENT}}', context.intent)
    .replace('{{FOCUS}}', context.focus.join(', ') || 'umum')
    .replace('{{DATA}}', JSON.stringify(context.summary, null, 2));
}

export async function askAI({ 
  domain,
  role,
  intent,
  focus,
  summary,
  question 
}) {  
  const basePrompt = loadPrompt(domain, role);

  const finalPrompt = renderPrompt(basePrompt, {
    question,
    intent,
    focus,
    summary
  });

  // 3. Bangun messages (OpenAI-compatible)
  const messages = [
    {
      role: "system",
      content: "Gunakan Bahasa Indonesia. Jawaban harus faktual dan berbasis data."
    },
    {
      role: "user",
      content: finalPrompt
    }
  ];

  // 4. Kirim ke LLMService (cloud / local auto)
  const answer = await llmService.chat(messages, {
    temperature: 0.2
  });

  return answer;

  // const payload = {
  //   model: 'llama-3.1-8b-instant',
  //   messages: [
  //     {
  //       role: 'system',
  //       content: 'Gunakan Bahasa Indonesia. Jawaban harus faktual dan berbasis data.'
  //     },
  //     {
  //       role: 'user',
  //       content: finalPrompt
  //     }
  //   ],
  //   temperature: 0.2
  // };

  // const res = await axios.post(
  //   'https://api.groq.com/openai/v1/chat/completions',
  //   payload,
  //   {
  //     headers: {
  //       Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
  //       'Content-Type': 'application/json'
  //     }
  //   }
  // );

  // return res.data.choices[0].message.content;
}
