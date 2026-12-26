import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, Bot, Loader2, Pencil, RotateCcw, Send, User } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import {
  buildAiSystemInstruction,
  generateLocalProfileReplyFromData,
} from '../utils/portfolioHelpers';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { GlassModal } from '../components/GlassModal';

interface AssistantPageProps {
  score: number;
  streak: number;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  source?: 'gemini' | 'local';
}

export function AssistantPage({ score, streak }: AssistantPageProps) {
  const { data, editMode, updateAiSettings } = usePortfolio();
  const { profile, suggestedPrompts, customAiNote } = data;

  const welcomeMessage = useMemo<ChatMessage>(
    () => ({
      id: 'welcome',
      role: 'assistant',
      text: `Halo! Pilih kategori pertanyaan atau ketik topik seputar beasiswa, magang mengajar, kegiatan relawan, dan riset matematika ${profile.name}.`,
    }),
    [profile.name]
  );

  const liveSystemInstruction = useMemo(() => buildAiSystemInstruction(data), [data]);

  const [messages, setMessages] = useState<ChatMessage[]>([welcomeMessage]);
  const [input, setInput] = useState('');
  const [quickTopic, setQuickTopic] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [geminiConfigured, setGeminiConfigured] = useState<boolean | null>(null);

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [draftPromptsText, setDraftPromptsText] = useState('');
  const [draftAiNote, setDraftAiNote] = useState('');

  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages((prev) =>
      prev.length === 1 && prev[0].id === 'welcome' ? [welcomeMessage] : prev
    );
  }, [welcomeMessage]);

  useEffect(() => {
    let active = true;
    fetch('/api/chat/status')
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (active && json && typeof json.configured === 'boolean') {
          setGeminiConfigured(json.configured);
        }
      })
      .catch(() => {
        if (active) setGeminiConfigured(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isLoading]);

  const openAiSettings = () => {
    setDraftPromptsText(suggestedPrompts.join('\n'));
    setDraftAiNote(customAiNote);
    setSettingsOpen(true);
  };

  const handleSaveAiSettings = (event: React.FormEvent) => {
    event.preventDefault();
    const cleanedPrompts = draftPromptsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    updateAiSettings(cleanedPrompts, draftAiNote);
    setSettingsOpen(false);
  };

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    setErrorBanner(null);
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextHistory = [...messages, userMessage];
    setMessages(nextHistory);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          systemInstruction: liveSystemInstruction,
          history: nextHistory
            .filter((m) => m.id !== 'welcome')
            .map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      const isStaticNoBackend =
        response.status === 404 ||
        response.status === 405 ||
        !contentType.includes('application/json');

      if (isStaticNoBackend) {
        setGeminiConfigured(false);
        const simulatedReply = generateLocalProfileReplyFromData(trimmed, data);
        setMessages((prev) => [
          ...prev,
          {
            id: `ai-${Date.now()}`,
            role: 'assistant',
            text: simulatedReply,
            source: 'local',
          },
        ]);
        return;
      }

      const resData = await response.json();

      if (!response.ok) {
        setErrorBanner(
          resData?.error || 'Tidak dapat menghubungi layanan AI saat ini. Silakan coba lagi.'
        );
        return;
      }

      if (resData?.mode === 'local' || !resData?.reply) {
        setGeminiConfigured(false);
        const simulatedReply = generateLocalProfileReplyFromData(trimmed, data);
        setMessages((prev) => [
          ...prev,
          {
            id: `ai-${Date.now()}`,
            role: 'assistant',
            text: simulatedReply,
            source: 'local',
          },
        ]);
      } else {
        setGeminiConfigured(true);
        setMessages((prev) => [
          ...prev,
          {
            id: `ai-${Date.now()}`,
            role: 'assistant',
            text: String(resData.reply),
            source: 'gemini',
          },
        ]);
      }
    } catch {
      setGeminiConfigured(false);
      const simulatedReply = generateLocalProfileReplyFromData(trimmed, data);
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          role: 'assistant',
          text: simulatedReply,
          source: 'local',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    sendMessage(input);
  };

  const handleSelectQuickTopic = (value: string) => {
    setQuickTopic(value);
    if (value) {
      sendMessage(value);
    }
  };

  const handleResetChat = () => {
    setMessages([welcomeMessage]);
    setErrorBanner(null);
    setInput('');
    setQuickTopic('');
  };

  return (
    <div className="page-enter space-y-6">
      <PageHeroBanner
        pageNumber="04"
        title="AI PROFILE ASSISTANT"
        subtitle="TANYA JAWAB PORTOFOLIO & RISET"
        stickerLabel={geminiConfigured ? 'GEMINI AI' : 'SIMULASI AI'}
        score={score}
        streak={streak}
      />

      <section className="glass-card flex min-h-[520px] flex-col overflow-hidden rounded-3xl">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 bg-white/55 px-5 py-4 dark:border-white/10 dark:bg-white/[0.03] sm:flex-row sm:items-center sm:px-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="text-sm font-extrabold uppercase tracking-wide text-slate-900 dark:text-white">
              AI Profile Assistant
            </h2>
            {geminiConfigured !== null && (
              <span
                className={`whitespace-nowrap rounded-full px-3 py-0.5 font-mono text-[11px] font-bold ${
                  geminiConfigured
                    ? 'bg-[#BEF264] text-[#1A2E05]'
                    : 'bg-[#E9D5FF] text-[#3B0764]'
                }`}
              >
                {geminiConfigured ? 'Gemini AI Aktif' : 'Simulasi Interaktif'}
              </span>
            )}
            {editMode && (
              <button
                type="button"
                onClick={openAiSettings}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#BEF264] px-3 py-0.5 text-[11px] font-bold text-[#1A2E05]"
              >
                <Pencil className="h-3 w-3" />
                <span>Edit Prompt & Catatan AI</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Topik cepat"
              value={quickTopic}
              disabled={isLoading}
              onChange={(e) => handleSelectQuickTopic(e.target.value)}
              className="min-h-[38px] max-w-[260px] rounded-full border border-slate-200/90 bg-white/95 px-4 py-1.5 text-xs font-semibold text-slate-800 dark:border-white/15 dark:bg-[#1C202A] dark:text-slate-200"
            >
              <option value="">Ringkasan profil & IPK...</option>
              {suggestedPrompts.map((prompt) => (
                <option key={prompt} value={prompt}>
                  {prompt}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={handleResetChat}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-200/90 bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-white dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:bg-white/[0.12]"
            >
              <RotateCcw className="h-3.5 w-3.5 shrink-0" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-5 sm:p-6">
          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={msg.id}
                className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl ${
                    isUser
                      ? 'bg-[#BEF264] text-[#1A2E05]'
                      : 'bg-[#E9D5FF] text-[#3B0764]'
                  }`}
                >
                  {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </div>

                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed sm:max-w-[75%] ${
                    isUser
                      ? 'border border-[#84CC16]/60 bg-[#BEF264]/35 font-medium text-[#1A2E05] dark:border-[#BEF264]/40 dark:bg-[#BEF264]/20 dark:text-[#ECFCCB]'
                      : 'border border-slate-200/80 bg-white/90 text-slate-800 shadow-sm dark:border-white/10 dark:bg-[#13161E]/85 dark:text-slate-200 dark:shadow-none'
                  }`}
                >
                  {!isUser && (
                    <p className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                      AI · Profil {profile.shortName}
                    </p>
                  )}
                  <p className="whitespace-pre-line">{msg.text}</p>
                  {msg.source === 'local' && (
                    <p className="mt-2 border-t border-slate-200/80 pt-1.5 font-mono text-[10px] text-slate-500 dark:border-white/10">
                      Dijawab dari data profil terkini
                    </p>
                  )}
                </div>
              </div>
            );
          })}

          {isLoading && (
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-[#E9D5FF] text-[#3B0764]">
                <Bot className="h-4 w-4" />
              </div>
              <div className="inline-flex items-center gap-2 rounded-2xl border border-slate-200/80 bg-white/90 px-4 py-3 text-sm text-slate-600 dark:border-white/10 dark:bg-[#13161E]/85 dark:text-slate-300">
                <Loader2 className="h-4 w-4 animate-spin text-[#65A30D] dark:text-[#BEF264]" />
                <span>Menyiapkan jawaban...</span>
              </div>
            </div>
          )}

          {errorBanner && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900 dark:border-rose-400/40 dark:bg-rose-500/12 dark:text-rose-100"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
              <div className="flex-1">
                <p className="font-semibold">Gagal memproses pesan</p>
                <p className="mt-0.5 text-xs leading-relaxed text-rose-800 dark:text-rose-200">{errorBanner}</p>
              </div>
            </div>
          )}

          <div ref={endRef} />
        </div>

        <div className="space-y-3 border-t border-slate-200/80 bg-white/60 p-4 dark:border-white/10 dark:bg-white/[0.03] sm:p-5">
          <div className="flex flex-wrap gap-2">
            {suggestedPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                disabled={isLoading}
                onClick={() => sendMessage(prompt)}
                className="cursor-pointer rounded-full border border-slate-200/90 bg-white/90 px-3.5 py-1.5 text-left text-xs font-semibold text-slate-700 transition-colors hover:border-[#84CC16] hover:bg-[#BEF264]/25 hover:text-[#1A2E05] disabled:opacity-50 dark:border-white/12 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:border-[#BEF264]/60 dark:hover:bg-[#BEF264]/15 dark:hover:text-white"
              >
                {prompt}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex items-center gap-2.5">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
              placeholder={`Tanya asisten tentang ${profile.shortName}...`}
              className="min-h-[46px] flex-1 rounded-full border border-slate-300 bg-white/95 px-5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#BAE6FD] disabled:opacity-60 dark:border-white/15 dark:bg-white/[0.06] dark:text-white dark:placeholder:text-slate-400 dark:focus:border-[#BAE6FD]"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label="Kirim pertanyaan"
              className="inline-flex min-h-[46px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-[#BAE6FD] px-5 py-2.5 text-sm font-bold text-[#0F172A] hover:bg-[#93DBFD] disabled:opacity-50"
            >
              <Send className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">Kirim</span>
            </button>
          </form>
        </div>
      </section>

      <GlassModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        title="Edit Prompt Cepat & Pengetahuan Tambahan AI"
        subtitle="Pengetahuan profil, IPK, pengalaman, dan karya otomatis tersinkronisasi dari data editanmu"
      >
        <form onSubmit={handleSaveAiSettings} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">
              Pertanyaan Cepat (1 pertanyaan per baris)
            </label>
            <textarea
              rows={5}
              value={draftPromptsText}
              onChange={(e) => setDraftPromptsText(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#84CC16] focus:outline-none focus:ring-2 focus:ring-[#BEF264]/40 dark:border-white/15 dark:bg-white/[0.05] dark:text-white"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">
              Catatan Tambahan untuk Asisten AI (opsional)
            </label>
            <textarea
              rows={4}
              value={draftAiNote}
              onChange={(e) => setDraftAiNote(e.target.value)}
              placeholder="Contoh: Fokus tujuan beasiswa 2026 adalah S2 Pendidikan Matematika dan riset gamifikasi numerasi..."
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#84CC16] focus:outline-none focus:ring-2 focus:ring-[#BEF264]/40 dark:border-white/15 dark:bg-white/[0.05] dark:text-white"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setSettingsOpen(false)} className="cursor-pointer rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold dark:border-white/15">Batal</button>
            <button type="submit" className="cursor-pointer rounded-full bg-[#BEF264] px-5 py-2 text-xs font-bold text-[#1A2E05]">Simpan</button>
          </div>
        </form>
      </GlassModal>
    </div>
  );
}
