import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  Timestamp,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  CV_LINKS,
  CVVersion,
  EXPERIENCES_AND_CERTS,
  ExperienceItem,
  HIGHLIGHT_STATS,
  HighlightStat,
  MATH_GAMES,
  MATH_QUIZ_QUESTIONS,
  MathGameItem,
  PROFILE_DATA,
  QuizQuestion,
  SUGGESTED_AI_PROMPTS,
} from '../data/portfolioData';
import { PortfolioState, ProfileState } from '../utils/portfolioHelpers';
import {
  OWNER_EMAIL,
  OperationType,
  PORTFOLIO_COLLECTION,
  PORTFOLIO_DOC_ID,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
} from '../firebase';

const STORAGE_KEY = 'math_portfolio_full_data_v4';
const CURRENT_SCHEMA_VERSION = 2;

export type SyncStatus = 'idle' | 'loading' | 'saving' | 'saved' | 'error';

export function getDefaultPortfolioState(): PortfolioState {
  return {
    profile: {
      name: PROFILE_DATA.name,
      shortName: PROFILE_DATA.shortName,
      roleBadge: PROFILE_DATA.roleBadge,
      statusBadge: PROFILE_DATA.statusBadge,
      program: PROFILE_DATA.program,
      university: PROFILE_DATA.university,
      cohort: PROFILE_DATA.cohort,
      location: PROFILE_DATA.location,
      photoUrl: PROFILE_DATA.photoUrl,
      headline: PROFILE_DATA.headline,
      bio: PROFILE_DATA.bio,
      researchFocus: [...PROFILE_DATA.researchFocus],
      featuredCourses: PROFILE_DATA.featuredCourses.map((c) => ({ ...c })),
      availabilityNote: PROFILE_DATA.availabilityNote,
      contacts: PROFILE_DATA.contacts.map((c) => ({ ...c })),
    },
    cvLinks: CV_LINKS.map((cv) => ({ ...cv })),
    highlightStats: HIGHLIGHT_STATS.map((s) => ({ ...s })),
    experiences: EXPERIENCES_AND_CERTS.map((e) => ({
      ...e,
      documentationHighlights: [...e.documentationHighlights],
    })),
    mathGames: MATH_GAMES.map((g) => ({
      ...g,
      mechanics: [...g.mechanics],
      rules: [...g.rules],
      learningObjectives: [...g.learningObjectives],
      techStack: [...g.techStack],
    })),
    quizQuestions: MATH_QUIZ_QUESTIONS.map((q) => ({
      ...q,
      options: q.options ? [...q.options] : undefined,
    })),
    suggestedPrompts: [...SUGGESTED_AI_PROMPTS],
    customAiNote: '',
  };
}

function normalizeState(raw: Partial<PortfolioState> | null | undefined): PortfolioState {
  const defaults = getDefaultPortfolioState();
  if (!raw || typeof raw !== 'object') return defaults;
  return {
    profile: {
      ...defaults.profile,
      ...(raw.profile || {}),
      researchFocus: Array.isArray(raw.profile?.researchFocus)
        ? raw.profile.researchFocus
        : defaults.profile.researchFocus,
      featuredCourses: Array.isArray(raw.profile?.featuredCourses)
        ? raw.profile.featuredCourses
        : defaults.profile.featuredCourses,
      contacts: Array.isArray(raw.profile?.contacts)
        ? raw.profile.contacts
        : defaults.profile.contacts,
    },
    cvLinks: Array.isArray(raw.cvLinks) ? raw.cvLinks : defaults.cvLinks,
    highlightStats: Array.isArray(raw.highlightStats)
      ? raw.highlightStats
      : defaults.highlightStats,
    experiences: Array.isArray(raw.experiences) ? raw.experiences : defaults.experiences,
    mathGames: Array.isArray(raw.mathGames) ? raw.mathGames : defaults.mathGames,
    quizQuestions: Array.isArray(raw.quizQuestions) ? raw.quizQuestions : defaults.quizQuestions,
    suggestedPrompts: Array.isArray(raw.suggestedPrompts)
      ? raw.suggestedPrompts
      : defaults.suggestedPrompts,
    customAiNote: typeof raw.customAiNote === 'string' ? raw.customAiNote : '',
  };
}

