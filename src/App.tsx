import { useEffect, useState } from 'react';
import { Home, Camera, BookOpen, PhoneCall, History, LogOut, User, Mic } from 'lucide-react';
import { AssistantDrawer } from './components/AssistantDrawer.tsx';
import { FarmerAuthModal } from './components/FarmerAuthModal.tsx';
import { GuideView } from './components/GuideView.tsx';
import { HistoryView } from './components/HistoryView.tsx';
import { HomeView } from './components/HomeView.tsx';
import { LanguageBar } from './components/LanguageBar.tsx';
import { PaiyirLogo } from './components/PaiyirLogo.tsx';
import { ResultView } from './components/ResultView.tsx';
import { ScannerView } from './components/ScannerView.tsx';
import { ExpertsView } from './components/ExpertsView.tsx';
import { getAssistantStrings } from './i18n/assistantStrings.ts';
import { getStrings } from './i18n/translations.ts';
import type {
  AppView,
  DiagnosisResult,
  FarmerProfile,
  HistoryRecord,
  LanguageCode,
  RecoveryComparison,
  ScanContextInput,
} from './types.ts';

const LANG_STORAGE_KEY = 'paiyir_mozhi_lang';

function readStoredLanguage(): LanguageCode {
  try {
    const val = localStorage.getItem(LANG_STORAGE_KEY);
    if (val === 'ta' || val === 'en' || val === 'te' || val === 'kn' || val === 'ml' || val === 'hi') {
      return val;
    }
  } catch {
    // ignore storage errors
  }
  return 'ta';
}

