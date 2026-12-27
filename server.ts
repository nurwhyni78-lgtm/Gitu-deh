import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '1mb' }));

const PORT = Number(process.env.PORT || 3000);
const MODEL_NAME = 'gemini-helium';

function hasConfiguredApiKey(): boolean {
  const key = process.env.GEMINI_API_KEY;
  return Boolean(key && key.trim().length > 0 && key !== 'MY_GEMINI_API_KEY');
}

function getAiClient() {
  return new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

app.get('/api/chat/status', (_req, res) => {
  res.json({ configured: hasConfiguredApiKey() });
});

app.post('/api/chat', async (req, res) => {
  const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
  const systemInstruction =
    typeof req.body?.systemInstruction === 'string' ? req.body.systemInstruction.trim() : '';
  const history = Array.isArray(req.body?.history) ? req.body.history : [];

  if (!message) {
    res.status(400).json({ error: 'Pesan pertanyaan tidak boleh kosong.' });
    return;
  }

  // Jika GEMINI_API_KEY belum diisi, beri tahu klien agar menggunakan mode simulasi profil berbasis kata kunci
  if (!hasConfiguredApiKey()) {
    res.json({
      mode: 'local',
      configured: false,
      reply: null,
    });
    return;
  }

  try {
    const ai = getAiClient();

    const formattedHistory = history
      .filter(
        (item: { role?: string; text?: string }) =>
          (item?.role === 'user' || item?.role === 'assistant') && typeof item?.text === 'string'
      )
      .slice(-6)
      .map((item: { role: string; text: string }) => {
        const speaker = item.role === 'user' ? 'Pengunjung' : 'Asisten';
        return `${speaker}: ${item.text}`;
      })
      .join('\n');

    const inputPrompt = formattedHistory
      ? `Riwayat percakapan singkat:\n${formattedHistory}\n\nPertanyaan terbaru pengunjung: ${message}`
      : message;

    const interaction = await ai.interactions.create({
      model: MODEL_NAME,
      input: inputPrompt,
      system_instruction: systemInstruction || undefined,
      generation_config: {
        thinking_level: 'low',
      },
      store: false,
    });

    const replyText = interaction.output_text?.trim();
    if (!replyText) {
      res.status(502).json({
        error: 'Asisten AI tidak mengembalikan teks jawaban. Silakan coba beberapa saat lagi.',
      });
      return;
    }

    res.json({
      mode: 'gemini',
      configured: true,
      reply: replyText,
    });
  } catch (err: unknown) {
    const errorObj = err as { status?: number; message?: string };
    const status = typeof errorObj?.status === 'number' ? errorObj.status : 500;
    const rawMessage = errorObj?.message || 'Terjadi kesalahan saat menghubungi layanan AI.';

    if (status === 400 || status === 403 || /API_KEY_INVALID|PERMISSION_DENIED/i.test(rawMessage)) {
      res.status(status === 403 ? 403 : 400).json({
        error:
          'API Key Gemini tidak valid atau belum memiliki izin. Periksa konfigurasi di panel Settings > Secrets.',
      });
      return;
    }

    if (status === 429 || /RESOURCE_EXHAUSTED/i.test(rawMessage)) {
      res.status(429).json({
        error:
          'Batas kuota permintaan AI sedang tercapai. Silakan tunggu sebentar atau periksa kuota di panel Settings > Secrets.',
      });
      return;
    }

    res.status(status >= 400 && status < 600 ? status : 500).json({
      error: rawMessage,
    });
  }
});

async function startServer() {
  const { default: fs } = await import('fs');
  const assetsDir = path.resolve(__dirname, 'public', 'assets', 'aistudio');

  // Pastikan file PDF tanpa ekstensi di /assets/aistudio/ dibuka inline sebagai PDF
  app.use('/assets/aistudio', (req, res, next) => {
    const fileName = path.basename(decodeURIComponent(req.path));
    if (!fileName || fileName === '.' || fileName === '..') {
      next();
      return;
    }
    const candidate = path.resolve(assetsDir, fileName);
    if (!candidate.startsWith(assetsDir + path.sep) || !fs.existsSync(candidate)) {
      next();
      return;
    }
    try {
      const fd = fs.openSync(candidate, 'r');
      const header = Buffer.alloc(5);
      fs.readSync(fd, header, 0, 5, 0);
      fs.closeSync(fd);
      if (header.toString('ascii') === '%PDF-') {
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `inline; filename="${fileName.replace(/\.pdf$/i, '')}.pdf"`);
        res.sendFile(candidate);
        return;
      }
    } catch {
      // Lanjutkan ke static handler default
    }
    next();
  });

  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
