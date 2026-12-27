import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  ExternalLink,
  Info,
  Pencil,
  Plus,
  RotateCcw,
  Shuffle,
  Trash2,
  Trophy,
  XCircle,
} from 'lucide-react';
import {
  GameCoverStyle,
  MathGameItem,
  QuizQuestion,
} from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';
import { readImageFileAsDataUrl } from '../utils/portfolioHelpers';
import { GameCoverVisual } from '../components/MathVisuals';
import { GlassModal } from '../components/GlassModal';
import { PageHeroBanner } from '../components/PageHeroBanner';

interface MathLabPageProps {
  score: number;
  streak: number;
  onScoreChange: (score: number, streak: number) => void;
}

type QuizTopicFilter = 'Semua' | QuizQuestion['topic'];

const QUIZ_TOPICS: QuizTopicFilter[] = ['Semua', 'Aljabar', 'Geometri', 'Kalkulus', 'Peluang'];

function createEmptyGame(): MathGameItem {
  return {
    id: `game-${Date.now()}`,
    title: '',
    topic: '',
    level: 'SMP / SMA',
    summary: '',
    coverStyle: 'geometry',
    coverImage: '',
    playUrl: 'https://www.geogebra.org',
    platform: 'GeoGebra / Web App',
    mechanics: [],
    rules: [],
    learningObjectives: [],
    techStack: [],
  };
}

function createEmptyQuestion(): QuizQuestion {
  return {
    id: `q-${Date.now()}`,
    topic: 'Aljabar',
    difficulty: 'Dasar',
    type: 'numeric',
    prompt: '',
    formula: '',
    options: ['', '', '', ''],
    correctAnswer: '',
    explanation: '',
    placeholder: 'Masukkan angka...',
  };
}