export default function App() {
  const [language, setLanguage] = useState<LanguageCode>(readStoredLanguage);
  const [view, setView] = useState<AppView>('home');
  const [scanMode, setScanMode] = useState<'upload' | 'camera' | null>(null);
  const [guideFilter, setGuideFilter] = useState<'all' | 'tomato' | 'pepper' | 'potato'>('all');

  // Auth token stays strictly in React memory (never written to localStorage)
  const [farmer, setFarmer] = useState<FarmerProfile | null>(null);
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const [history, setHistory] = useState<HistoryRecord[]>([]);
  const [followUpRecord, setFollowUpRecord] = useState<HistoryRecord | null>(null);

  const [activeResult, setActiveResult] = useState<{
    recordId: string;
    imageDataUrl: string;
    diagnosis: DiagnosisResult;
    comparison?: RecoveryComparison | null;
    saved: boolean;
  } | null>(null);

  const [analyzing, setAnalyzing] = useState(false);
  const [scanError, setScanError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [assistantOpen, setAssistantOpen] = useState(false);

  const t = getStrings(language);
  const assistantStrings = getAssistantStrings(language);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.setAttribute('data-lang', language);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // ignore storage errors
    }
  }, [language]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  async function refreshHistory(token: string) {
    try {
      const res = await fetch('/api/history', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) return;
      const data = (await res.json()) as { history: HistoryRecord[] };
      setHistory(data.history ?? []);
    } catch {
      // keep existing state gracefully
    }
  }

  function handleLoginSuccess(nextFarmer: FarmerProfile, token: string) {
    setFarmer(nextFarmer);
    setAuthToken(token);
    setToast(`${nextFarmer.name} · ${nextFarmer.mobile}`);
    void refreshHistory(token);
  }

  function handleLogout() {
    setFarmer(null);
    setAuthToken(null);
    setHistory([]);
    setFollowUpRecord(null);
    if (authToken) {
      void fetch('/api/auth/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${authToken}` },
      });
    }
  }

  function navigateTo(nextView: AppView, cropFilter?: 'all' | 'tomato' | 'pepper' | 'potato') {
    if (nextView === 'guide' && cropFilter) {
      setGuideFilter(cropFilter);
    }
    if (nextView !== 'scan') {
      setScanMode(null);
      setScanError(null);
    }
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function startScan(mode: 'upload' | 'camera', parent?: HistoryRecord | null) {
    setFollowUpRecord(parent ?? null);
    setScanMode(mode);
    setScanError(null);
    setView('scan');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleAnalyze(imageDataUrl: string, context: ScanContextInput) {
    setAnalyzing(true);
    setScanError(null);

    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      if (authToken) {
        headers.Authorization = `Bearer ${authToken}`;
      }

      const res = await fetch('/api/predict', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          imageDataUrl,
          language,
          cropHint: context.cropHint || undefined,
          plotLabel: context.plotLabel || undefined,
          growthStage: context.growthStage || undefined,
          moisture: context.moisture || undefined,
          parentRecordId: followUpRecord?.id,
        }),
      });

      const data = (await res.json()) as {
        diagnosis?: DiagnosisResult;
        comparison?: RecoveryComparison | null;
        recordId?: string;
        error?: string;
      };

      if (!res.ok || !data.diagnosis) {
        setScanError(data.error || t.uncertainBanner);
        return;
      }

      const nextRecordId = data.recordId ?? data.diagnosis.id;
      const newRecord: HistoryRecord = {
        id: nextRecordId,
        farmerId: farmer?.id,
        imageDataUrl,
        diagnosis: data.diagnosis,
        comparison: data.comparison ?? null,
        parentRecordId: followUpRecord?.id ?? null,
        saved: false,
        createdAt: data.diagnosis.analyzedAt,
      };

      setActiveResult({
        recordId: nextRecordId,
        imageDataUrl,
        diagnosis: data.diagnosis,
        comparison: data.comparison ?? null,
        saved: false,
      });

      if (farmer && authToken) {
        setHistory((prev) => [newRecord, ...prev.filter((item) => item.id !== nextRecordId)]);
      }

      setFollowUpRecord(null);
      setView('result');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setScanError(t.uncertainBanner);
    } finally {
      setAnalyzing(false);
    }
  }

  async function toggleSaveRecord(recordId: string, currentSaved: boolean) {
    if (!farmer || !authToken) {
      setAuthModalOpen(true);
      return;
    }

    const nextSaved = !currentSaved;
    try {
      const res = await fetch(`/api/history/${encodeURIComponent(recordId)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({ saved: nextSaved }),
      });
      if (!res.ok) return;
      setHistory((prev) =>
        prev.map((item) => (item.id === recordId ? { ...item, saved: nextSaved } : item)),
      );
      if (activeResult?.recordId === recordId) {
        setActiveResult((prev) => (prev ? { ...prev, saved: nextSaved } : prev));
      }
      setToast(nextSaved ? t.savedLabel : t.saveToDiaryBtn);
    } catch {
      // ignore transient error
    }
  }

  async function deleteRecord(recordId: string) {
    if (!authToken) return;
    try {
      const res = await fetch(`/api/history/${encodeURIComponent(recordId)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (!res.ok) return;
      setHistory((prev) => prev.filter((item) => item.id !== recordId));
    } catch {
      // ignore transient error
    }
  }

  const navItems: { key: AppView; label: string; icon: typeof Home }[] = [
    { key: 'home', label: t.navHome, icon: Home },
    { key: 'scan', label: t.navScan, icon: Camera },
    { key: 'guide', label: t.navGuide, icon: BookOpen },
    { key: 'experts', label: t.navExperts, icon: PhoneCall },
    { key: 'history', label: t.navHistory, icon: History },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--canvas)] text-[var(--ink-primary)]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 h-14 bg-[var(--canvas)]/95 backdrop-blur-md border-b border-[var(--border-hairline)]">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand mark */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="flex items-center gap-2.5 text-[var(--ink-primary)] cursor-pointer whitespace-nowrap shrink-0"
          >
            <PaiyirLogo className="w-7 h-7 shrink-0" />
            <span className="font-display text-base sm:text-lg font-semibold tracking-tight whitespace-nowrap">
              {t.brandName}
            </span>
          </button>

          {/* Zone 2: 5 clean single-line navigation links */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Primary navigation">
            {navItems.map((item) => {
              const active = view === item.key || (view === 'result' && item.key === 'scan');
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => navigateTo(item.key)}
                  className={`py-1 text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                    active
                      ? 'border-[var(--leaf-primary)] text-[var(--ink-primary)]'
                      : 'border-transparent text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-2 shrink-0">
            {farmer ? (
              <button
                type="button"
                onClick={handleLogout}
                title={t.logoutBtn}
                className="min-h-[38px] px-3.5 py-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-raised)] hover:bg-[var(--surface)] text-xs sm:text-sm font-medium text-[var(--ink-primary)] inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <User className="w-4 h-4 text-[var(--leaf-primary)] shrink-0" aria-hidden="true" />
                <span className="max-w-[110px] truncate">{farmer.name}</span>
                <LogOut className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setAuthModalOpen(true)}
                className="min-h-[38px] px-4 py-1.5 rounded-lg bg-[var(--leaf-primary)] hover:bg-[var(--leaf-primary-hover)] text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                {t.loginBtn}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-3 pb-24 md:pb-10">
        {/* Always-accessible multilingual workspace selector */}
        <div className="mb-4 sm:mb-6 flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-2">
          <LanguageBar language={language} onChange={setLanguage} />
        </div>

        {view === 'home' && (
          <HomeView
            t={t}
            onStartScan={(mode) => startScan(mode)}
            onNavigate={(nextView, filter) => navigateTo(nextView, filter)}
          />
        )}

        {view === 'scan' && (
          <ScannerView
            t={t}
            initialMode={scanMode}
            followUpRecord={followUpRecord}
            analyzing={analyzing}
            serverError={scanError}
            onCancelFollowUp={() => setFollowUpRecord(null)}
            onAnalyze={(imageDataUrl, context) => void handleAnalyze(imageDataUrl, context)}
          />
        )}

        {view === 'result' && activeResult && (
          <ResultView
            t={t}
            language={language}
            imageDataUrl={activeResult.imageDataUrl}
            diagnosis={activeResult.diagnosis}
            comparison={activeResult.comparison}
            saved={activeResult.saved}
            onToggleSave={() => void toggleSaveRecord(activeResult.recordId, activeResult.saved)}
            onRescan={() =>
              startScan('upload', {
                id: activeResult.recordId,
                farmerId: farmer?.id,
                imageDataUrl: activeResult.imageDataUrl,
                diagnosis: activeResult.diagnosis,
                saved: activeResult.saved,
                createdAt: activeResult.diagnosis.analyzedAt,
              })
            }
            onScanAnother={() => startScan('upload')}
            onContactExperts={() => navigateTo('experts')}
            onAskAssistant={() => setAssistantOpen(true)}
          />
        )}

        {view === 'guide' && (
          <GuideView t={t} language={language} initialCropFilter={guideFilter} />
        )}

        {view === 'experts' && <ExpertsView t={t} language={language} />}

        {view === 'history' && (
          <HistoryView
            t={t}
            farmer={farmer}
            records={history}
            onOpenLogin={() => setAuthModalOpen(true)}
            onStartScan={() => startScan('upload')}
            onViewRecord={(record) => {
              setActiveResult({
                recordId: record.id,
                imageDataUrl: record.imageDataUrl,
                diagnosis: record.diagnosis,
                comparison: record.comparison,
                saved: record.saved,
              });
              setView('result');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onRescanRecord={(record) => startScan('upload', record)}
            onToggleSaveRecord={(record) => void toggleSaveRecord(record.id, record.saved)}
            onDeleteRecord={(recordId) => void deleteRecord(recordId)}
          />
        )}
      </main>

      {/* Quiet Footer (desktop) */}
      <footer className="hidden md:block border-t border-[var(--border-hairline)] bg-[var(--surface)]">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--ink-muted)]">
          <span>{t.footerCopyright}</span>
          <span>{t.preliminaryDisclaimer}</span>
        </div>
      </footer>

      {/* Compact Mobile Bottom Tab Bar (56px + 56px header = 112px, <= 15% of standard mobile viewport) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 h-14 bg-[var(--canvas)]/95 backdrop-blur-md border-t border-[var(--border-hairline)] grid grid-cols-5 items-center"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = view === item.key || (view === 'result' && item.key === 'scan');
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => navigateTo(item.key)}
              className={`h-full flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-colors ${
                active ? 'text-[var(--leaf-primary)]' : 'text-[var(--ink-muted)]'
              }`}
            >
              <Icon className="w-5 h-5" aria-hidden="true" />
              <span className="text-[10px] font-medium truncate max-w-[68px]">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Floating Speak & Chat AI Assistant Trigger */}
      {!assistantOpen && (
        <button
          type="button"
          onClick={() => setAssistantOpen(true)}
          aria-label={assistantStrings.fabLabel}
          className="fixed bottom-16 md:bottom-6 right-4 z-30 min-h-[48px] px-4 py-2.5 rounded-full bg-[var(--ink-primary)] hover:bg-[var(--leaf-primary)] text-white shadow-lg inline-flex items-center gap-2 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
        >
          <Mic className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{assistantStrings.fabLabel}</span>
        </button>
      )}

      {/* Speaking & Chatting AI Assistant Drawer */}
      <AssistantDrawer
        isOpen={assistantOpen}
        language={language}
        authToken={authToken}
        diagnosisContext={view === 'result' ? activeResult?.diagnosis ?? null : null}
        onClose={() => setAssistantOpen(false)}
      />

      {/* Farmer Name + Mobile Number Login Modal */}
      <FarmerAuthModal
        isOpen={authModalOpen}
        t={t}
        onClose={() => setAuthModalOpen(false)}
        onSuccess={handleLoginSuccess}
      />

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-32 md:bottom-20 right-4 z-50 px-4 py-2.5 rounded-xl bg-[var(--ink-primary)] text-white text-sm font-medium shadow-lg animate-fade-lift"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
