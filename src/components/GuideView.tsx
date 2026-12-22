import { useEffect, useState } from 'react';
import { Search, ChevronDown, ChevronUp, CheckCircle2, AlertTriangle } from 'lucide-react';
import type { UIStrings } from '../i18n/translations.ts';
import type { DiseaseReferenceItem, LanguageCode } from '../types.ts';

interface GuideViewProps {
  t: UIStrings;
  language: LanguageCode;
  initialCropFilter?: 'all' | 'tomato' | 'pepper' | 'potato';
}

export function GuideView({ t, language, initialCropFilter = 'all' }: GuideViewProps) {
  const [items, setItems] = useState<DiseaseReferenceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cropFilter, setCropFilter] = useState<'all' | 'tomato' | 'pepper' | 'potato'>(
    initialCropFilter,
  );
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    setCropFilter(initialCropFilter);
  }, [initialCropFilter]);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/diseases?crop=${encodeURIComponent(cropFilter)}`);
        if (!res.ok) throw new Error('load_failed');
        const data = (await res.json()) as { diseases: DiseaseReferenceItem[] };
        if (!cancelled) {
          setItems(data.diseases ?? []);
        }
      } catch {
        if (!cancelled) {
          setError('Unable to load disease reference library right now.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, [cropFilter]);

  const isTamil = language === 'ta';
  const filtered = items.filter((item) => {
    if (!query.trim()) return true;
    const hay = [item.cropEn, item.cropTa, item.nameEn, item.nameTa, item.summaryEn, item.summaryTa]
      .join(' ')
      .toLowerCase();
    return hay.includes(query.trim().toLowerCase());
  });

  const filters: { key: 'all' | 'tomato' | 'pepper' | 'potato'; label: string }[] = [
    { key: 'all', label: t.filterAll },
    { key: 'tomato', label: t.cropTomato },
    { key: 'pepper', label: t.cropPepper },
    { key: 'potato', label: t.cropPotato },
  ];

  return (
    <div className="space-y-8 pb-12">
      <div className="space-y-2 max-w-2xl">
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)]">
          {t.guideTitle}
        </h1>
        <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
          {t.guideSubtitle}
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-1 p-1 rounded-xl bg-[var(--surface)] border border-[var(--border-hairline)] overflow-x-auto no-scrollbar">
          {filters.map((f) => {
            const active = cropFilter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setCropFilter(f.key)}
                className={`min-h-[40px] px-4 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-white text-[var(--ink-primary)] shadow-sm'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-80">
          <Search
            className="w-4 h-4 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.guideSearchPlaceholder}
            className="w-full min-h-[44px] pl-10 pr-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-raised)] text-sm text-[var(--ink-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--leaf-primary)]"
          />
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="h-28 rounded-2xl bg-[var(--surface)] border border-[var(--border-hairline)]"
            />
          ))}
        </div>
      ) : error ? (
        <div className="p-5 rounded-2xl bg-[var(--alert-soft)] text-[var(--alert-clay)] text-sm">
          {error}
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-8 rounded-2xl bg-[var(--surface)] text-center text-sm text-[var(--ink-secondary)]">
          No matching entries found.
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => {
            const expanded = expandedId === item.id;
            const title = isTamil ? item.nameTa : item.nameEn;
            const altTitle = isTamil ? item.nameEn : item.nameTa;
            const cropLabel = isTamil ? item.cropTa : item.cropEn;
            const summary = isTamil ? item.summaryTa : item.summaryEn;
            const symptoms = isTamil ? item.symptomsTa : item.symptomsEn;
            const prevention = isTamil ? item.preventionTa : item.preventionEn;
            const hygiene = isTamil ? item.hygieneTa : item.hygieneEn;
            const expertNote = isTamil ? item.whenToCallExpertTa : item.whenToCallExpertEn;

            return (
              <div
                key={item.id}
                className="rounded-2xl bg-[var(--surface-raised)] border border-[var(--border-hairline)] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(expanded ? null : item.id)}
                  aria-expanded={expanded}
                  className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 hover:bg-[var(--canvas)] transition-colors cursor-pointer"
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]">
                      <span>{cropLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 font-medium text-[var(--ink-secondary)]">
                        {item.isHealthy ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-[var(--leaf-primary)]" />
                        ) : (
                          <AlertTriangle className="w-3.5 h-3.5 text-[var(--harvest-accent)]" />
                        )}
                        {item.isHealthy ? t.severityHealthy : altTitle}
                      </span>
                    </div>
                    <h2 className="font-display text-lg sm:text-xl font-semibold text-[var(--ink-primary)]">
                      {title}
                    </h2>
                    <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">{summary}</p>
                  </div>
                  <div className="shrink-0 mt-1 text-[var(--ink-muted)]">
                    {expanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </div>
                </button>

                {expanded && (
                  <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-[var(--border-hairline)] grid grid-cols-1 md:grid-cols-3 gap-6 bg-[var(--canvas)]">
                    <div className="space-y-2">
                      <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
                        {t.symptomsHeading}
                      </h3>
                      <ul className="space-y-1.5 text-sm text-[var(--ink-secondary)] list-disc pl-5">
                        {symptoms.map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
                        {t.tabPrevention}
                      </h3>
                      <ul className="space-y-1.5 text-sm text-[var(--ink-secondary)] list-disc pl-5">
                        {prevention.map((p, i) => (
                          <li key={i}>{p}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-2">
                        <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
                          {t.tabHygiene}
                        </h3>
                        <ul className="space-y-1.5 text-sm text-[var(--ink-secondary)] list-disc pl-5">
                          {hygiene.map((h, i) => (
                            <li key={i}>{h}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="pt-2 border-t border-[var(--border-hairline)] space-y-1">
                        <h3 className="text-xs font-semibold text-[var(--ink-primary)]">
                          {t.expertAdviceHeading}
                        </h3>
                        <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                          {expertNote}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