export function MathLabPage({ score, streak, onScoreChange }: MathLabPageProps) {
  const {
    data,
    editMode,
    upsertMathGame,
    deleteMathGame,
    upsertQuizQuestion,
    deleteQuizQuestion,
  } = usePortfolio();

  const allGames = data.mathGames;
  const quizQuestions = data.quizQuestions;

  const [selectedGame, setSelectedGame] = useState<MathGameItem | null>(null);
  const [gameEditor, setGameEditor] = useState<MathGameItem | null>(null);
  const [gameMechanicsText, setGameMechanicsText] = useState('');
  const [gameRulesText, setGameRulesText] = useState('');
  const [gameObjectivesText, setGameObjectivesText] = useState('');
  const [gameTechText, setGameTechText] = useState('');

  const [quizManagerOpen, setQuizManagerOpen] = useState(false);
  const [questionEditor, setQuestionEditor] = useState<QuizQuestion | null>(null);

  const activeUploadGameIdRef = useRef<string | null>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);

  // Kuis live state
  const [topicFilter, setTopicFilter] = useState<QuizTopicFilter>('Semua');
  const [shuffledIds, setShuffledIds] = useState<string[] | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [numericInput, setNumericInput] = useState('');
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [checkedStatus, setCheckedStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [sessionScore, setSessionScore] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const filteredQuestions = useMemo(() => {
    let ordered = [...quizQuestions];
    if (shuffledIds && shuffledIds.length > 0) {
      ordered.sort((a, b) => {
        const ia = shuffledIds.indexOf(a.id);
        const ib = shuffledIds.indexOf(b.id);
        return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
      });
    }
    if (topicFilter === 'Semua') return ordered;
    return ordered.filter((q) => q.topic === topicFilter);
  }, [quizQuestions, shuffledIds, topicFilter]);

  const safeIndex = filteredQuestions.length > 0 ? Math.min(currentIndex, filteredQuestions.length - 1) : 0;
  const activeQuestion = filteredQuestions[safeIndex];

  const handleTriggerCoverUpload = (gameId: string) => {
    activeUploadGameIdRef.current = gameId;
    coverInputRef.current?.click();
  };

  const handleCoverFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    const targetId = activeUploadGameIdRef.current;
    if (!file || !file.type.startsWith('image/') || !targetId) return;
    try {
      const dataUrl = await readImageFileAsDataUrl(file);
      const found = allGames.find((g) => g.id === targetId);
      if (found) {
        upsertMathGame({ ...found, coverImage: dataUrl });
      }
    } catch {
      // Abaikan
    }
    event.target.value = '';
  };

  const openGameEditor = (game: MathGameItem) => {
    setGameEditor({ ...game });
    setGameMechanicsText(game.mechanics.join('\n'));
    setGameRulesText(game.rules.join('\n'));
    setGameObjectivesText(game.learningObjectives.join('\n'));
    setGameTechText(game.techStack.join(', '));
  };

  const handleSaveGame = (event: React.FormEvent) => {
    event.preventDefault();
    if (!gameEditor || !gameEditor.title.trim()) return;
    upsertMathGame({
      ...gameEditor,
      title: gameEditor.title.trim(),
      mechanics: gameMechanicsText.split('\n').map((s) => s.trim()).filter(Boolean),
      rules: gameRulesText.split('\n').map((s) => s.trim()).filter(Boolean),
      learningObjectives: gameObjectivesText.split('\n').map((s) => s.trim()).filter(Boolean),
      techStack: gameTechText.split(',').map((s) => s.trim()).filter(Boolean),
    });
    setGameEditor(null);
  };

  const handleSaveQuestion = (event: React.FormEvent) => {
    event.preventDefault();
    if (!questionEditor || !questionEditor.prompt.trim() || !questionEditor.correctAnswer.trim()) return;
    const cleanedOptions =
      questionEditor.type === 'choice'
        ? (questionEditor.options || []).map((o) => o.trim()).filter(Boolean)
        : undefined;
    upsertQuizQuestion({
      ...questionEditor,
      prompt: questionEditor.prompt.trim(),
      correctAnswer: questionEditor.correctAnswer.trim(),
      options: cleanedOptions,
    });
    setQuestionEditor(null);
  };

  const resetCurrentAnswer = () => {
    setNumericInput('');
    setSelectedChoice(null);
    setCheckedStatus('idle');
  };

  const handleSelectTopic = (topic: QuizTopicFilter) => {
    setTopicFilter(topic);
    setCurrentIndex(0);
    setQuizCompleted(false);
    setSessionScore(0);
    setAnsweredCount(0);
    resetCurrentAnswer();
  };

  const handleCheckAnswer = (event?: React.FormEvent) => {
    if (event) event.preventDefault();
    if (!activeQuestion || checkedStatus !== 'idle') return;

    const userAnswer =
      activeQuestion.type === 'numeric'
        ? numericInput.trim().replace(',', '.')
        : (selectedChoice || '').trim();
    if (!userAnswer) return;

    const isCorrect =
      activeQuestion.type === 'numeric'
        ? Number(userAnswer) === Number(activeQuestion.correctAnswer)
        : userAnswer === activeQuestion.correctAnswer;

    setAnsweredCount((prev) => prev + 1);
    if (isCorrect) {
      setCheckedStatus('correct');
      setSessionScore((prev) => prev + 10);
      onScoreChange(score + 10, streak + 1);
    } else {
      setCheckedStatus('wrong');
      onScoreChange(score, 0);
    }
  };

  const handleNextQuestion = () => {
    if (safeIndex + 1 >= filteredQuestions.length) {
      setQuizCompleted(true);
      return;
    }
    setCurrentIndex(safeIndex + 1);
    resetCurrentAnswer();
  };

  const handleRestartQuiz = () => {
    setCurrentIndex(0);
    setSessionScore(0);
    setAnsweredCount(0);
    setQuizCompleted(false);
    resetCurrentAnswer();
  };

  const handleShuffleQuiz = () => {
    const ids = quizQuestions.map((q) => q.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setShuffledIds(ids);
    setCurrentIndex(0);
    setSessionScore(0);
    setAnsweredCount(0);
    setQuizCompleted(false);
    resetCurrentAnswer();
  };

  const maxSessionScore = filteredQuestions.length * 10;
  const canSubmit =
    activeQuestion?.type === 'numeric'
      ? numericInput.trim().length > 0
      : Boolean(selectedChoice);

  const inputClass =
    'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-[#84CC16] focus:outline-none focus:ring-2 focus:ring-[#BEF264]/40 dark:border-white/15 dark:bg-white/[0.05] dark:text-white dark:focus:border-[#BEF264]';

  return (
    <div className="page-enter space-y-6">
      <input
        ref={coverInputRef}
        type="file"
        accept="image/*"
        onChange={handleCoverFileChange}
        className="sr-only"
        aria-label="Unggah sampul game"
      />

      <PageHeroBanner
        pageNumber="03"
        title="MATH GAME LAB"
        subtitle="EKSPLORASI INTERAKTIF · ALJABAR & GEOMETRI"
        stickerLabel="KUIS VISUAL"
        score={score}
        streak={streak}
      />

      {/* Toolbar Etalase Karya */}
      <section className="glass-card rounded-3xl p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-lg">
                Etalase Karya & Gim Matematika
              </h2>
              <span className="rounded-full bg-[#E9D5FF] px-3 py-0.5 font-mono text-[11px] font-bold text-[#3B0764]">
                {allGames.length} Karya
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 sm:text-sm">
              Sampul karya, cara kerja interaktif, tautan gim langsung, dan edit manual.
            </p>
          </div>

          {editMode && (
            <button
              type="button"
              onClick={() => openGameEditor(createEmptyGame())}
              className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 self-start whitespace-nowrap rounded-full bg-[#BAE6FD] px-4 py-2 text-xs font-bold text-[#0F172A] hover:bg-[#93DBFD] sm:self-auto"
            >
              <Plus className="h-4 w-4 shrink-0" />
              <span>Tambah Karya</span>
            </button>
          )}
        </div>
      </section>

      {/* Katalog Karya Game Matematika */}
      {allGames.length === 0 ? (
        <section className="glass-card rounded-3xl p-8 text-center">
          <p className="text-base font-bold text-slate-900 dark:text-white">
            Belum ada karya game yang ditambahkan
          </p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Pemilik portofolio dapat menambahkan karya atau applet matematika melalui Mode Edit. Sementara itu, kamu tetap bisa mencoba kuis interaktif di bawah.
          </p>
        </section>
      ) : (
      <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {allGames.map((game) => (
          <article
            key={game.id}
            className="glass-card flex flex-col justify-between rounded-3xl p-5 transition-transform duration-150 hover:-translate-y-0.5 sm:p-6"
          >
            <div className="space-y-4">
              <div className="relative">
                <GameCoverVisual
                  key={game.coverImage || game.coverStyle}
                  coverImage={game.coverImage}
                  coverStyle={game.coverStyle}
                  title={game.title}
                />
                {editMode && (
                  <button
                    type="button"
                    onClick={() => handleTriggerCoverUpload(game.id)}
                    className="absolute bottom-2.5 right-2.5 inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded-full border border-white/25 bg-[#111318]/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md hover:bg-[#111318]"
                  >
                    <Camera className="h-3 w-3 shrink-0" />
                    <span>Ganti Foto</span>
                  </button>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-[#8FB339] px-3 py-0.5 font-mono text-[11px] font-bold text-[#111805]">
                    {game.topic}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {game.level}
                    </span>
                    {editMode && (
                      <>
                        <button
                          type="button"
                          onClick={() => openGameEditor(game)}
                          aria-label={`Edit ${game.title}`}
                          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-[#BEF264] text-[#1A2E05]"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteMathGame(game.id)}
                          aria-label={`Hapus ${game.title}`}
                          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-rose-500/15 text-rose-600 dark:text-rose-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </>
                    )}
                  </div>
                </div>

                <h3 className="text-lg font-extrabold leading-snug tracking-tight text-slate-900 dark:text-white sm:text-xl text-balance">
                  {game.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{game.summary}</p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-slate-200/80 pt-4 dark:border-white/10 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setSelectedGame(game)}
                className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-200/90 bg-white/85 px-4 py-2 text-xs font-bold text-slate-800 hover:bg-white dark:border-white/12 dark:bg-white/[0.06] dark:text-slate-100 dark:hover:bg-white/[0.12]"
              >
                <Info className="h-3.5 w-3.5 shrink-0" />
                <span>Cara Kerja & Info</span>
              </button>

              <a
                href={game.playUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-900 bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 dark:border-white/15 dark:bg-[#0F1218] dark:hover:bg-[#191E28]"
              >
                <span>Buka Game</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
              </a>
            </div>
          </article>
        ))}
      </section>
      )}

      {/* Kuis Matematika Interaktif Langsung */}
      <section className="glass-card rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-5 dark:border-white/10 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
              Kuis Math Interaktif · Isi Langsung
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Setiap jawaban benar menambah +10 poin ke skor global di banner atas.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {editMode && (
              <button
                type="button"
                onClick={() => setQuizManagerOpen(true)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#BAE6FD] px-3.5 py-1.5 text-xs font-bold text-[#0F172A]"
              >
                <Pencil className="h-3 w-3" />
                <span>Kelola Bank Soal ({quizQuestions.length})</span>
              </button>
            )}
            <span className="rounded-full bg-[#E9D5FF] px-3 py-1 font-mono text-xs font-bold text-[#3B0764]">
              Streak {streak}×
            </span>
            <span className="rounded-full bg-[#BEF264] px-3 py-1 font-mono text-xs font-bold text-[#1A2E05]">
              +10 pts
            </span>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {QUIZ_TOPICS.map((topic) => {
              const isActive = topicFilter === topic;
              return (
                <button
                  key={topic}
                  type="button"
                  onClick={() => handleSelectTopic(topic)}
                  className={`min-h-[36px] cursor-pointer whitespace-nowrap rounded-full border px-3.5 py-1 text-xs font-semibold transition-colors ${
                    isActive
                      ? 'border-[#84CC16] bg-[#BEF264] text-[#1A2E05]'
                      : 'border-slate-200/90 bg-white/80 text-slate-700 hover:bg-white dark:border-white/12 dark:bg-white/[0.05] dark:text-slate-300 dark:hover:bg-white/[0.1] dark:hover:text-white'
                  }`}
                >
                  {topic}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleShuffleQuiz}
            className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-200/90 bg-white/80 px-3.5 py-1 text-xs font-semibold text-slate-700 hover:bg-white dark:border-white/12 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:bg-white/[0.12]"
          >
            <Shuffle className="h-3.5 w-3.5 shrink-0" />
            <span>Acak Soal</span>
          </button>
        </div>

        {filteredQuestions.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-slate-200/80 bg-white/60 p-8 text-center text-sm text-slate-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300">
            Belum ada soal untuk topik ini.
          </div>
        ) : !quizCompleted && activeQuestion ? (
          <div className="mt-6 rounded-2xl border border-slate-200/80 bg-white/75 p-5 dark:border-white/10 dark:bg-[#13161E]/85 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
              <span>
                Soal {safeIndex + 1} dari {filteredQuestions.length}
              </span>
              <span>
                {activeQuestion.topic} · {activeQuestion.difficulty}
              </span>
            </div>

            <p className="mt-4 text-base font-bold leading-snug text-slate-900 dark:text-white sm:text-lg">
              {activeQuestion.prompt}
            </p>

            {activeQuestion.formula && (
              <div className="mt-3 inline-block rounded-xl border border-slate-200/80 bg-slate-50 px-4 py-2 font-mono text-sm font-bold text-slate-900 dark:border-white/12 dark:bg-white/[0.06] dark:text-[#BEF264] sm:text-base">
                {activeQuestion.formula}
              </div>
            )}

            <form onSubmit={handleCheckAnswer} className="mt-5 space-y-4">
              {activeQuestion.type === 'numeric' ? (
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <input
                    type="text"
                    inputMode="decimal"
                    value={numericInput}
                    disabled={checkedStatus !== 'idle'}
                    onChange={(e) => setNumericInput(e.target.value)}
                    placeholder={activeQuestion.placeholder || 'Ketik jawaban angka...'}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 font-mono text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:border-[#84CC16] focus:outline-none focus:ring-2 focus:ring-[#BEF264]/40 disabled:opacity-60 dark:border-white/15 dark:bg-white/[0.06] dark:text-white sm:max-w-xs"
                  />
                  {checkedStatus === 'idle' && (
                    <button
                      type="submit"
                      disabled={!canSubmit}
                      className="inline-flex min-h-[46px] cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-[#BAE6FD] px-6 py-2.5 text-sm font-bold text-[#0F172A] hover:bg-[#93DBFD] disabled:opacity-50"
                    >
                      Cek Jawaban
                    </button>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {activeQuestion.options?.map((option) => {
                      const isPicked = selectedChoice === option;
                      const isRightOption = option === activeQuestion.correctAnswer;

                      let optionClass =
                        'border-slate-200/90 bg-white/90 text-slate-800 hover:bg-white dark:border-white/12 dark:bg-white/[0.05] dark:text-slate-200 dark:hover:bg-white/[0.1]';
                      if (checkedStatus !== 'idle') {
                        if (isRightOption) {
                          optionClass =
                            'border-[#65A30D] bg-[#BEF264]/45 text-[#1A2E05] dark:border-[#BEF264] dark:bg-[#BEF264]/20 dark:text-[#BEF264]';
                        } else if (isPicked) {
                          optionClass =
                            'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-400/70 dark:bg-rose-500/15 dark:text-rose-200';
                        } else {
                          optionClass =
                            'border-slate-200/60 bg-white/50 text-slate-400 dark:border-white/8 dark:bg-white/[0.02] dark:text-slate-500';
                        }
                      } else if (isPicked) {
                        optionClass =
                          'border-sky-400 bg-[#BAE6FD]/45 text-sky-950 dark:border-[#BAE6FD] dark:bg-[#BAE6FD]/20 dark:text-[#BAE6FD]';
                      }

                      return (
                        <button
                          key={option}
                          type="button"
                          disabled={checkedStatus !== 'idle'}
                          onClick={() => setSelectedChoice(option)}
                          className={`flex min-h-[48px] cursor-pointer items-center justify-between rounded-xl border px-4 py-2.5 text-left font-mono text-sm font-semibold ${optionClass}`}
                        >
                          <span>{option}</span>
                          {checkedStatus !== 'idle' && isRightOption && (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#3F6212] dark:text-[#BEF264]" />
                          )}
                          {checkedStatus !== 'idle' && isPicked && !isRightOption && (
                            <XCircle className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {checkedStatus === 'idle' && (
                    <button
                      type="submit"
                      disabled={!canSubmit}
                      className="inline-flex min-h-[44px] cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-[#BAE6FD] px-6 py-2.5 text-sm font-bold text-[#0F172A] hover:bg-[#93DBFD] disabled:opacity-50"
                    >
                      Cek Jawaban
                    </button>
                  )}
                </div>
              )}
            </form>

            {checkedStatus !== 'idle' && (
              <div
                className={`mt-5 rounded-2xl border p-4 ${
                  checkedStatus === 'correct'
                    ? 'border-[#84CC16] bg-[#BEF264]/28 text-[#1A2E05] dark:border-[#BEF264]/45 dark:bg-[#BEF264]/12 dark:text-[#ECFCCB]'
                    : 'border-rose-200 bg-rose-50 text-rose-950 dark:border-rose-400/40 dark:bg-rose-500/12 dark:text-rose-100'
                }`}
              >
                <p className="text-sm font-extrabold">
                  {checkedStatus === 'correct'
                    ? 'Benar! +10 Poin'
                    : `Belum tepat. Jawaban yang benar adalah ${activeQuestion.correctAnswer}`}
                </p>
                <p className="mt-1 text-sm leading-relaxed opacity-90">
                  <span className="font-semibold">Pembahasan:</span> {activeQuestion.explanation}
                </p>
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="mt-4 inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full bg-slate-900 px-5 py-2 text-xs font-bold text-white dark:bg-[#BEF264] dark:text-[#1A2E05]"
                >
                  <span>{safeIndex + 1 >= filteredQuestions.length ? 'Lihat Skor Akhir' : 'Soal Berikutnya'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-6 flex flex-col items-center rounded-2xl border border-[#84CC16]/60 bg-gradient-to-br from-[#BEF264]/20 via-white/80 to-[#E9D5FF]/25 p-8 text-center dark:border-[#BEF264]/35 dark:from-[#BEF264]/12 dark:via-[#181C24] dark:to-[#A855F7]/15">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#BEF264] text-[#1A2E05]">
              <Trophy className="h-7 w-7" />
            </div>
            <h3 className="mt-4 text-2xl font-extrabold text-slate-900 dark:text-white">Sesi Kuis Selesai!</h3>
            <p className="mt-2 font-mono text-3xl font-bold text-slate-900 dark:text-[#BEF264]">
              {sessionScore} / {maxSessionScore}
            </p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              {answeredCount} soal selesai. Skor global tersimpan: <span className="font-mono font-semibold">{score}</span>.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={handleRestartQuiz} className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full bg-[#BEF264] px-5 py-2 text-xs font-bold text-[#1A2E05]">
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Ulangi Sesi</span>
              </button>
              <button type="button" onClick={handleShuffleQuiz} className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2 text-xs font-bold text-slate-800 dark:border-white/15 dark:bg-white/[0.06] dark:text-white">
                <Shuffle className="h-3.5 w-3.5" />
                <span>Acak & Mulai Baru</span>
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Modal Tambah / Edit Karya Game */}
      <GlassModal
        isOpen={Boolean(gameEditor)}
        onClose={() => setGameEditor(null)}
        title={allGames.some((g) => g.id === gameEditor?.id) ? 'Edit Karya Game' : 'Tambah Karya Game Baru'}
      >
        {gameEditor && (
          <form onSubmit={handleSaveGame} className="space-y-3.5">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Judul Game</label>
              <input required className={inputClass} value={gameEditor.title} onChange={(e) => setGameEditor((p) => (p ? { ...p, title: e.target.value } : p))} />
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Topik Materi</label>
                <input className={inputClass} value={gameEditor.topic} onChange={(e) => setGameEditor((p) => (p ? { ...p, topic: e.target.value } : p))} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Jenjang</label>
                <input className={inputClass} value={gameEditor.level} onChange={(e) => setGameEditor((p) => (p ? { ...p, level: e.target.value } : p))} />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Ringkasan Tujuan Pembelajaran</label>
              <textarea required rows={2} className={inputClass} value={gameEditor.summary} onChange={(e) => setGameEditor((p) => (p ? { ...p, summary: e.target.value } : p))} />
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Platform</label>
                <input className={inputClass} value={gameEditor.platform} onChange={(e) => setGameEditor((p) => (p ? { ...p, platform: e.target.value } : p))} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Gaya Ilustrasi Default</label>
                <select className={inputClass} value={gameEditor.coverStyle} onChange={(e) => setGameEditor((p) => (p ? { ...p, coverStyle: e.target.value as GameCoverStyle } : p))}>
                  <option value="geometry">Geometri & Transformasi</option>
                  <option value="calculus">Kalkulus & Kurva</option>
                  <option value="combinatorics">Kombinatorika & Pohon</option>
                  <option value="quadratic">Fungsi Kuadrat & Parabola</option>
                </select>
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">URL Sampul Kustom (opsional)</label>
              <input className={`${inputClass} font-mono text-xs`} value={gameEditor.coverImage || ''} onChange={(e) => setGameEditor((p) => (p ? { ...p, coverImage: e.target.value } : p))} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Link Mainkan Game</label>
              <input className={`${inputClass} font-mono text-xs`} value={gameEditor.playUrl} onChange={(e) => setGameEditor((p) => (p ? { ...p, playUrl: e.target.value } : p))} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Mekanisme Permainan (1 poin per baris)</label>
              <textarea rows={2} className={inputClass} value={gameMechanicsText} onChange={(e) => setGameMechanicsText(e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Aturan Main (1 poin per baris)</label>
              <textarea rows={2} className={inputClass} value={gameRulesText} onChange={(e) => setGameRulesText(e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Tujuan Pembelajaran (1 poin per baris)</label>
              <textarea rows={2} className={inputClass} value={gameObjectivesText} onChange={(e) => setGameObjectivesText(e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Teknologi / Tool (pisahkan dengan koma)</label>
              <input className={inputClass} value={gameTechText} onChange={(e) => setGameTechText(e.target.value)} />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setGameEditor(null)} className="cursor-pointer rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold dark:border-white/15">Batal</button>
              <button type="submit" className="cursor-pointer rounded-full bg-[#BEF264] px-5 py-2 text-xs font-bold text-[#1A2E05]">Simpan Karya</button>
            </div>
          </form>
        )}
      </GlassModal>

      {/* Modal Kelola Bank Soal Kuis */}
      <GlassModal isOpen={quizManagerOpen} onClose={() => setQuizManagerOpen(false)} title="Kelola Bank Soal Kuis">
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setQuestionEditor(createEmptyQuestion())}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#BAE6FD] px-4 py-2 text-xs font-bold text-[#0F172A]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Tambah Soal Baru</span>
            </button>
          </div>
          <div className="space-y-2.5">
            {quizQuestions.map((q, idx) => (
              <div key={q.id} className="flex items-start justify-between gap-3 rounded-2xl border border-slate-200/80 p-3.5 dark:border-white/10">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    #{idx + 1} · {q.topic} · {q.type === 'numeric' ? 'Isian Angka' : 'Pilihan Ganda'} · Jawaban: {q.correctAnswer}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">{q.prompt}</p>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <button type="button" onClick={() => setQuestionEditor({ ...q, options: q.options ? [...q.options] : ['', '', '', ''] })} className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#BEF264] text-[#1A2E05]" aria-label="Edit soal">
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button type="button" onClick={() => deleteQuizQuestion(q.id)} className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-rose-500/15 text-rose-600 dark:text-rose-300" aria-label="Hapus soal">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </GlassModal>

      {/* Modal Tambah / Edit 1 Soal Kuis */}
      <GlassModal
        isOpen={Boolean(questionEditor)}
        onClose={() => setQuestionEditor(null)}
        title={quizQuestions.some((q) => q.id === questionEditor?.id) ? 'Edit Soal Kuis' : 'Tambah Soal Kuis'}
      >
        {questionEditor && (
          <form onSubmit={handleSaveQuestion} className="space-y-3.5">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <select className={inputClass} value={questionEditor.topic} onChange={(e) => setQuestionEditor((p) => (p ? { ...p, topic: e.target.value as QuizQuestion['topic'] } : p))}>
                <option value="Aljabar">Aljabar</option>
                <option value="Geometri">Geometri</option>
                <option value="Kalkulus">Kalkulus</option>
                <option value="Peluang">Peluang</option>
              </select>
              <select className={inputClass} value={questionEditor.difficulty} onChange={(e) => setQuestionEditor((p) => (p ? { ...p, difficulty: e.target.value as QuizQuestion['difficulty'] } : p))}>
                <option value="Dasar">Dasar</option>
                <option value="Menengah">Menengah</option>
                <option value="Tantangan">Tantangan</option>
              </select>
              <select className={inputClass} value={questionEditor.type} onChange={(e) => setQuestionEditor((p) => (p ? { ...p, type: e.target.value as QuizQuestion['type'], options: p.options?.length ? p.options : ['', '', '', ''] } : p))}>
                <option value="numeric">Isian Angka</option>
                <option value="choice">Pilihan Ganda</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Pertanyaan</label>
              <textarea required rows={2} className={inputClass} value={questionEditor.prompt} onChange={(e) => setQuestionEditor((p) => (p ? { ...p, prompt: e.target.value } : p))} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Rumus / Persamaan (opsional)</label>
              <input className={`${inputClass} font-mono`} value={questionEditor.formula || ''} onChange={(e) => setQuestionEditor((p) => (p ? { ...p, formula: e.target.value } : p))} />
            </div>
            {questionEditor.type === 'choice' && (
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300">Pilihan Jawaban (A–D)</label>
                <div className="grid grid-cols-2 gap-2">
                  {[0, 1, 2, 3].map((i) => (
                    <input
                      key={i}
                      className={`${inputClass} font-mono`}
                      placeholder={`Opsi ${i + 1}`}
                      value={questionEditor.options?.[i] || ''}
                      onChange={(e) =>
                        setQuestionEditor((p) => {
                          if (!p) return p;
                          const next = [...(p.options || ['', '', '', ''])];
                          next[i] = e.target.value;
                          return { ...p, options: next };
                        })
                      }
                    />
                  ))}
                </div>
              </div>
            )}
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Jawaban Benar (harus persis sama dengan angka atau salah satu opsi)</label>
              <input required className={`${inputClass} font-mono`} value={questionEditor.correctAnswer} onChange={(e) => setQuestionEditor((p) => (p ? { ...p, correctAnswer: e.target.value } : p))} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Pembahasan Singkat</label>
              <textarea rows={2} className={inputClass} value={questionEditor.explanation} onChange={(e) => setQuestionEditor((p) => (p ? { ...p, explanation: e.target.value } : p))} />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setQuestionEditor(null)} className="cursor-pointer rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold dark:border-white/15">Batal</button>
              <button type="submit" className="cursor-pointer rounded-full bg-[#BEF264] px-5 py-2 text-xs font-bold text-[#1A2E05]">Simpan Soal</button>
            </div>
          </form>
        )}
      </GlassModal>

      {/* Modal Cara Kerja & Info Game */}
      <GlassModal
        isOpen={Boolean(selectedGame)}
        onClose={() => setSelectedGame(null)}
        title={selectedGame?.title || ''}
        subtitle={
          selectedGame
            ? `${selectedGame.topic} · ${selectedGame.level} · ${selectedGame.platform}`
            : undefined
        }
      >
        {selectedGame && (
          <div className="space-y-5">
            <GameCoverVisual
              coverImage={selectedGame.coverImage}
              coverStyle={selectedGame.coverStyle}
              title={selectedGame.title}
            />
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{selectedGame.summary}</p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Mekanisme</h3>
                <ul className="mt-2.5 space-y-2 text-sm text-slate-700 dark:text-slate-200">
                  {selectedGame.mechanics.map((m) => (
                    <li key={m} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#65A30D] dark:text-[#BEF264]" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Aturan Main</h3>
                <ol className="mt-2.5 list-decimal space-y-2 pl-5 text-sm text-slate-700 dark:text-slate-200">
                  {selectedGame.rules.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ol>
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Tujuan Pembelajaran</h3>
              <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                {selectedGame.learningObjectives.map((obj) => (
                  <li key={obj}>• {obj}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/80 pt-4 dark:border-white/10">
              <div className="flex flex-wrap gap-1.5">
                {selectedGame.techStack.map((tech) => (
                  <span key={tech} className="rounded-full bg-[#BAE6FD] px-3 py-1 font-mono text-[11px] font-bold text-[#0C4A6E]">{tech}</span>
                ))}
              </div>
              <a href={selectedGame.playUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#BEF264] px-5 py-2 text-xs font-bold text-[#1A2E05]">
                <span>Mainkan Game</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        )}
      </GlassModal>
    </div>
  );
}
