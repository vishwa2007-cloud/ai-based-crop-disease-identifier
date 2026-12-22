import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  addFarmerHistoryRecord,
  deleteFarmerHistoryRecord,
  findFarmerHistoryRecord,
  getAuthenticatedFarmer,
  getFarmerHistory,
  isValidFarmerName,
  isValidMobile,
  issueSessionToken,
  normalizeMobile,
  updateFarmerHistoryRecord,
  upsertFarmer,
} from './server/auth.ts';
import { DISEASE_CATALOG, VERIFIED_EXPERT_RESOURCES } from './server/diseaseCatalog.ts';
import {
  analyzeCropLeaf,
  chatWithFarmAssistant,
  compareCropRecovery,
  isGeminiConfigured,
  streamFarmAssistantChat,
} from './server/gemini.ts';
import type { GrowthStage, HistoryRecord, LanguageCode, MoistureCondition } from './src/types.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const VALID_LANGS: LanguageCode[] = ['ta', 'en', 'te', 'kn', 'ml', 'hi'];
const VALID_STAGES: GrowthStage[] = ['seedling', 'vegetative', 'flowering', 'fruiting', 'harvest'];
const VALID_MOISTURE: MoistureCondition[] = ['dry', 'normal', 'humid', 'recentRain'];

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '50mb' }));

// Health endpoint
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    ok: true,
    service: 'Paiyir Mozhi API',
    visionReady: isGeminiConfigured(),
    supportedReferenceClasses: DISEASE_CATALOG.length,
    anyCropSupported: true,
  });
});

// Farmer login with Name + Mobile Number
app.post('/api/auth/login', (req: Request, res: Response) => {
  const { name, mobile, district } = req.body ?? {};
  if (typeof name !== 'string' || !isValidFarmerName(name)) {
    res.status(400).json({ error: 'Please enter a valid name (2–80 characters).' });
    return;
  }
  if (typeof mobile !== 'string') {
    res.status(400).json({ error: 'Please enter a valid mobile number.' });
    return;
  }
  const digits = normalizeMobile(mobile);
  if (!isValidMobile(digits)) {
    res.status(400).json({ error: 'Please enter a valid 10-digit mobile number.' });
    return;
  }

  const farmer = upsertFarmer(name, digits, typeof district === 'string' ? district : undefined);
  const token = issueSessionToken(farmer);
  res.json({ farmer, token });
});

app.get('/api/auth/me', (req: Request, res: Response) => {
  const farmer = getAuthenticatedFarmer(req);
  if (!farmer) {
    res.status(401).json({ error: 'Not signed in.' });
    return;
  }
  res.json({ farmer });
});

app.post('/api/auth/logout', (_req: Request, res: Response) => {
  res.json({ ok: true });
});

// Supported 15-class reference library
app.get('/api/diseases', (req: Request, res: Response) => {
  const crop = typeof req.query.crop === 'string' ? req.query.crop.toLowerCase() : '';
  const items =
    crop && crop !== 'all'
      ? DISEASE_CATALOG.filter((item) => item.cropKey === crop)
      : DISEASE_CATALOG;
  res.json({ diseases: items });
});

