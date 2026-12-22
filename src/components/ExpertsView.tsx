import { useEffect, useState } from 'react';
import { Phone, ExternalLink, Search, ShieldCheck, Clock, MapPin, Languages, Copy, Check } from 'lucide-react';
import type { UIStrings } from '../i18n/translations.ts';
import type { ExpertResource, LanguageCode } from '../types.ts';

interface ExpertsViewProps {
  t: UIStrings;
  language: LanguageCode;
}

export function ExpertsView({ t, language }: ExpertsViewProps) {
  const [experts, setExperts] = useState<ExpertResource[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (category !== 'all') params.set('category', category);
        if (query.trim()) params.set('q', query.trim());
        const res = await fetch(`/api/experts?${params.toString()}`);
        if (!res.ok) return;
        const data = (await res.json()) as { experts: ExpertResource[] };
        if (!cancelled) {
          setExperts(data.experts ?? []);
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
  }, [category, query]);

  const isTamil = language === 'ta';

  const categories = [
    { key: 'all', label: t.filterAll },
    { key: 'helpline', label: t.catHelpline },
    { key: 'university', label: t.catUniversity },
    { key: 'portal', label: t.catPortal },
    { key: 'fieldCenter', label: t.catFieldCenter },
  ];

  function getCategoryLabel(cat: ExpertResource['category']): string {
    switch (cat) {
      case 'helpline':
        return t.catHelpline;
      case 'university':
        return t.catUniversity;
      case 'portal':
        return t.catPortal;
      case 'fieldCenter':
        return t.catFieldCenter;
    }
  }

  return (
    <div className="space-y-8 pb-12">
      <div className="space-y-2 max-w-2xl">
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)]">
          {t.expertsTitle}
        </h1>
        <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
          {t.expertsSubtitle}
        </p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-1 p-1 rounded-xl bg-[var(--surface)] border border-[var(--border-hairline)] overflow-x-auto no-scrollbar">
          {categories.map((cat) => {
            const active = category === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setCategory(cat.key)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-white text-[var(--ink-primary)] shadow-sm'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {cat.label}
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
            placeholder={t.expertsSearchPlaceholder}
            className="w-full min-h-[44px] pl-10 pr-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-raised)] text-sm text-[var(--ink-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--leaf-primary)]"
          />
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="h-48 rounded-2xl bg-[var(--surface)] border border-[var(--border-hairline)]"
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {experts.map((res) => (
            <article
              key={res.id}
              className="flex flex-col justify-between p-6 rounded-2xl bg-[var(--surface-raised)] border border-[var(--border-hairline)] space-y-5"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]">
                  <span className="font-medium text-[var(--leaf-primary)]">
                    {getCategoryLabel(res.category)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[var(--leaf-primary)]" aria-hidden="true" />
                    {t.verifiedLabel}
                  </span>
                </div>

                <div>
                  <h2 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                    {isTamil ? res.nameTa : res.nameEn}
                  </h2>
                  <p className="text-sm text-[var(--ink-muted)] mt-0.5">
                    {isTamil ? res.organizationTa : res.organizationEn}
                  </p>
                </div>

                <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                  {isTamil ? res.descriptionTa : res.descriptionEn}
                </p>

                <div className="space-y-1.5 pt-2 border-t border-[var(--border-hairline)] text-xs text-[var(--ink-secondary)]">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 shrink-0 text-[var(--ink-muted)] mt-0.5" aria-hidden="true" />
                    <span>{isTamil ? res.regionTa : res.regionEn}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Languages className="w-4 h-4 shrink-0 text-[var(--ink-muted)] mt-0.5" aria-hidden="true" />
                    <span>{isTamil ? res.languagesTa : res.languagesEn}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Clock className="w-4 h-4 shrink-0 text-[var(--ink-muted)] mt-0.5" aria-hidden="true" />
                    <span>{isTamil ? res.hoursTa : res.hoursEn}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-2">
                {res.phone && (
                  <>
                    <a
                      href={`tel:${res.phone.replace(/[^\d+]/g, '')}`}
                      className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[var(--leaf-primary)] hover:bg-[var(--leaf-primary-hover)] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                    >
                      <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        {t.callNowBtn} · <span className="tabular-nums">{res.phone}</span>
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        if (!res.phone) return;
                        void navigator.clipboard?.writeText(res.phone).then(() => {
                          setCopiedId(res.id);
                          window.setTimeout(() => setCopiedId((c) => (c === res.id ? null : c)), 1800);
                        });
                      }}
                      aria-label="Copy phone number"
                      className="min-h-[46px] min-w-[46px] flex items-center justify-center rounded-xl bg-[var(--surface)] hover:bg-[var(--leaf-soft)] border border-[var(--border-hairline)] text-[var(--ink-primary)] cursor-pointer"
                    >
                      {copiedId === res.id ? (
                        <Check className="w-4 h-4 text-[var(--leaf-primary)]" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </>
                )}
                {res.website && (
                  <a
                    href={res.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[var(--surface)] hover:bg-[var(--leaf-soft)] border border-[var(--border-hairline)] text-[var(--ink-primary)] text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <span>{t.visitPortalBtn}</span>
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
