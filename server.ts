import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = 'gemini-4-hydrogen';

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function cleanString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function handleGeminiError(err: unknown, res: express.Response) {
  const msg = err instanceof Error ? err.message : 'Unexpected AI service error.';
  const lower = msg.toLowerCase();
  if (lower.includes('403') || lower.includes('permission_denied') || lower.includes('api_key_invalid')) {
    res.status(403).json({
      error:
        'AI request was rejected because the Gemini API key is missing or invalid. Check Settings > Secrets.',
    });
    return;
  }
  if (lower.includes('429') || lower.includes('resource_exhausted')) {
    res.status(429).json({
      error: 'AI rate limit reached right now. Please wait a moment and try again.',
    });
    return;
  }
  res.status(500).json({ error: msg });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // 1. Generate a complete Grade 7 custom lesson from any topic or pasted notes
  app.post('/api/ai/generate-lesson', async (req, res) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'Gemini AI is not configured yet (GEMINI_API_KEY missing). Check Settings > Secrets, or create your custom lesson manually below.',
      });
      return;
    }

    const topic = cleanString(req.body?.topic, 300);
    const subjectName = cleanString(req.body?.subjectName, 80) || 'General Study';
    const difficulty = cleanString(req.body?.difficulty, 40) || 'grade-level';
    const notes = cleanString(req.body?.notes, 4000);

    if (!topic) {
      res.status(400).json({ error: 'Please enter a topic you would like to study.' });
      return;
    }

    try {
      const prompt = [
        `Create a clear, encouraging Grade 7 study lesson for a student using "Marie’s Study Plan".`,
        `Subject area: ${subjectName}`,
        `Topic: ${topic}`,
        `Target difficulty: ${difficulty}`,
        notes ? `Student notes / source points to include:\n${notes}` : '',
        `Requirements:`,
        `- Keep language friendly, accurate, and age-appropriate for Grade 7.`,
        `- Include 2 to 3 clear learning objectives, 3 to 4 key vocabulary terms, 2 focused explanation sections, an optional worked example if the topic benefits from step-by-step solving (e.g., math, science, coding, grammar), and 1 fair review check multiple-choice question with 4 options (no trick questions).`,
        `- If the topic involves swimming or physical sports, emphasize warm-ups and adult/lifeguard supervision. If it involves online tools, remind the student never to share personal info.`,
      ]
        .filter(Boolean)
        .join('\n\n');

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction:
            'You are a warm, knowledgeable Grade 7 tutor helping Marie create custom study lessons on any topic she wants to explore. Output valid JSON matching the schema.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              summary: { type: Type.STRING },
              estimatedMinutes: { type: Type.INTEGER },
              learningObjectives: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              keyVocabulary: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    term: { type: Type.STRING },
                    definition: { type: Type.STRING },
                    pronunciationHint: { type: Type.STRING },
                  },
                  required: ['term', 'definition'],
                },
              },
              sections: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    heading: { type: Type.STRING },
                    paragraphs: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    calloutTitle: { type: Type.STRING },
                    calloutBody: { type: Type.STRING },
                  },
                  required: ['heading', 'paragraphs'],
                },
              },
              workedExample: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  problem: { type: Type.STRING },
                  steps: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                  finalAnswer: { type: Type.STRING },
                },
              },
              reviewCheck: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  options: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                  correctIndex: { type: Type.INTEGER },
                  explanation: { type: Type.STRING },
                },
                required: ['question', 'options', 'correctIndex', 'explanation'],
              },
            },
            required: [
              'title',
              'summary',
              'estimatedMinutes',
              'learningObjectives',
              'keyVocabulary',
              'sections',
              'reviewCheck',
            ],
          },
        },
      });

      const raw = (response.text ?? '{}').trim();
      const parsed = JSON.parse(raw);
      res.json({ lesson: parsed });
    } catch (err) {
      handleGeminiError(err, res);
    }
  });

  // 2. Generate custom flashcards and quiz questions from any lesson or topic
  app.post('/api/ai/generate-study-pack', async (req, res) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'Gemini AI is not configured yet (GEMINI_API_KEY missing). Check Settings > Secrets.',
      });
      return;
    }

    const topic = cleanString(req.body?.topic, 300);
    const content = cleanString(req.body?.content, 5000);
    const subjectName = cleanString(req.body?.subjectName, 80) || 'General Study';

    if (!topic && !content) {
      res.status(400).json({ error: 'Please provide a topic or lesson notes to generate study cards and questions.' });
      return;
    }

    try {
      const prompt = [
        `Based on the following Grade 7 study material in ${subjectName}, generate 4 active-recall flashcards and 3 fair quiz questions (a mix of multiple-choice and true/false).`,
        topic ? `Topic: ${topic}` : '',
        content ? `Lesson content / notes:\n${content}` : '',
        `Rules: avoid trick questions, provide concise explanations, and keep correctIndex 0-based for multiple-choice questions.`,
      ]
        .filter(Boolean)
        .join('\n\n');

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction:
            'You create Grade 7 flashcards and fair practice questions. Return clean JSON matching the schema.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              flashcards: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    front: { type: Type.STRING },
                    back: { type: Type.STRING },
                    hint: { type: Type.STRING },
                  },
                  required: ['front', 'back'],
                },
              },
              questions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    type: { type: Type.STRING },
                    topicLabel: { type: Type.STRING },
                    prompt: { type: Type.STRING },
                    options: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    correctIndex: { type: Type.INTEGER },
                    correctBoolean: { type: Type.BOOLEAN },
                    explanation: { type: Type.STRING },
                  },
                  required: ['type', 'topicLabel', 'prompt', 'explanation'],
                },
              },
            },
            required: ['flashcards', 'questions'],
          },
        },
      });

      const raw = (response.text ?? '{}').trim();
      const parsed = JSON.parse(raw);
      res.json(parsed);
    } catch (err) {
      handleGeminiError(err, res);
    }
  });

  // 3. Context-aware Study Coach (explain simpler, extra examples, brainstorm, Q&A)
  app.post('/api/ai/tutor-chat', async (req, res) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'Gemini AI is not configured yet (GEMINI_API_KEY missing). Check Settings > Secrets.',
      });
      return;
    }

    const question = cleanString(req.body?.question, 2000);
    const contextTitle = cleanString(req.body?.contextTitle, 200);
    const contextText = cleanString(req.body?.contextText, 4000);
    const history = Array.isArray(req.body?.history) ? req.body.history.slice(-8) : [];

    if (!question) {
      res.status(400).json({ error: 'Please type a question for your Study Coach.' });
      return;
    }

    try {
      const historyLines = history
        .map((m: { role?: unknown; text?: unknown }) => {
          const role = m?.role === 'coach' ? 'Study Coach' : 'Marie';
          const txt = cleanString(m?.text, 1000);
          return txt ? `${role}: ${txt}` : '';
        })
        .filter(Boolean)
        .join('\n');

      const prompt = [
        contextTitle ? `Current study context: ${contextTitle}` : '',
        contextText ? `Reference notes:\n${contextText}` : '',
        historyLines ? `Recent conversation:\n${historyLines}` : '',
        `Marie asks: ${question}`,
      ]
        .filter(Boolean)
        .join('\n\n');

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction:
            'You are a friendly, encouraging Grade 7 Study Coach inside Marie’s Study Plan. Give clear, concise, step-by-step explanations tailored to middle schoolers. Encourage active thinking rather than just handing over answers without explanation. Keep responses under ~220 words unless asked for a deeper walkthrough. Never ask for personal information.',
        },
      });

      res.json({ reply: (response.text ?? '').trim() });
    } catch (err) {
      handleGeminiError(err, res);
    }
  });

  // Mount Vite middleware in dev, or serve static dist in production
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Marie’s Study Plan server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