/**
 * Memigrasikan dokumen lama (schemaVersion < 2) yang masih berisi placeholder
 * agar data terbaru (transkrip resmi, 9 mata kuliah, 8 sertifikat PDF) langsung
 * tampil sambil mempertahankan foto profil unggahan & kontak asli pemilik.
 */
function upgradeLegacyPortfolioState(raw: Partial<PortfolioState>): PortfolioState {
  const defaults = getDefaultPortfolioState();
  const remotePhoto = raw.profile?.photoUrl || '';
  const hasRealPhoto =
    remotePhoto.startsWith('data:image/') ||
    (remotePhoto.startsWith('https://') && !remotePhoto.toLowerCase().includes('nabila'));

  const remoteContacts = Array.isArray(raw.profile?.contacts) ? raw.profile.contacts : [];
  const validContacts = remoteContacts.filter(
    (c) =>
      c &&
      typeof c.url === 'string' &&
      c.url.trim().length > 0 &&
      !c.url.toLowerCase().includes('nabila') &&
      !(c.handle || '').toLowerCase().includes('nabila')
  );

  return {
    ...defaults,
    profile: {
      ...defaults.profile,
      photoUrl: hasRealPhoto ? remotePhoto : defaults.profile.photoUrl,
      contacts: validContacts.length > 0 ? validContacts : defaults.profile.contacts,
    },
  };
}

function loadCachedState(): PortfolioState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultPortfolioState();
    return normalizeState(JSON.parse(raw) as Partial<PortfolioState>);
  } catch {
    return getDefaultPortfolioState();
  }
}

/** Menghapus properti bernilai undefined secara rekursif agar aman dikirim ke Firestore */
function stripUndefined<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => stripUndefined(item)) as unknown as T;
  }
  if (value !== null && typeof value === 'object') {
    const cleaned: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (v !== undefined) {
        cleaned[k] = stripUndefined(v);
      }
    }
    return cleaned as T;
  }
  return value;
}

function clampStr(val: string | undefined, maxLen: number, fallback = ''): string {
  const s = typeof val === 'string' ? val : fallback;
  return s.slice(0, maxLen);
}

/** Menjamin seluruh payload mematuhi batas skema firebase-blueprint.json & firestore.rules */
function sanitizePortfolioForFirestore(state: PortfolioState) {
  const p = state.profile;
  const safeName = clampStr(p.name.trim(), 120) || 'Portofolio';
  const safeShortName = clampStr(p.shortName.trim(), 60) || safeName.slice(0, 60);

  return stripUndefined({
    schemaVersion: CURRENT_SCHEMA_VERSION,
    profile: {
      name: safeName,
      shortName: safeShortName,
      roleBadge: clampStr(p.roleBadge, 80),
      statusBadge: clampStr(p.statusBadge, 80),
      program: clampStr(p.program, 140),
      university: clampStr(p.university, 160),
      cohort: clampStr(p.cohort, 80),
      location: clampStr(p.location, 120),
      photoUrl: clampStr(p.photoUrl, 200000),
      headline: clampStr(p.headline, 300),
      bio: clampStr(p.bio, 4000),
      researchFocus: p.researchFocus.slice(0, 25).map((r) => clampStr(String(r), 120)),
      featuredCourses: p.featuredCourses.slice(0, 40).map((c) => ({
        name: clampStr(c.name, 140),
        grade: clampStr(c.grade, 20),
        sks: Number.isFinite(Number(c.sks)) ? Number(c.sks) : 3,
      })),
      availabilityNote: clampStr(p.availabilityNote, 1000),
      contacts: p.contacts.slice(0, 20),
    },
    cvLinks: state.cvLinks.slice(0, 20),
    highlightStats: state.highlightStats.slice(0, 10),
    experiences: state.experiences.slice(0, 100),
    mathGames: state.mathGames.slice(0, 50),
    quizQuestions: state.quizQuestions.slice(0, 100),
    suggestedPrompts: state.suggestedPrompts.slice(0, 20).map((s) => clampStr(String(s), 240)),
    customAiNote: clampStr(state.customAiNote, 4000),
  });
}

