/* ==========================================================================
   StayCut — Backend Workflow Orchestration Service (@google/genai)
   ========================================================================== */

import { GoogleGenAI } from '@google/genai';
import {
  demoDirections,
  demoTitles,
  demoPackage,
  demoAdapt,
  demoImproveSection
} from './demoEngine.js';

const DEFAULT_MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

function getClient() {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
}

export function getOrchestratorStatus() {
  const hasKey = Boolean((process.env.GEMINI_API_KEY || '').trim());
  return {
    geminiConfigured: hasKey,
    mode: hasKey ? 'gemini' : 'demo',
    model: hasKey ? DEFAULT_MODEL : 'StayCut Demo Engine (Simulated)'
  };
}

function voiceContextBlock(creatorVoice = {}) {
  return `
CREATOR VOICE PROFILE:
- Name: ${creatorVoice.name || 'Aarav Creates'}
- Personality: ${creatorVoice.personality || 'Warm, grounded, practical'}
- Preferred Language: ${creatorVoice.preferredLanguage || 'Marathi'}
- Formality: ${creatorVoice.formality || 'Conversational yet credible'}
- Humour: ${creatorVoice.humour || 'Subtle, relatable everyday observations'}
- Storytelling Style: ${creatorVoice.storytellingStyle || 'Question -> Real Example -> Honest Trade-Offs -> Takeaway'}
- Vocabulary: ${creatorVoice.vocabulary || 'Natural everyday words, zero textbook stiffness'}
- Audience: ${creatorVoice.audience || 'Indian students, builders & independent creators'}
- Words/Phrases to AVOID: ${creatorVoice.avoid || 'Clickbait, robotic literal translations'}
`.trim();
}

async function runGeminiJSON({ systemInstruction, prompt, fallbackFn }) {
  const ai = getClient();
  if (!ai) {
    return {
      mode: 'demo',
      model: 'demo-engine',
      notice: 'Demo Mode: Realistic simulated output (set GEMINI_API_KEY on server for live Gemini generation).',
      data: fallbackFn()
    };
  }

  try {
    const response = await ai.models.generateContent({
      model: DEFAULT_MODEL,
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json'
      }
    });
    const raw = (response.text || '').trim();
    const parsed = JSON.parse(raw);
    return {
      mode: 'gemini',
      model: DEFAULT_MODEL,
      notice: `Generated live via ${DEFAULT_MODEL}`,
      data: parsed
    };
  } catch (err) {
    return {
      mode: 'demo-fallback',
      model: 'demo-engine',
      error: err.message || 'Gemini request failed',
      notice: `Live Gemini unavailable (${err.message}); showing clearly labeled demo fallback.`,
      data: fallbackFn()
    };
  }
}

export async function orchestrateDirections({ creatorVoice, idea }) {
  const lang = idea?.language || 'Marathi';
  const systemInstruction = `You are StayCut's Creative Director. Write natural, culturally authentic ${lang} (NOT literal translation from English). Return strict JSON array of 3 objects with keys: id, angle, approach, concept, hook.\n${voiceContextBlock(creatorVoice)}`;
  const prompt = `Topic: ${idea?.topic}\nRough idea: ${idea?.roughIdea || ''}\nReference notes: ${idea?.reference || ''}\nAudience: ${idea?.audience || ''}\nPlatform: ${idea?.platform || 'YouTube'}\nFormat: ${idea?.format || 'Explainer'}\nTarget Language: ${lang}\nGenerate 3 distinct creative directions.`;

  return runGeminiJSON({
    systemInstruction,
    prompt,
    fallbackFn: () => demoDirections({ creatorVoice, idea })
  });
}

export async function orchestrateTitles({ creatorVoice, idea, selectedDirection }) {
  const lang = idea?.language || 'Marathi';
  const systemInstruction = `You are StayCut's Packaging & Title Strategist. Write natural ${lang} YouTube titles (use Devanagari script for Marathi/Hindi). Avoid robotic translation. Return strict JSON array of 6 objects with keys: id, category (Curiosity, Educational, Emotional, Storytelling, Documentary, Entertaining), title.\n${voiceContextBlock(creatorVoice)}`;
  const prompt = `Topic: ${idea?.topic}\nSelected Creative Direction: ${selectedDirection?.angle} (${selectedDirection?.approach})\nConcept: ${selectedDirection?.concept}\nTarget Language: ${lang}\nGenerate 6 titles aligned with this exact direction.`;

  return runGeminiJSON({
    systemInstruction,
    prompt,
    fallbackFn: () => demoTitles({ creatorVoice, idea, selectedDirection })
  });
}

export async function orchestratePackage({ creatorVoice, idea, selectedDirection, selectedTitle, targetField }) {
  const lang = idea?.language || 'Marathi';
  const systemInstruction = `You are StayCut's Production Engine. Every output MUST directly reflect the selected title and creative direction in natural ${lang}. Return strict JSON object with keys: title, language, description, hooks (array of strings), outline (array of strings), talkingPoints (array of strings), cta (string), tags (array of strings), thumbnailConcept ({ headline, badge, visual, avoidNote }), shorts (array of { title, script }), communityPost (string), socialCaptions (string), scriptSections ({ hook, introduction, mainStory, examples, transitions, conclusion, cta }).\n${voiceContextBlock(creatorVoice)}`;
  const prompt = `Topic: ${idea?.topic}\nSelected Direction: ${selectedDirection?.angle}\nApproved Title: ${selectedTitle}\nTarget Language: ${lang}\n${targetField ? `Focus especially on regenerating: ${targetField}` : 'Generate the full connected content package.'}`;

  return runGeminiJSON({
    systemInstruction,
    prompt,
    fallbackFn: () => demoPackage({ creatorVoice, idea, selectedDirection, selectedTitle })
  });
}

export async function orchestrateAdapt({ creatorVoice, sourceLanguage, targetLanguage, content, paragraphIndex }) {
  const systemInstruction = `You are StayCut's Language Intelligence Engine. Do NOT perform word-for-word literal translation. Culturally adapt idioms, storytelling rhythm, warmth, and expressions naturally into ${targetLanguage} while preserving meaning and Creator Voice. Return strict JSON object with keys: adaptedText (string), culturalNotes (array of strings).\n${voiceContextBlock(creatorVoice)}`;
  const prompt = `Source Language: ${sourceLanguage}\nTarget Language: ${targetLanguage}\n${paragraphIndex !== undefined && paragraphIndex !== null ? `Paragraph index: ${paragraphIndex}\n` : ''}Content to adapt:\n${content}`;

  return runGeminiJSON({
    systemInstruction,
    prompt,
    fallbackFn: () => demoAdapt({ creatorVoice, sourceLanguage, targetLanguage, content, paragraphIndex })
  });
}

export async function orchestrateImprove({ creatorVoice, language, sectionName, text, goal }) {
  const systemInstruction = `You are StayCut's Script Editor. Improve the section in natural ${language} according to the creator's goal while preserving Creator Voice. Return strict JSON object with keys: improvedText (string), note (string).\n${voiceContextBlock(creatorVoice)}`;
  const prompt = `Section: ${sectionName}\nGoal: ${goal}\nCurrent text:\n${text}`;

  return runGeminiJSON({
    systemInstruction,
    prompt,
    fallbackFn: () => demoImproveSection({ creatorVoice, language, sectionName, text, goal })
  });
}
