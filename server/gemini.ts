import crypto from 'node:crypto';
import { GoogleGenAI } from '@google/genai';
import type {
  DiagnosisResult,
  GrowthStage,
  LanguageCode,
  MoistureCondition,
  RecoveryComparison,
} from '../src/types.ts';

const LANGUAGE_LABELS: Record<LanguageCode, string> = {
  ta: 'Tamil (தமிழ்)',
  en: 'English',
  te: 'Telugu (తెలుగు)',
  kn: 'Kannada (ಕನ್ನಡ)',
  ml: 'Malayalam (മലയാളം)',
  hi: 'Hindi (हिन्दी)',
};

const MODEL_NAME = 'gemini-helium';

function getClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || !apiKey.trim()) {
    throw new Error('GEMINI_API_KEY_MISSING');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function parseDataUrl(imageDataUrl: string): { mimeType: string; base64Data: string } {
  const match = imageDataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,([A-Za-z0-9+/=]+)$/);
  if (!match) {
    throw new Error('INVALID_IMAGE_DATA');
  }
  const rawMime = match[1].toLowerCase() === 'image/jpg' ? 'image/jpeg' : match[1].toLowerCase();
  const base64Data = match[2];
  return { mimeType: rawMime, base64Data };
}

const DIAGNOSIS_SCHEMA = {
  type: 'object',
  properties: {
    isPlantImage: {
      type: 'boolean',
      description: 'True only if the photo clearly shows a plant, crop leaf, stem, or fruit.',
    },
    isUncertain: {
      type: 'boolean',
      description: 'True if the photo is blurry, dark, too far away, or diagnosis confidence is below 60.',
    },
    isHealthy: {
      type: 'boolean',
      description: 'True if the crop leaf appears healthy with no clear signs of disease or pest damage.',
    },
    cropName: {
      type: 'string',
      description: 'Identified crop name in the target language (simple farmer-friendly name).',
    },
    cropNameEn: {
      type: 'string',
      description: 'Canonical English crop name (e.g., Tomato, Rice/Paddy, Banana, Pepper, Potato).',
    },
    diseaseName: {
      type: 'string',
      description: 'Exact identified disease, pest, deficiency, or Healthy status in the target language.',
    },
    diseaseNameEn: {
      type: 'string',
      description: 'Canonical English disease or Healthy name (e.g., Late Blight, Bacterial Leaf Spot, Healthy).',
    },
    severity: {
      type: 'string',
      enum: ['healthy', 'mild', 'moderate', 'severe', 'unknown'],
    },
    confidence: {
      type: 'integer',
      description: 'Estimated visual confidence score between 0 and 100.',
    },
    overview: {
      type: 'string',
      description: 'Short, warm, farmer-friendly 2-3 sentence summary in the target language.',
    },
    visualSymptoms: {
      type: 'array',
      items: { type: 'string' },
      description: '2-4 specific visible signs observed on the uploaded photo, in the target language.',
    },
    immediateRemedies: {
      type: 'array',
      items: { type: 'string' },
      description:
        '3-4 safe, practical immediate actions the farmer can take right away (pruning, irrigation adjustments, isolation, contacting extension for approved fungicide/pesticide — NEVER invent unsafe chemical dosage or mixing recipes).',
    },
    organicAndNaturalRemedies: {
      type: 'array',
      items: { type: 'string' },
      description:
        '2-3 gentle organic or traditional preventive/care practices suitable for Indian farms (e.g., neem-based care guidance without dangerous concentrations, spacing, mulch, beneficial insects).',
    },
    preventiveGuidance: {
      type: 'array',
      items: { type: 'string' },
      description: '3 concise preventive practices in the target language.',
    },
    farmHygiene: {
      type: 'array',
      items: { type: 'string' },
      description: '2-3 simple farm hygiene practices in the target language.',
    },
    whenToContactExpert: {
      type: 'string',
      description: 'Clear 1-2 sentence advice on when to visit a local KVK or call Kisan Call Centre 1800-180-1551.',
    },
    spreadRiskNote: {
      type: 'string',
      description: 'Short contextual note factoring growth stage and recent moisture/humidity/rain if provided.',
    },
    recheckDays: {
      type: 'integer',
      description: 'Recommended number of days before re-scanning this plant to check recovery (3, 5, 7, or 14).',
    },
    preliminaryNotice: {
      type: 'string',
      description: 'One polite sentence in target language clarifying AI output is preliminary guidance, not a lab diagnosis.',
    },
  },
  required: [
    'isPlantImage',
    'isUncertain',
    'isHealthy',
    'cropName',
    'cropNameEn',
    'diseaseName',
    'diseaseNameEn',
    'severity',
    'confidence',
    'overview',
    'visualSymptoms',
    'immediateRemedies',
    'organicAndNaturalRemedies',
    'preventiveGuidance',
    'farmHygiene',
    'whenToContactExpert',
    'spreadRiskNote',
    'recheckDays',
    'preliminaryNotice',
  ],
} as const;

