import 'dotenv/config';
import axios from 'axios';
import fs from 'fs';
import path from 'path';

function loadPrompt(domain, role) {
  const filePath = path.resolve(
    `src/ai/prompts/${domain}/${role}.prompt.txt`
  );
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

  // const promptPath = path.resolve(
  //   `src/ai/prompts/${domain}/${role}.prompt.txt`
  // );

  // if (!fs.existsSync(promptPath)) {
  //   throw new Error(`Prompt tidak ditemukan: ${domain}/${role}`);
  // }

  // let promptTemplate = fs.readFileSync(promptPath, 'utf8');

  // const dataText = `
  //   Shift: ${summary.shift}
  //   Target hari ini: ${summary.planned_today}
  //   Hasil hari ini: ${summary.actual_today}
  //   Hasil hari kemarin: ${summary.actual_yesterday}
  //   Downtime hari ini: ${summary.downtime_today} menit
  //   Downtime kemarin: ${summary.downtime_yesterday} menit
  //   Absensi hari ini: ${summary.absent_today} orang
  //   Absensi kemarin: ${summary.absent_yesterday} orang
  //     `.trim();

  // const finalPrompt = promptTemplate.replace('{{DATA}}', dataText);
  
  const basePrompt = loadPrompt(domain, role);

  const finalPrompt = renderPrompt(basePrompt, {
    question,
    intent,
    focus,
    summary
  });

  const payload = {
    model: 'llama-3.1-8b-instant',
    messages: [
      {
        role: 'system',
        content: 'Gunakan Bahasa Indonesia. Jawaban harus faktual dan berbasis data.'
      },
      {
        role: 'user',
        content: finalPrompt
      }
    ],
    temperature: 0.2
  };

  const res = await axios.post(
    'https://api.groq.com/openai/v1/chat/completions',
    payload,
    {
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        'Content-Type': 'application/json'
      }
    }
  );

  return res.data.choices[0].message.content;
}
