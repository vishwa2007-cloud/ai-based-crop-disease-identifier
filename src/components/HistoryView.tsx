import { useState } from 'react';
import {
  Camera,
  Bookmark,
  RefreshCw,
  Trash2,
  Eye,
  LogIn,
  CheckCircle2,
  AlertTriangle,
  Search,
} from 'lucide-react';
import type { UIStrings } from '../i18n/translations.ts';
import type { FarmerProfile, HistoryRecord } from '../types.ts';

interface HistoryViewProps {
  t: UIStrings;
  farmer: FarmerProfile | null;
  records: HistoryRecord[];
  onOpenLogin: () => void;
  onStartScan: () => void;
  onViewRecord: (record: HistoryRecord) => void;
  onRescanRecord: (record: HistoryRecord) => void;
  onToggleSaveRecord: (record: HistoryRecord) => void;
  onDeleteRecord: (recordId: string) => void;
}

export function HistoryView({
  t,
  farmer,
  records,
  onOpenLogin,
  onStartScan,
  onViewRecord,
  onRescanRecord,
  onToggleSaveRecord,
  onDeleteRecord,
}: HistoryViewProps) {
  const [filter, setFilter] = useState<'all' | 'saved'>('all');
  const [query, setQuery] = useState('');

  if (!farmer) {
    return (
      <div className="py-12 flex flex-col items-center justify-center text-center space-y-5 max-w-md mx-auto">
        <div className="w-16 h-16 rounded-2xl bg-[var(--leaf-soft)] flex items-center justify-center">
          <LogIn className="w-7 h-7 text-[var(--leaf-primary)]" aria-hidden="true" />
        </div>
        <h1 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
          {t.historySignedOutTitle}
        </h1>
        <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
          {t.historySignedOutBody}
        </p>
        <button
          type="button"
          onClick={onOpenLogin}
          className="min-h-[48px] px-7 py-2.5 rounded-xl bg-[var(--leaf-primary)] hover:bg-[var(--leaf-primary-hover)] text-white text-sm font-semibold cursor-pointer"
        >
          {t.loginBtn}
        </button>
      </div>
    );
  }

  const healthyCount = records.filter((r) => r.diagnosis.isHealthy).length;
  const attentionCount = records.filter((r) => !r.diagnosis.isHealthy).length;
  const savedCount = records.filter((r) => r.saved).length;

  const displayed = records
    .filter((r) => (filter === 'saved' ? r.saved : true))
    .filter((r) => {
      if (!query.trim()) return true;
      const hay = [
        r.diagnosis.cropName,
        r.diagnosis.cropNameEn,
        r.diagnosis.diseaseName,
        r.diagnosis.diseaseNameEn,
        r.diagnosis.plotLabel ?? '',
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(query.trim().toLowerCase());
    });

  return (
    <div className="space-y-7 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)]">
            {t.historyTitle}
          </h1>
          <p className="text-sm text-[var(--ink-secondary)]">
            {farmer.name} · <span className="tabular-nums">{farmer.mobile}</span>
            {farmer.district ? ` · ${farmer.district}` : ''}
          </p>
        </div>

        <button
          type="button"
          onClick={onStartScan}
          className="self-start sm:self-auto min-h-[44px] px-5 py-2 rounded-xl bg-[var(--leaf-primary)] hover:bg-[var(--leaf-primary-hover)] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
        >
          <Camera className="w-4 h-4" aria-hidden="true" />
          <span>{t.uploadBtn}</span>
        </button>
      </div>

      {/* Live Field Health Overview Strip */}
      {records.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          <div className="p-4 rounded-2xl glass-botanical">
            <p className="text-xs text-[var(--ink-muted)]">{t.historyFilterAll}</p>
            <p className="font-display text-2xl font-semibold text-[var(--ink-primary)] tabular-nums mt-1">
              {records.length}
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-[var(--leaf-soft)] border border-[#b7d6bd]">
            <p className="text-xs text-[var(--leaf-primary)]">{t.severityHealthy}</p>
            <p className="font-display text-2xl font-semibold text-[var(--leaf-primary)] tabular-nums mt-1">
              {healthyCount}
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-[var(--harvest-soft)] border border-[#e5cf9c]">
            <p className="text-xs text-[var(--harvest-accent)]">{t.severityModerate}</p>
            <p className="font-display text-2xl font-semibold text-[var(--harvest-accent)] tabular-nums mt-1">
              {attentionCount}
            </p>
          </div>
          <div className="p-4 rounded-2xl glass-botanical">
            <p className="text-xs text-[var(--ink-muted)]">{t.historyFilterSaved}</p>
            <p className="font-display text-2xl font-semibold text-[var(--ink-primary)] tabular-nums mt-1">
              {savedCount}
            </p>
          </div>
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-1 p-1 rounded-xl bg-[var(--surface)] border border-[var(--border-hairline)] self-start">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`min-h-[40px] px-4 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap cursor-pointer ${
              filter === 'all'
                ? 'bg-white text-[var(--ink-primary)] shadow-sm'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            {t.historyFilterAll} ({records.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('saved')}
            className={`min-h-[40px] px-4 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap cursor-pointer ${
              filter === 'saved'
                ? 'bg-white text-[var(--ink-primary)] shadow-sm'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            {t.historyFilterSaved} ({savedCount})
          </button>
        </div>

        {records.length > 0 && (
          <div className="relative w-full md:w-72">
            <Search
              className="w-4 h-4 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.guideSearchPlaceholder}
              className="w-full min-h-[42px] pl-10 pr-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-raised)] text-sm text-[var(--ink-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--leaf-primary)]"
            />
          </div>
        )}
      </div>

      {displayed.length === 0 ? (
        <div className="p-10 rounded-2xl bg-[var(--surface)] border border-[var(--border-hairline)] text-center space-y-4">
          <p className="font-display text-xl font-semibold text-[var(--ink-primary)]">
            {t.historyEmptyTitle}
          </p>
          <p className="text-sm text-[var(--ink-secondary)]">{t.historyEmptyBody}</p>
          <button
            type="button"
            onClick={onStartScan}
            className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[var(--leaf-primary)] hover:bg-[var(--leaf-primary-hover)] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
          >
            <Camera className="w-4 h-4" aria-hidden="true" />
            <span>{t.uploadBtn}</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayed.map((record) => {
            const { diagnosis } = record;
            return (
              <article
                key={record.id}
                className="flex flex-col rounded-2xl bg-[var(--surface-raised)] border border-[var(--border-hairline)] hover:border-[var(--leaf-primary)]/60 transition-colors overflow-hidden"
              >
                <div className="aspect-[16/10] w-full bg-[var(--surface)] overflow-hidden">
                  <img
                    src={record.imageDataUrl}
                    alt={`${diagnosis.cropName} scan`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--ink-muted)]">
                      <span>{diagnosis.cropName}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {new Date(record.createdAt).toLocaleDateString()}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{diagnosis.confidence}%</span>
                    </div>
                    <h2 className="font-display text-lg font-semibold text-[var(--ink-primary)] line-clamp-2">
                      {diagnosis.diseaseName}
                    </h2>
                    <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--ink-secondary)]">
                      {diagnosis.isHealthy ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-[var(--leaf-primary)]" />
                      ) : (
                        <AlertTriangle className="w-3.5 h-3.5 text-[var(--harvest-accent)]" />
                      )}
                      <span>
                        {diagnosis.isHealthy
                          ? t.severityHealthy
                          : diagnosis.isUncertain
                            ? t.severityUnknown
                            : diagnosis.plotLabel || diagnosis.cropNameEn}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[var(--border-hairline)]">
                    <button
                      type="button"
                      onClick={() => onViewRecord(record)}
                      className="flex-1 min-h-[40px] px-3 py-1.5 rounded-lg bg-[var(--surface)] hover:bg-[var(--leaf-soft)] text-xs font-semibold text-[var(--ink-primary)] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.viewResultBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onRescanRecord(record)}
                      title={t.rescanBtn}
                      aria-label={t.rescanBtn}
                      className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--leaf-primary)] hover:bg-[var(--leaf-soft)] cursor-pointer"
                    >
                      <RefreshCw className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleSaveRecord(record)}
                      title={t.saveToDiaryBtn}
                      aria-label={t.saveToDiaryBtn}
                      className={`min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg border border-[var(--border-hairline)] cursor-pointer ${
                        record.saved
                          ? 'bg-[var(--leaf-soft)] text-[var(--leaf-primary)]'
                          : 'text-[var(--ink-muted)] hover:bg-[var(--surface)]'
                      }`}
                    >
                      <Bookmark className={`w-4 h-4 ${record.saved ? 'fill-current' : ''}`} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteRecord(record.id)}
                      title={t.deleteBtn}
                      aria-label={t.deleteBtn}
                      className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--alert-clay)] hover:bg-[var(--alert-soft)] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
