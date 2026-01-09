import { parseQuestion } from '../parsers/questionParser.js';
import { getProductionSummary } from '../services/productionService.js';
import { getHRDSummary } from '../services/hrdService.js';
import { getMaintenanceSummary } from '../services/maintenanceService.js';
import { askAI } from '../ai/aiService.js';

export async function handleAsk(req, res) {
  const { question, role = 'supervisor' } = req.body;

  const parsed = parseQuestion(question);

  let summary;
  if (parsed.domain === 'produksi') {
    summary = await getProductionSummary(parsed.shift, parsed.dateRange);
  }
  if (parsed.domain === 'hrd') {
    summary = await getHRDSummary(parsed.shift, parsed.dateRange);
  }
  if (parsed.domain === 'maintenance') {
    summary = await getMaintenanceSummary(parsed.shift, parsed.dateRange);
  }
  if (parsed.domain === 'inventory') {
    summary = await getHRDSummary(parsed.shift, parsed.dateRange);
  }
  if (parsed.domain === 'quality') {
    summary = await getMaintenanceSummary(parsed.shift, parsed.dateRange);
  }

  const answer = await askAI({
    domain: parsed.domain,
    role,
    intent: parsed.intent,
    focus: parsed.focus,
    summary,
    question
  });

  res.json({
    question,
    parsed,
    answer
  });
}
