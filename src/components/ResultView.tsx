import { useEffect, useState } from 'react';
import {
  Volume2,
  Square,
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  Bookmark,
  BookmarkCheck,
  RefreshCw,
  Camera,
  PhoneCall,
  CalendarClock,
  TrendingUp,
  MessageCircle,
  Copy,
  Check,
} from 'lucide-react';
import { getAssistantStrings } from '../i18n/assistantStrings.ts';
import type { UIStrings } from '../i18n/translations.ts';
import type { DiagnosisResult, LanguageCode, RecoveryComparison } from '../types.ts';
import { isSpeechSupported, speakAdvisory, stopSpeaking } from '../utils/speech.ts';

interface ResultViewProps {
  t: UIStrings;
  language: LanguageCode;
  imageDataUrl: string;
  diagnosis: DiagnosisResult;
  comparison?: RecoveryComparison | null;
  saved: boolean;
  onToggleSave: () => void;
  onRescan: () => void;
  onScanAnother: () => void;
  onContactExperts: () => void;
  onAskAssistant: () => void;
}

type GuidanceTab = 'remedies' | 'organic' | 'prevention' | 'hygiene';

export function ResultView({
  t,
  language,
  imageDataUrl,
  diagnosis,
  comparison,
  saved,
  onToggleSave,
  onRescan,
  onScanAnother,
  onContactExperts,
  onAskAssistant,
}: ResultViewProps) {
  const assistantStrings = getAssistantStrings(language);
  const [activeTab, setActiveTab] = useState<GuidanceTab>('remedies');
  const [speaking, setSpeaking] = useState(false);
  const [speechNotice, setSpeechNotice] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, [diagnosis.id]);

  function getSeverityText(): string {
    switch (diagnosis.severity) {
      case 'healthy':
        return t.severityHealthy;
      case 'mild':
        return t.severityMild;
      case 'moderate':
        return t.severityModerate;
      case 'severe':
        return t.severitySevere;
      default:
        return t.severityUnknown;
    }
  }

  function getSeverityTone(): string {
    switch (diagnosis.severity) {
      case 'healthy':
        return 'bg-[var(--leaf-soft)] text-[var(--leaf-primary)] border-[#b7d6bd]';
      case 'mild':
      case 'moderate':
        return 'bg-[var(--harvest-soft)] text-[var(--harvest-accent)] border-[#e5cf9c]';
      case 'severe':
        return 'bg-[var(--alert-soft)] text-[var(--alert-clay)] border-[#e7bcb6]';
      default:
        return 'bg-[var(--surface)] text-[var(--ink-secondary)] border-[var(--border-hairline)]';
    }
  }

  function getRecoveryStatusText(status: RecoveryComparison['status']): string {
    switch (status) {
      case 'recovered':
        return t.recoveryRecovered;
      case 'improving':
        return t.recoveryImproving;
      case 'stable':
        return t.recoveryStable;
      case 'worsening':
        return t.recoveryWorsening;
      default:
        return t.recoveryUncertain;
    }
  }

  function toggleReadAloud() {
    setSpeechNotice(null);
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
      return;
    }
    if (!isSpeechSupported()) {
      setSpeechNotice(t.speechUnavailable);
      return;
    }

    const speechText = [
      `${t.resultCropLabel}: ${diagnosis.cropName}.`,
      `${t.resultDiseaseLabel}: ${diagnosis.diseaseName}.`,
      diagnosis.overview,
      diagnosis.immediateRemedies.length > 0
        ? `${t.tabRemedies}: ${diagnosis.immediateRemedies.join('. ')}`
        : '',
      diagnosis.whenToContactExpert,
    ]
      .filter(Boolean)
      .join(' ');

    const started = speakAdvisory(
      speechText,
      language,
      () => setSpeaking(false),
      () => {
        setSpeaking(false);
        setSpeechNotice(t.speechUnavailable);
      },
    );
    if (started) {
      setSpeaking(true);
    } else {
      setSpeechNotice(t.speechUnavailable);
    }
  }

  const tabs: { key: GuidanceTab; label: string; items: string[] }[] = [
    { key: 'remedies', label: t.tabRemedies, items: diagnosis.immediateRemedies },
    { key: 'organic', label: t.tabOrganic, items: diagnosis.organicAndNaturalRemedies },
    { key: 'prevention', label: t.tabPrevention, items: diagnosis.preventiveGuidance },
    { key: 'hygiene', label: t.tabHygiene, items: diagnosis.farmHygiene },
  ];

  const activeItems = tabs.find((tab) => tab.key === activeTab)?.items ?? [];

  return (
    <div className="space-y-8 pb-12 animate-fade-lift">
      {/* Uncertain or Healthy Banner */}
      {diagnosis.isUncertain && (
        <div
          role="alert"
          className="p-5 rounded-2xl bg-[var(--harvest-soft)] border border-[#e5cf9c] flex items-start gap-3"
        >
          <AlertTriangle
            className="w-6 h-6 text-[var(--harvest-accent)] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="space-y-1">
            <p className="text-base font-semibold text-[var(--ink-primary)]">{t.uncertainBanner}</p>
            <p className="text-xs text-[var(--ink-secondary)]">{diagnosis.preliminaryNotice}</p>
          </div>
        </div>
      )}

      {!diagnosis.isUncertain && diagnosis.isHealthy && (
        <div className="p-5 rounded-2xl bg-[var(--leaf-soft)] border border-[#b7d6bd] flex items-start gap-3">
          <CheckCircle2
            className="w-6 h-6 text-[var(--leaf-primary)] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div>
            <p className="text-base font-semibold text-[var(--ink-primary)]">
              {t.healthyBannerTitle}
            </p>
            <p className="text-sm text-[var(--ink-secondary)] mt-0.5">{t.healthyBannerBody}</p>
          </div>
        </div>
      )}

      {/* Recovery Comparison Card (when re-scanning an earlier record) */}
      {comparison && (
        <div className="p-5 sm:p-6 rounded-2xl bg-[var(--surface-raised)] border border-[var(--leaf-primary)] space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[var(--leaf-primary)]" aria-hidden="true" />
              <h2 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                {t.recoveryTitle}
              </h2>
            </div>
            <span className="text-sm font-semibold text-[var(--leaf-primary)]">
              {getRecoveryStatusText(comparison.status)}
            </span>
          </div>
          <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">{comparison.summary}</p>
          {comparison.changesObserved.length > 0 && (
            <ul className="space-y-1.5 text-sm text-[var(--ink-primary)] list-disc pl-5">
              {comparison.changesObserved.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          )}
        </div>
      )}

      {/* Primary Summary Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-5">
          <div className="w-full h-full min-h-[260px] rounded-2xl overflow-hidden bg-[var(--surface)] border border-[var(--border-hairline)]">
            <img
              src={imageDataUrl}
              alt={`${diagnosis.cropName} leaf scan`}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl bg-[var(--surface-raised)] border border-[var(--border-hairline)] p-6 sm:p-8 space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[var(--ink-muted)]">
              <span>{diagnosis.cropName}</span>
              <span aria-hidden="true">·</span>
              <span>{diagnosis.cropNameEn}</span>
              {diagnosis.plotLabel && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{diagnosis.plotLabel}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {new Date(diagnosis.analyzedAt).toLocaleDateString()}
              </span>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)] leading-tight">
              {diagnosis.diseaseName}
            </h1>
            <p className="text-sm text-[var(--ink-muted)]">{diagnosis.diseaseNameEn}</p>

            {/* Radial Confidence Gauge & Status */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[var(--border-hairline)] items-center">
              <div className="flex items-center gap-3.5">
                <div className="relative w-16 h-16 shrink-0">
                  <svg viewBox="0 0 64 64" className="w-full h-full -rotate-90" aria-hidden="true">
                    <circle
                      cx="32"
                      cy="32"
                      r="26"
                      fill="none"
                      stroke="var(--surface)"
                      strokeWidth="6"
                    />
                    <circle
                      cx="32"
                      cy="32"
                      r="26"
                      fill="none"
                      stroke="var(--leaf-primary)"
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeDasharray={2 * Math.PI * 26}
                      strokeDashoffset={2 * Math.PI * 26 * (1 - diagnosis.confidence / 100)}
                      className="transition-all duration-500"
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-[var(--ink-primary)] tabular-nums">
                    {diagnosis.confidence}%
                  </span>
                </div>
                <div>
                  <p className="text-xs text-[var(--ink-muted)]">{t.resultConfidenceLabel}</p>
                  <p className="text-sm font-semibold text-[var(--ink-primary)] mt-0.5">
                    {diagnosis.modelLabel}
                  </p>
                </div>
              </div>
              <div className="space-y-1.5">
                <p className="text-xs text-[var(--ink-muted)]">{t.resultDiseaseLabel}</p>
                <div
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-semibold ${getSeverityTone()}`}
                >
                  {diagnosis.severity === 'severe' ? (
                    <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                  ) : diagnosis.severity === 'healthy' ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>{getSeverityText()}</span>
                </div>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
              {diagnosis.overview}
            </p>
          </div>

          {/* Voice Read-Aloud & Quick Actions */}
          <div className="space-y-3 pt-2 border-t border-[var(--border-hairline)]">
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={toggleReadAloud}
                className={`min-h-[48px] px-5 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                  speaking
                    ? 'bg-[var(--harvest-accent)] text-white'
                    : 'bg-[var(--leaf-primary)] hover:bg-[var(--leaf-primary-hover)] text-white'
                }`}
              >
                {speaking ? (
                  <>
                    <Square className="w-4 h-4 fill-current" aria-hidden="true" />
                    <span>{t.stopListeningBtn}</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-5 h-5" aria-hidden="true" />
                    <span>{t.listenBtn}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onAskAssistant}
                className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[var(--leaf-soft)] hover:bg-[#d7eadb] border border-[#b7d6bd] text-sm font-semibold text-[var(--leaf-primary)] inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{assistantStrings.askAboutResultBtn}</span>
              </button>

              <button
                type="button"
                onClick={onToggleSave}
                className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[var(--surface)] hover:bg-[var(--leaf-soft)] border border-[var(--border-hairline)] text-sm font-semibold text-[var(--ink-primary)] inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                {saved ? (
                  <>
                    <BookmarkCheck className="w-4 h-4 text-[var(--leaf-primary)]" aria-hidden="true" />
                    <span>{t.savedLabel}</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="w-4 h-4" aria-hidden="true" />
                    <span>{t.saveToDiaryBtn}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  const summary = [
                    `பயிர் மொழி (Paiyir Mozhi)`,
                    `${t.resultCropLabel}: ${diagnosis.cropName} (${diagnosis.cropNameEn})`,
                    `${t.resultDiseaseLabel}: ${diagnosis.diseaseName} (${diagnosis.confidence}%)`,
                    diagnosis.overview,
                    diagnosis.immediateRemedies
                      .slice(0, 3)
                      .map((r, i) => `${i + 1}. ${r}`)
                      .join('\n'),
                    `${t.recheckNotePrefix} ${diagnosis.recheckDays} ${t.recheckNoteSuffix}`,
                  ].join('\n');
                  void navigator.clipboard?.writeText(summary).then(() => {
                    setCopied(true);
                    window.setTimeout(() => setCopied(false), 2000);
                  });
                }}
                className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[var(--surface)] hover:bg-[var(--leaf-soft)] border border-[var(--border-hairline)] text-sm font-semibold text-[var(--ink-primary)] inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-[var(--leaf-primary)]" aria-hidden="true" />
                ) : (
                  <Copy className="w-4 h-4" aria-hidden="true" />
                )}
                <span>
                  {copied
                    ? language === 'ta'
                      ? 'நகலெடுக்கப்பட்டது'
                      : 'Copied'
                    : language === 'ta'
                      ? 'அறிக்கை நகல்'
                      : 'Copy Report'}
                </span>
              </button>
            </div>

            {speechNotice && (
              <p className="text-xs text-[var(--harvest-accent)]">{speechNotice}</p>
            )}

            <div className="flex items-center gap-2 text-xs text-[var(--ink-muted)]">
              <CalendarClock className="w-4 h-4 shrink-0 text-[var(--leaf-primary)]" aria-hidden="true" />
              <span>
                {t.recheckNotePrefix}{' '}
                <strong className="text-[var(--ink-primary)] tabular-nums">
                  {diagnosis.recheckDays}
                </strong>{' '}
                {t.recheckNoteSuffix}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 3-Step Precision Action Timeline */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl glass-botanical space-y-1.5">
          <p className="text-xs font-semibold text-[var(--leaf-primary)]">
            {language === 'ta' ? '01 · இன்று செய்ய வேண்டியது' : '01 · Act Today'}
          </p>
          <p className="text-sm text-[var(--ink-primary)] leading-relaxed">
            {diagnosis.immediateRemedies[0] ?? diagnosis.overview}
          </p>
        </div>
        <div className="p-5 rounded-2xl glass-botanical space-y-1.5">
          <p className="text-xs font-semibold text-[var(--leaf-primary)]">
            {language === 'ta' ? '02 · இயற்கை மற்றும் தடுப்பு' : '02 · Protect Plot'}
          </p>
          <p className="text-sm text-[var(--ink-primary)] leading-relaxed">
            {diagnosis.organicAndNaturalRemedies[0] ?? diagnosis.preventiveGuidance[0] ?? diagnosis.spreadRiskNote}
          </p>
        </div>
        <div className="p-5 rounded-2xl glass-botanical space-y-1.5">
          <p className="text-xs font-semibold text-[var(--harvest-accent)]">
            {language === 'ta'
              ? `03 · ${diagnosis.recheckDays} நாட்களில் மறுபரிசோதனை`
              : `03 · Check-In in ${diagnosis.recheckDays} Days`}
          </p>
          <p className="text-sm text-[var(--ink-primary)] leading-relaxed">
            {diagnosis.whenToContactExpert}
          </p>
        </div>
      </div>

      {/* Remedies, Organic Care, Prevention, Hygiene */}
      <section className="rounded-2xl bg-[var(--surface-raised)] border border-[var(--border-hairline)] p-6 sm:p-8 space-y-6">
        <div
          className="flex items-center gap-1 p-1 rounded-xl bg-[var(--surface)] border border-[var(--border-hairline)] overflow-x-auto no-scrollbar"
          role="tablist"
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.key)}
                className={`min-h-[42px] px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-white text-[var(--ink-primary)] shadow-sm'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <ol className="space-y-3">
          {activeItems.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3.5 p-4 rounded-xl bg-[var(--canvas)] border border-[var(--border-hairline)]"
            >
              <span className="w-7 h-7 rounded-lg bg-[var(--leaf-soft)] text-[var(--leaf-primary)] text-xs font-semibold flex items-center justify-center shrink-0 tabular-nums">
                {idx + 1}
              </span>
              <p className="text-sm sm:text-base text-[var(--ink-primary)] leading-relaxed pt-0.5">
                {item}
              </p>
            </li>
          ))}
        </ol>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[var(--border-hairline)]">
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
              {t.symptomsHeading}
            </h3>
            <ul className="space-y-1.5 text-sm text-[var(--ink-secondary)] list-disc pl-5">
              {diagnosis.visualSymptoms.map((s, idx) => (
                <li key={idx}>{s}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
                {t.spreadRiskHeading}
              </h3>
              <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                {diagnosis.spreadRiskNote}
              </p>
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
                {t.expertAdviceHeading}
              </h3>
              <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                {diagnosis.whenToContactExpert}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Action Bar */}
      <div className="flex flex-col sm:flex-row flex-wrap gap-3">
        <button
          type="button"
          onClick={onRescan}
          className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[var(--leaf-primary)] hover:bg-[var(--leaf-primary-hover)] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" aria-hidden="true" />
          <span>{t.rescanBtn}</span>
        </button>
        <button
          type="button"
          onClick={onContactExperts}
          className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[var(--surface-raised)] hover:bg-[var(--surface)] border border-[var(--border-strong)] text-[var(--ink-primary)] text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          <PhoneCall className="w-4 h-4 text-[var(--leaf-primary)]" aria-hidden="true" />
          <span>{t.contactExpertsBtn}</span>
        </button>
        <button
          type="button"
          onClick={onScanAnother}
          className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[var(--surface)] hover:bg-[var(--leaf-soft)] text-[var(--ink-primary)] text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          <Camera className="w-4 h-4" aria-hidden="true" />
          <span>{t.scanAnotherBtn}</span>
        </button>
      </div>

      <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
        {diagnosis.preliminaryNotice || t.preliminaryDisclaimer}
      </p>
    </div>
  );
}