const COMPARE_SCHEMA = {
  type: 'object',
  properties: {
    status: {
      type: 'string',
      enum: ['improving', 'recovered', 'stable', 'worsening', 'uncertain'],
    },
    summary: {
      type: 'string',
      description: 'Friendly 2-sentence comparison of recovery progress in the target language.',
    },
    changesObserved: {
      type: 'array',
      items: { type: 'string' },
      description: '2-3 clear visual changes observed in the follow-up scan.',
    },
    nextSteps: {
      type: 'array',
      items: { type: 'string' },
      description: '2-3 actionable next steps for the farmer in the target language.',
    },
    recheckDays: {
      type: 'integer',
      description: 'Days until the next check-in (5, 7, or 14).',
    },
  },
  required: ['status', 'summary', 'changesObserved', 'nextSteps', 'recheckDays'],
} as const;

export function isGeminiConfigured(): boolean {
  return Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim().length > 0);
}

export async function analyzeCropLeaf(params: {
  imageDataUrl: string;
  language: LanguageCode;
  cropHint?: string;
  growthStage?: GrowthStage;
  moisture?: MoistureCondition;
  plotLabel?: string;
}): Promise<DiagnosisResult> {
  const ai = getClient();
  const { mimeType, base64Data } = parseDataUrl(params.imageDataUrl);
  const langLabel = LANGUAGE_LABELS[params.language] ?? LANGUAGE_LABELS.ta;

  const contextLines: string[] = [];
  if (params.cropHint?.trim()) {
    contextLines.push(`Farmer's optional crop hint: ${params.cropHint.trim()}`);
  }
  if (params.growthStage) {
    contextLines.push(`Crop growth stage: ${params.growthStage}`);
  }
  if (params.moisture) {
    contextLines.push(`Recent field weather/moisture: ${params.moisture}`);
  }
  if (params.plotLabel?.trim()) {
    contextLines.push(`Plot/field label: ${params.plotLabel.trim()}`);
  }

  const systemInstruction = [
    `You are an empathetic, accurate agricultural plant-health advisor for பயிர் மொழி (Paiyir Mozhi), serving farmers in India and especially Tamil Nadu.`,
    `Examine the uploaded image carefully. You can recognize ANY crop species (including Tomato, Pepper/Chili, Potato, Rice/Paddy, Banana, Coconut, Cotton, Sugarcane, Mango, Turmeric, Groundnut, Maize, Onion, Brinjal, Okra, Beans, etc.).`,
    `Write EVERY human-readable field in clear, simple, natural ${langLabel}. Avoid heavy technical jargon so a farmer can understand it immediately when read aloud.`,
    `Keep canonical English identifiers strictly in cropNameEn and diseaseNameEn.`,
    `Honesty rule: If the image is NOT a plant/crop leaf, set isPlantImage=false, isUncertain=true, severity="unknown", confidence<=25, and politely ask for a clear daylight photo of a crop leaf.`,
    `If the photo is blurry, shadowed, or ambiguous, set isUncertain=true and recommend uploading a clearer photo or consulting an agricultural expert.`,
    `Safety rule: Do NOT prescribe unverified chemical pesticide dosages, exact gram/liter mixing recipes, or hazardous chemical combinations. Give practical, safe immediate care, organic/cultural remedies, preventive steps, farm hygiene, and guide farmers to local extension officers / Kisan Call Centre (1800-180-1551) for approved chemical treatments if needed.`,
  ].join(' ');

  const prompt = [
    `Analyze this crop photo and return the structured plant health report in ${langLabel}.`,
    contextLines.length > 0 ? contextLines.join('\n') : 'No extra field context was provided.',
  ].join('\n\n');

  const interaction = await ai.interactions.create({
    model: MODEL_NAME,
    system_instruction: systemInstruction,
    input: [
      {
        type: 'image',
        mime_type: mimeType,
        data: base64Data,
      },
      {
        type: 'text',
        text: prompt,
      },
    ],
    response_format: {
      type: 'text',
      mime_type: 'application/json',
      schema: DIAGNOSIS_SCHEMA,
    },
    generation_config: {
      thinking_level: 'minimal',
    },
    store: false,
  });

  const rawText = interaction.output_text?.trim();
  if (!rawText) {
    throw new Error('EMPTY_AI_RESPONSE');
  }

  const parsed = JSON.parse(rawText) as Omit<
    DiagnosisResult,
    'id' | 'analyzedAt' | 'language' | 'modelLabel' | 'plotLabel' | 'growthStage' | 'moisture'
  >;

  const clampedConfidence = Math.max(0, Math.min(100, Math.round(Number(parsed.confidence) || 0)));

  return {
    ...parsed,
    id: `scan_${crypto.randomBytes(6).toString('hex')}`,
    analyzedAt: new Date().toISOString(),
    language: params.language,
    confidence: clampedConfidence,
    isUncertain: Boolean(parsed.isUncertain || !parsed.isPlantImage || clampedConfidence < 55),
    recheckDays: [3, 5, 7, 14].includes(Number(parsed.recheckDays)) ? Number(parsed.recheckDays) : 7,
    modelLabel: 'Paiyir Mozhi Vision AI',
    plotLabel: params.plotLabel?.trim() || undefined,
    growthStage: params.growthStage,
    moisture: params.moisture,
  };
}