// Verified official agricultural expert & extension resources
app.get('/api/experts', (req: Request, res: Response) => {
  const category = typeof req.query.category === 'string' ? req.query.category : '';
  const query = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';

  let items = VERIFIED_EXPERT_RESOURCES;
  if (category && category !== 'all') {
    items = items.filter((item) => item.category === category);
  }
  if (query) {
    items = items.filter((item) => {
      const hay = [
        item.nameEn,
        item.nameTa,
        item.organizationEn,
        item.organizationTa,
        item.regionEn,
        item.regionTa,
        item.descriptionEn,
        item.descriptionTa,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(query);
    });
  }
  res.json({ experts: items });
});

// Real AI disease prediction across ANY crop
app.post('/api/predict', async (req: Request, res: Response) => {
  const { imageDataUrl, language, cropHint, growthStage, moisture, plotLabel, parentRecordId } =
    req.body ?? {};

  if (typeof imageDataUrl !== 'string' || !imageDataUrl.startsWith('data:image/')) {
    res.status(400).json({ error: 'Please upload a valid JPG or PNG crop leaf image.' });
    return;
  }

  const safeLanguage: LanguageCode = VALID_LANGS.includes(language) ? language : 'ta';
  const safeStage = VALID_STAGES.includes(growthStage) ? growthStage : undefined;
  const safeMoisture = VALID_MOISTURE.includes(moisture) ? moisture : undefined;
  const safeCropHint = typeof cropHint === 'string' ? cropHint.slice(0, 60) : undefined;
  const safePlotLabel = typeof plotLabel === 'string' ? plotLabel.slice(0, 60) : undefined;

  try {
    const diagnosis = await analyzeCropLeaf({
      imageDataUrl,
      language: safeLanguage,
      cropHint: safeCropHint,
      growthStage: safeStage,
      moisture: safeMoisture,
      plotLabel: safePlotLabel,
    });

    const farmer = getAuthenticatedFarmer(req);
    let comparison = null;

    if (farmer && typeof parentRecordId === 'string' && parentRecordId.trim()) {
      const previous = findFarmerHistoryRecord(farmer.id, parentRecordId.trim());
      if (previous) {
        try {
          comparison = await compareCropRecovery({
            previousDiagnosis: previous.diagnosis,
            previousDate: previous.createdAt,
            currentImageDataUrl: imageDataUrl,
            currentDiagnosis: diagnosis,
            language: safeLanguage,
          });
        } catch (cmpErr) {
          console.error('Recovery comparison failed:', cmpErr);
        }
      }
    }

    const record: HistoryRecord = {
      id: diagnosis.id,
      farmerId: farmer?.id,
      imageDataUrl,
      diagnosis,
      comparison,
      parentRecordId: typeof parentRecordId === 'string' ? parentRecordId : null,
      saved: false,
      createdAt: diagnosis.analyzedAt,
    };

    if (farmer) {
      addFarmerHistoryRecord(farmer.id, record);
    }

    res.json({ diagnosis, comparison, recordId: record.id });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'UNKNOWN_ERROR';
    console.error('Prediction error:', message);

    if (message === 'INVALID_IMAGE_DATA') {
      res.status(400).json({ error: 'Please upload a valid image file.' });
      return;
    }
    if (message === 'GEMINI_API_KEY_MISSING') {
      res.status(503).json({
        error: 'AI analysis service is not configured yet. Please check GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }
    res.status(502).json({
      error: 'Unable to analyze this photo right now. Please try again with a clearer image.',
    });
  }
});

// Authenticated farmer prediction history
app.get('/api/history', (req: Request, res: Response) => {
  const farmer = getAuthenticatedFarmer(req);
  if (!farmer) {
    res.status(401).json({ error: 'Please sign in with your name and mobile number to view your history.' });
    return;
  }
  res.json({ history: getFarmerHistory(farmer.id) });
});

app.patch('/api/history/:id', (req: Request, res: Response) => {
  const farmer = getAuthenticatedFarmer(req);
  if (!farmer) {
    res.status(401).json({ error: 'Please sign in first.' });
    return;
  }
  const id = String(req.params.id ?? '');
  const updated = updateFarmerHistoryRecord(farmer.id, id, {
    saved: typeof req.body?.saved === 'boolean' ? req.body.saved : undefined,
    notes: typeof req.body?.notes === 'string' ? req.body.notes : undefined,
  });
  if (!updated) {
    res.status(404).json({ error: 'Record not found.' });
    return;
  }
  res.json({ record: updated });
});

app.delete('/api/history/:id', (req: Request, res: Response) => {
  const farmer = getAuthenticatedFarmer(req);
  if (!farmer) {
    res.status(401).json({ error: 'Please sign in first.' });
    return;
  }
  const id = String(req.params.id ?? '');
  const removed = deleteFarmerHistoryRecord(farmer.id, id);
  if (!removed) {
    res.status(404).json({ error: 'Record not found.' });
    return;
  }
  res.json({ ok: true });
});

// Multilingual speaking & chatting AI farm assistant
app.post('/api/assistant/chat', async (req: Request, res: Response) => {
  const { messages, language, diagnosisContext } = req.body ?? {};

  if (!Array.isArray(messages) || messages.length === 0) {
    res.status(400).json({ error: 'Please send a question to the assistant.' });
    return;
  }

  const cleanMessages = messages
    .filter(
      (item): item is { role: 'user' | 'assistant'; text: string } =>
        Boolean(item) &&
        (item.role === 'user' || item.role === 'assistant') &&
        typeof item.text === 'string' &&
        item.text.trim().length > 0,
    )
    .slice(-12)
    .map((item) => ({
      role: item.role,
      text: item.text.trim().slice(0, 1000),
    }));

  if (cleanMessages.length === 0 || cleanMessages[cleanMessages.length - 1].role !== 'user') {
    res.status(400).json({ error: 'Please enter a valid message.' });
    return;
  }

  const safeLanguage: LanguageCode = VALID_LANGS.includes(language) ? language : 'ta';
  const farmer = getAuthenticatedFarmer(req);

  const safeDiagnosisContext =
    diagnosisContext &&
    typeof diagnosisContext.cropName === 'string' &&
    typeof diagnosisContext.diseaseName === 'string'
      ? {
          cropName: diagnosisContext.cropName.slice(0, 80),
          diseaseName: diagnosisContext.diseaseName.slice(0, 120),
          confidence: Number.isFinite(Number(diagnosisContext.confidence))
            ? Math.max(0, Math.min(100, Math.round(Number(diagnosisContext.confidence))))
            : 0,
          severity:
            typeof diagnosisContext.severity === 'string'
              ? diagnosisContext.severity.slice(0, 30)
              : 'unknown',
          overview:
            typeof diagnosisContext.overview === 'string'
              ? diagnosisContext.overview.slice(0, 400)
              : '',
        }
      : null;

  try {
    const reply = await chatWithFarmAssistant({
      messages: cleanMessages,
      language: safeLanguage,
      farmerName: farmer?.name,
      diagnosisContext: safeDiagnosisContext,
    });
    res.json({ reply });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'UNKNOWN_ERROR';
    console.error('Assistant chat error:', message);
    if (message === 'GEMINI_API_KEY_MISSING') {
      res.status(503).json({
        error: 'AI assistant is not configured yet. Please check GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }
    res.status(502).json({
      error: 'Unable to respond right now. Please try asking again.',
    });
  }
});

// Fast SSE streaming endpoint for real-time voice/chat replies
app.post('/api/assistant/chat/stream', async (req: Request, res: Response) => {
  const { messages, language, diagnosisContext } = req.body ?? {};

  if (!Array.isArray(messages) || messages.length === 0) {
    res.status(400).json({ error: 'Please send a question to the assistant.' });
    return;
  }

  const cleanMessages = messages
    .filter(
      (item): item is { role: 'user' | 'assistant'; text: string } =>
        Boolean(item) &&
        (item.role === 'user' || item.role === 'assistant') &&
        typeof item.text === 'string' &&
        item.text.trim().length > 0,
    )
    .slice(-10)
    .map((item) => ({
      role: item.role,
      text: item.text.trim().slice(0, 1000),
    }));

  if (cleanMessages.length === 0 || cleanMessages[cleanMessages.length - 1].role !== 'user') {
    res.status(400).json({ error: 'Please enter a valid message.' });
    return;
  }

  const safeLanguage: LanguageCode = VALID_LANGS.includes(language) ? language : 'ta';
  const farmer = getAuthenticatedFarmer(req);

  const safeDiagnosisContext =
    diagnosisContext &&
    typeof diagnosisContext.cropName === 'string' &&
    typeof diagnosisContext.diseaseName === 'string'
      ? {
          cropName: diagnosisContext.cropName.slice(0, 80),
          diseaseName: diagnosisContext.diseaseName.slice(0, 120),
          confidence: Number.isFinite(Number(diagnosisContext.confidence))
            ? Math.max(0, Math.min(100, Math.round(Number(diagnosisContext.confidence))))
            : 0,
          severity:
            typeof diagnosisContext.severity === 'string'
              ? diagnosisContext.severity.slice(0, 30)
              : 'unknown',
          overview:
            typeof diagnosisContext.overview === 'string'
              ? diagnosisContext.overview.slice(0, 400)
              : '',
        }
      : null;

  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();

  let closed = false;
  req.on('close', () => {
    closed = true;
  });

  try {
    for await (const delta of streamFarmAssistantChat({
      messages: cleanMessages,
      language: safeLanguage,
      farmerName: farmer?.name,
      diagnosisContext: safeDiagnosisContext,
    })) {
      if (closed) break;
      res.write(`data: ${JSON.stringify({ delta })}\n\n`);
    }
    if (!closed) {
      res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
      res.end();
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : 'UNKNOWN_ERROR';
    console.error('Assistant stream error:', message);
    if (!closed) {
      const userMessage =
        message === 'GEMINI_API_KEY_MISSING'
          ? 'AI assistant is not configured yet. Please check GEMINI_API_KEY in Settings > Secrets.'
          : 'Unable to respond right now. Please try asking again.';
      res.write(`data: ${JSON.stringify({ error: userMessage })}\n\n`);
      res.end();
    }
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Paiyir Mozhi server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
