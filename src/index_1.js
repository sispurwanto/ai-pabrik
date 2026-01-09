import 'dotenv/config';
import express from 'express';
import { getShiftComparison } from './services/productionService_query.js';
import { askAI } from './ai/aiService.js';

const app = express();
app.use(express.json());

app.post('/ask', async (req, res) => {
  const { question, domain, role } = req.body;

  // domain,   // produksi | quality | maintenance
  // role,     // supervisor | manager | operator
  // summary   // data ringkasanmmary

  if (!domain || !role) {
    return res.status(400).json({ error: 'domain dan role wajib diisi' });
  }

  // very simple intent detection
  if (!question.toLowerCase().includes('shift 3')) {
    return res.json({ answer: 'Pertanyaan di luar scope demo.' });
  }

  const summary = await getShiftComparison(3);
  console.log(`summary data: ${summary} - ${domain} - ${role}`)
  try {
    const analysis = await askAI({domain, role, summary});
    res.json({
      question,
      analysis,
      data_used: summary
    });
  } catch (err) {
    console.error('AI ERROR:', err.response?.data || err.message);
    res.status(500).json({
      error: 'AI processing failed',
      detail: err.response?.data
    });
  }

  
});

app.listen(3000, () => console.log('AI Manufacturing API running'));