export async function compareCropRecovery(params: {
  previousDiagnosis: DiagnosisResult;
  previousDate: string;
  currentImageDataUrl: string;
  currentDiagnosis: DiagnosisResult;
  language: LanguageCode;
}): Promise<RecoveryComparison> {
  const ai = getClient();
  const { mimeType, base64Data } = parseDataUrl(params.currentImageDataUrl);
  const langLabel = LANGUAGE_LABELS[params.language] ?? LANGUAGE_LABELS.ta;

  const interaction = await ai.interactions.create({
    model: MODEL_NAME,
    system_instruction: `You are comparing a farmer's follow-up leaf scan with their previous diagnosis for பயிர் மொழி (Paiyir Mozhi). Respond strictly in warm, clear, simple ${langLabel}.`,
    input: [
      {
        type: 'image',
        mime_type: mimeType,
        data: base64Data,
      },
      {
        type: 'text',
        text: [
          `Previous scan date: ${params.previousDate}`,
          `Previous crop: ${params.previousDiagnosis.cropNameEn}`,
          `Previous finding: ${params.previousDiagnosis.diseaseNameEn} (severity: ${params.previousDiagnosis.severity}, confidence: ${params.previousDiagnosis.confidence}%)`,
          `Current scan finding: ${params.currentDiagnosis.diseaseNameEn} (severity: ${params.currentDiagnosis.severity}, confidence: ${params.currentDiagnosis.confidence}%)`,
          `Assess honestly whether the crop appears recovered, improving, stable, worsening, or uncertain compared to the previous record, and give short practical next steps in ${langLabel}.`,
        ].join('\n'),
      },
    ],
    response_format: {
      type: 'text',
      mime_type: 'application/json',
      schema: COMPARE_SCHEMA,
    },
    generation_config: {
      thinking_level: 'minimal',
    },
    store: false,
  });

  const rawText = interaction.output_text?.trim();
  if (!rawText) {
    throw new Error('EMPTY_COMPARE_RESPONSE');
  }
  return JSON.parse(rawText) as RecoveryComparison;
}

export interface AssistantTurnInput {
  role: 'user' | 'assistant';
  text: string;
}