interface PortfolioContextValue {
  data: PortfolioState;
  user: User | null;
  authReady: boolean;
  isOwner: boolean;
  authNotice: string | null;
  clearAuthNotice: () => void;
  signInAsOwner: () => Promise<void>;
  signOutOwner: () => Promise<void>;
  syncStatus: SyncStatus;
  syncError: string | null;
  needsCloudSync: boolean;
  syncCurrentToCloud: () => Promise<void>;
  editMode: boolean;
  setEditMode: (value: boolean) => void;
  toggleEditMode: () => void;
  updateProfile: (profile: ProfileState) => void;
  updateCvLinks: (cvLinks: CVVersion[]) => void;
  updateHighlightStats: (stats: HighlightStat[]) => void;
  upsertExperience: (item: ExperienceItem) => void;
  deleteExperience: (id: string) => void;
  upsertMathGame: (item: MathGameItem) => void;
  deleteMathGame: (id: string) => void;
  upsertQuizQuestion: (item: QuizQuestion) => void;
  deleteQuizQuestion: (id: string) => void;
  updateAiSettings: (prompts: string[], customAiNote: string) => void;
  importPortfolioJson: (rawJson: string) => { ok: boolean; message: string };
  resetToDefaults: () => Promise<void>;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<PortfolioState>(loadCachedState);
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [editMode, setEditModeState] = useState(false);
  const [authNotice, setAuthNotice] = useState<string | null>(null);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('loading');
  const [syncError, setSyncError] = useState<string | null>(null);
  const [needsCloudSync, setNeedsCloudSync] = useState(false);

  const hasRemoteDocRef = useRef(false);
  const remoteCreatedAtRef = useRef<Timestamp | null>(null);
  const dataRef = useRef<PortfolioState>(data);
  dataRef.current = data;

  const isOwner = Boolean(user && user.email === OWNER_EMAIL && user.emailVerified);

