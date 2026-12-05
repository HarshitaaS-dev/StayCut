/* ==========================================================================
   StayCut — Express Server & Workflow Orchestration API
   ========================================================================== */

import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  getOrchestratorStatus,
  orchestrateDirections,
  orchestrateTitles,
  orchestratePackage,
  orchestrateAdapt,
  orchestrateImprove
} from './services/orchestrator.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 4173;

app.use(express.json({ limit: '1mb' }));

// Health & honest Gemini / Demo status
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, ...getOrchestratorStatus() });
});

app.post('/api/workflow/directions', async (req, res) => {
  try {
    const { creatorVoice, idea } = req.body || {};
    if (!idea?.topic) {
      return res.status(400).json({ ok: false, error: 'Topic is required.' });
    }
    const result = await orchestrateDirections({ creatorVoice, idea });
    res.json({ ok: true, ...result });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.post('/api/workflow/titles', async (req, res) => {
  try {
    const { creatorVoice, idea, selectedDirection } = req.body || {};
    if (!idea?.topic) {
      return res.status(400).json({ ok: false, error: 'Idea topic is required.' });
    }
    const result = await orchestrateTitles({ creatorVoice, idea, selectedDirection });
    res.json({ ok: true, ...result });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.post('/api/workflow/generate-package', async (req, res) => {
  try {
    const { creatorVoice, idea, selectedDirection, selectedTitle, targetField } = req.body || {};
    if (!selectedTitle) {
      return res.status(400).json({ ok: false, error: 'Selected title is required.' });
    }
    const result = await orchestratePackage({ creatorVoice, idea, selectedDirection, selectedTitle, targetField });
    res.json({ ok: true, ...result });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.post('/api/workflow/adapt', async (req, res) => {
  try {
    const { creatorVoice, sourceLanguage, targetLanguage, content, paragraphIndex } = req.body || {};
    if (!content) {
      return res.status(400).json({ ok: false, error: 'Content is required for adaptation.' });
    }
    const result = await orchestrateAdapt({ creatorVoice, sourceLanguage, targetLanguage, content, paragraphIndex });
    res.json({ ok: true, ...result });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.post('/api/studio/improve', async (req, res) => {
  try {
    const { creatorVoice, language, sectionName, text, goal } = req.body || {};
    if (!text) {
      return res.status(400).json({ ok: false, error: 'Section text is required.' });
    }
    const result = await orchestrateImprove({ creatorVoice, language, sectionName, text, goal });
    res.json({ ok: true, ...result });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// Serve static frontend safely (never expose server files or .env)
app.use('/css', express.static(path.join(__dirname, 'css')));
app.use('/js', express.static(path.join(__dirname, 'js')));

app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  const st = getOrchestratorStatus();
  console.log(`StayCut running at http://localhost:${PORT} [${st.mode.toUpperCase()}: ${st.model}]`);
});