export async function chatWithFarmAssistant(params: {
  messages: AssistantTurnInput[];
  language: LanguageCode;
  farmerName?: string;
  diagnosisContext?: {
    cropName: string;
    diseaseName: string;
    confidence: number;
    severity: string;
    overview: string;
  } | null;
}): Promise<string> {
  const ai = getClient();
  const langLabel = LANGUAGE_LABELS[params.language] ?? LANGUAGE_LABELS.ta;

  const contextLines: string[] = [];
  if (params.farmerName?.trim()) {
    contextLines.push(`Farmer's name: ${params.farmerName.trim().slice(0, 60)}`);
  }
  if (params.diagnosisContext) {
    contextLines.push(
      `Current scanned leaf context — Crop: ${params.diagnosisContext.cropName}, Condition: ${params.diagnosisContext.diseaseName}, Severity: ${params.diagnosisContext.severity}, Confidence: ${params.diagnosisContext.confidence}%. Summary: ${params.diagnosisContext.overview}`,
    );
  }

  const systemInstruction = [
    `You are the friendly, knowledgeable voice-and-chat agricultural assistant inside பயிர் மொழி (Paiyir Mozhi).`,
    `Always answer strictly in clear, warm, easy-to-speak ${langLabel} so your reply sounds natural when read aloud to a farmer.`,
    `Keep answers concise (2–5 short sentences or up to 3 brief practical points). Avoid markdown tables, code blocks, or heavy technical jargon.`,
    `Help with any crop disease, organic care, irrigation, weather-driven spread risk, soil care, farm hygiene, or how to use Paiyir Mozhi.`,
    `Safety rule: Do NOT prescribe unverified chemical pesticide dosages, exact gram/liter mixing recipes, or hazardous chemical mixtures. Recommend safe cultural/organic measures and contacting the Kisan Call Centre (1800-180-1551) or a local Krishi Vigyan Kendra for approved chemical treatment advice.`,
    `Remind briefly when appropriate that AI advice is preliminary guidance, not a confirmed lab diagnosis.`,
    ...contextLines,
  ].join(' ');

  const sanitizedTurns = params.messages
    .filter((m) => (m.role === 'user' || m.role === 'assistant') && typeof m.text === 'string' && m.text.trim())
    .slice(-12);

  if (sanitizedTurns.length === 0 || sanitizedTurns[sanitizedTurns.length - 1].role !== 'user') {
    throw new Error('INVALID_CHAT_MESSAGES');
  }

  const transcriptSteps = sanitizedTurns.map((m) =>
    m.role === 'user'
      ? {
          type: 'user_input' as const,
          content: [{ type: 'text' as const, text: m.text.trim().slice(0, 1000) }],
        }
      : {
          type: 'model_output' as const,
          content: [{ type: 'text' as const, text: m.text.trim().slice(0, 1500) }],
        },
  );

  const interaction = await ai.interactions.create({
    model: MODEL_NAME,
    system_instruction: systemInstruction,
    input: transcriptSteps,
    generation_config: {
      thinking_level: 'minimal',
    },
    store: false,
  });

  const reply = interaction.output_text?.trim();
  if (!reply) {
    throw new Error('EMPTY_CHAT_RESPONSE');
  }
  return reply;
}

export async function* streamFarmAssistantChat(params: {
  messages: AssistantTurnInput[];
  language: LanguageCode;
  farmerName?: string;
  diagnosisContext?: {
    cropName: string;
    diseaseName: string;
    confidence: number;
    severity: string;
    overview: string;
  } | null;
}): AsyncGenerator<string, void, unknown> {
  const ai = getClient();
  const langLabel = LANGUAGE_LABELS[params.language] ?? LANGUAGE_LABELS.ta;

  const contextLines: string[] = [];
  if (params.farmerName?.trim()) {
    contextLines.push(`Farmer's name: ${params.farmerName.trim().slice(0, 60)}`);
  }
  if (params.diagnosisContext) {
    contextLines.push(
      `Current scanned leaf context — Crop: ${params.diagnosisContext.cropName}, Condition: ${params.diagnosisContext.diseaseName}, Severity: ${params.diagnosisContext.severity}, Confidence: ${params.diagnosisContext.confidence}%. Summary: ${params.diagnosisContext.overview}`,
    );
  }

  const systemInstruction = [
    `You are the fast, friendly voice-and-chat agricultural assistant inside பயிர் மொழி (Paiyir Mozhi).`,
    `Respond strictly in clear, warm, natural ${langLabel} optimized for reading aloud.`,
    `Be crisp and direct: 2–4 short sentences or up to 3 brief practical points. No markdown tables or code blocks.`,
    `Help with any crop disease, organic care, irrigation, spread risk, soil care, and farm hygiene.`,
    `Safety rule: Do NOT prescribe unverified chemical dosages or mixing ratios. Suggest safe cultural/organic care and Kisan Call Centre (1800-180-1551) or local KVK for approved treatments.`,
    ...contextLines,
  ].join(' ');

  const sanitizedTurns = params.messages
    .filter((m) => (m.role === 'user' || m.role === 'assistant') && typeof m.text === 'string' && m.text.trim())
    .slice(-10);

  if (sanitizedTurns.length === 0 || sanitizedTurns[sanitizedTurns.length - 1].role !== 'user') {
    throw new Error('INVALID_CHAT_MESSAGES');
  }

  const transcriptSteps = sanitizedTurns.map((m) =>
    m.role === 'user'
      ? {
          type: 'user_input' as const,
          content: [{ type: 'text' as const, text: m.text.trim().slice(0, 1000) }],
        }
      : {
          type: 'model_output' as const,
          content: [{ type: 'text' as const, text: m.text.trim().slice(0, 1500) }],
        },
  );

  const stream = await ai.interactions.create({
    model: MODEL_NAME,
    system_instruction: systemInstruction,
    input: transcriptSteps,
    generation_config: {
      thinking_level: 'minimal',
    },
    stream: true,
    store: false,
  });

  for await (const event of stream) {
    if (event.event_type === 'step.delta' && event.delta.type === 'text' && event.delta.text) {
      yield event.delta.text;
    }
  }
}