  // Langganan status login Google
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      if (nextUser && (nextUser.email !== OWNER_EMAIL || !nextUser.emailVerified)) {
        setEditModeState(false);
        setAuthNotice(
          `Akun ${nextUser.email || 'ini'} bukan akun pemilik. Hanya ${OWNER_EMAIL} yang dapat mengedit portofolio.`
        );
      } else if (!nextUser) {
        setEditModeState(false);
      } else {
        setAuthNotice(null);
      }
    });
    return unsubscribe;
  }, []);

  // Sinkronisasi langsung (real-time read) dokumen publik portfolios/main untuk semua pengunjung
  useEffect(() => {
    const docRef = doc(db, PORTFOLIO_COLLECTION, PORTFOLIO_DOC_ID);
    const path = `${PORTFOLIO_COLLECTION}/${PORTFOLIO_DOC_ID}`;

    const unsubscribe = onSnapshot(
      docRef,
      (snapshot) => {
        if (snapshot.exists()) {
          hasRemoteDocRef.current = true;
          const raw = snapshot.data() as Partial<PortfolioState> & {
            schemaVersion?: number;
            createdAt?: Timestamp;
          };
          remoteCreatedAtRef.current = raw.createdAt ?? null;
          const remoteVersion = typeof raw.schemaVersion === 'number' ? raw.schemaVersion : 1;
          const nextState =
            remoteVersion < CURRENT_SCHEMA_VERSION
              ? upgradeLegacyPortfolioState(raw)
              : normalizeState(raw);
          setNeedsCloudSync(remoteVersion < CURRENT_SCHEMA_VERSION);
          dataRef.current = nextState;
          setData(nextState);
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
          } catch {
            // Abaikan bila penyimpanan lokal penuh
          }
        } else {
          hasRemoteDocRef.current = false;
          remoteCreatedAtRef.current = null;
          setNeedsCloudSync(false);
        }
        setSyncStatus('idle');
      },
      (error) => {
        setSyncStatus('error');
        setSyncError('Gagal memuat data terbaru dari database.');
        try {
          handleFirestoreError(error, OperationType.GET, path);
        } catch {
          // Error sudah dicatat secara terstruktur oleh handleFirestoreError
        }
      }
    );

    return unsubscribe;
  }, []);

  const persistToFirestore = useCallback(
    async (nextState: PortfolioState) => {
      const currentUser = auth.currentUser;
      if (!currentUser || currentUser.email !== OWNER_EMAIL || !currentUser.emailVerified) {
        setAuthNotice(`Hanya pemilik (${OWNER_EMAIL}) yang dapat menyimpan perubahan.`);
        return;
      }

      const path = `${PORTFOLIO_COLLECTION}/${PORTFOLIO_DOC_ID}`;
      const docRef = doc(db, PORTFOLIO_COLLECTION, PORTFOLIO_DOC_ID);
      const sanitized = sanitizePortfolioForFirestore(nextState);

      setSyncStatus('saving');
      setSyncError(null);

      try {
        if (!hasRemoteDocRef.current) {
          await setDoc(docRef, {
            ...sanitized,
            ownerEmail: OWNER_EMAIL,
            updatedByUid: currentUser.uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          hasRemoteDocRef.current = true;
        } else {
          await updateDoc(docRef, {
            ...sanitized,
            updatedByUid: currentUser.uid,
            updatedAt: serverTimestamp(),
          });
        }
        setNeedsCloudSync(false);
        setSyncStatus('saved');
      } catch (error) {
        const message =
          error instanceof Error && error.message.toLowerCase().includes('exceeds')
            ? 'Ukuran data terlalu besar (kurangi resolusi/jumlah foto upload).'
            : 'Gagal menyimpan perubahan ke database. Pastikan kamu login sebagai pemilik.';
        setSyncStatus('error');
        setSyncError(message);
        try {
          handleFirestoreError(error, OperationType.WRITE, path);
        } catch {
          // Error sudah dicatat secara terstruktur oleh handleFirestoreError
        }
      }
    },
    []
  );

  const commitChange = useCallback(
    (updater: (prev: PortfolioState) => PortfolioState) => {
      const currentUser = auth.currentUser;
      if (!currentUser || currentUser.email !== OWNER_EMAIL || !currentUser.emailVerified) {
        setAuthNotice(`Hanya pemilik (${OWNER_EMAIL}) yang dapat mengedit portofolio ini.`);
        return;
      }
      const next = updater(dataRef.current);
      dataRef.current = next;
      setData(next);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Abaikan bila penuh
      }
      void persistToFirestore(next);
    },
    [persistToFirestore]
  );

  const signInAsOwner = useCallback(async () => {
    setAuthNotice(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const loggedUser = result.user;
      if (loggedUser.email !== OWNER_EMAIL || !loggedUser.emailVerified) {
        await signOut(auth);
        setAuthNotice(
          `Akses edit ditolak untuk ${loggedUser.email || 'akun ini'}. Hanya pemilik (${OWNER_EMAIL}) yang dapat masuk mode edit.`
        );
        return;
      }
      setEditModeState(true);
      setAuthNotice(null);
    } catch (error) {
      const code = (error as { code?: string })?.code || '';
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        return;
      }
      setAuthNotice('Login Google gagal dibuka. Pastikan popup browser tidak diblokir.');
    }
  }, []);

  const signOutOwner = useCallback(async () => {
    setEditModeState(false);
    setAuthNotice(null);
    await signOut(auth);
  }, []);

  const setEditMode = useCallback(
    (value: boolean) => {
      if (value && !isOwner) {
        setAuthNotice(`Login sebagai pemilik (${OWNER_EMAIL}) untuk mengaktifkan Mode Edit.`);
        return;
      }
      setEditModeState(value);
    },
    [isOwner]
  );

  const toggleEditMode = useCallback(() => {
    if (!isOwner) {
      setAuthNotice(`Login sebagai pemilik (${OWNER_EMAIL}) untuk mengaktifkan Mode Edit.`);
      return;
    }
    setEditModeState((prev) => !prev);
  }, [isOwner]);

  const resetToDefaults = useCallback(async () => {
    const currentUser = auth.currentUser;
    if (!currentUser || currentUser.email !== OWNER_EMAIL || !currentUser.emailVerified) {
      setAuthNotice(`Hanya pemilik (${OWNER_EMAIL}) yang dapat mereset data.`);
      return;
    }
    const defaults = getDefaultPortfolioState();
    dataRef.current = defaults;
    setData(defaults);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Abaikan
    }

    const path = `${PORTFOLIO_COLLECTION}/${PORTFOLIO_DOC_ID}`;
    setSyncStatus('saving');
    setSyncError(null);
    try {
      if (hasRemoteDocRef.current) {
        await deleteDoc(doc(db, PORTFOLIO_COLLECTION, PORTFOLIO_DOC_ID));
        hasRemoteDocRef.current = false;
        remoteCreatedAtRef.current = null;
      }
      setSyncStatus('saved');
    } catch (error) {
      setSyncStatus('error');
      setSyncError('Gagal mereset dokumen di database.');
      try {
        handleFirestoreError(error, OperationType.DELETE, path);
      } catch {
        // Error sudah dicatat secara terstruktur oleh handleFirestoreError
      }
    }
  }, []);

  const value = useMemo<PortfolioContextValue>(
    () => ({
      data,
      user,
      authReady,
      isOwner,
      authNotice,
      clearAuthNotice: () => setAuthNotice(null),
      signInAsOwner,
      signOutOwner,
      syncStatus,
      syncError,
      needsCloudSync,
      syncCurrentToCloud: () => persistToFirestore(dataRef.current),
      editMode: isOwner && editMode,
      setEditMode,
      toggleEditMode,
      updateProfile: (profile) => commitChange((prev) => ({ ...prev, profile })),
      updateCvLinks: (cvLinks) => commitChange((prev) => ({ ...prev, cvLinks })),
      updateHighlightStats: (highlightStats) =>
        commitChange((prev) => ({ ...prev, highlightStats })),
      upsertExperience: (item) =>
        commitChange((prev) => {
          const exists = prev.experiences.some((e) => e.id === item.id);
          return {
            ...prev,
            experiences: exists
              ? prev.experiences.map((e) => (e.id === item.id ? item : e))
              : [item, ...prev.experiences],
          };
        }),
      deleteExperience: (id) =>
        commitChange((prev) => ({
          ...prev,
          experiences: prev.experiences.filter((e) => e.id !== id),
        })),
      upsertMathGame: (item) =>
        commitChange((prev) => {
          const exists = prev.mathGames.some((g) => g.id === item.id);
          return {
            ...prev,
            mathGames: exists
              ? prev.mathGames.map((g) => (g.id === item.id ? item : g))
              : [...prev.mathGames, item],
          };
        }),
      deleteMathGame: (id) =>
        commitChange((prev) => ({
          ...prev,
          mathGames: prev.mathGames.filter((g) => g.id !== id),
        })),
      upsertQuizQuestion: (item) =>
        commitChange((prev) => {
          const exists = prev.quizQuestions.some((q) => q.id === item.id);
          return {
            ...prev,
            quizQuestions: exists
              ? prev.quizQuestions.map((q) => (q.id === item.id ? item : q))
              : [...prev.quizQuestions, item],
          };
        }),
      deleteQuizQuestion: (id) =>
        commitChange((prev) => ({
          ...prev,
          quizQuestions: prev.quizQuestions.filter((q) => q.id !== id),
        })),
      updateAiSettings: (suggestedPrompts, customAiNote) =>
        commitChange((prev) => ({ ...prev, suggestedPrompts, customAiNote })),
      importPortfolioJson: (rawJson) => {
        if (!isOwner) {
          return { ok: false, message: 'Hanya pemilik yang dapat mengimpor data.' };
        }
        try {
          const parsed = JSON.parse(rawJson) as Partial<PortfolioState>;
          if (!parsed || typeof parsed !== 'object' || !parsed.profile) {
            return { ok: false, message: 'Format file JSON tidak sesuai struktur portofolio.' };
          }
          const normalized = normalizeState(parsed);
          commitChange(() => normalized);
          return { ok: true, message: 'Seluruh data portofolio berhasil diimpor & disinkronkan!' };
        } catch {
          return { ok: false, message: 'File JSON rusak atau tidak dapat dibaca.' };
        }
      },
      resetToDefaults,
    }),
    [
      data,
      user,
      authReady,
      isOwner,
      authNotice,
      signInAsOwner,
      signOutOwner,
      syncStatus,
      syncError,
      needsCloudSync,
      persistToFirestore,
      editMode,
      setEditMode,
      toggleEditMode,
      commitChange,
      resetToDefaults,
    ]
  );

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio harus dipakai di dalam PortfolioProvider');
  }
  return ctx;
}
