import { Globe } from 'lucide-react';
import { LANGUAGE_OPTIONS } from '../i18n/translations.ts';
import type { LanguageCode } from '../types.ts';

interface LanguageBarProps {
  language: LanguageCode;
  onChange: (lang: LanguageCode) => void;
}

export function LanguageBar({ language, onChange }: LanguageBarProps) {
  return (
    <div
      className="flex items-center gap-2 overflow-x-auto no-scrollbar py-2"
      role="group"
      aria-label="Language selection"
    >
      <Globe className="w-4 h-4 text-[var(--ink-muted)] shrink-0" aria-hidden="true" />
      <div className="flex items-center gap-1 p-1 rounded-lg bg-[var(--surface)] border border-[var(--border-hairline)]">
        {LANGUAGE_OPTIONS.map((opt) => {
          const active = opt.code === language;
          return (
            <button
              key={opt.code}
              type="button"
              onClick={() => onChange(opt.code)}
              aria-pressed={active}
              className={`min-h-[36px] px-3 py-1 rounded-md text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active
                  ? 'bg-[var(--leaf-primary)] text-white shadow-sm'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-white/70'
              }`}
            >
              {opt.nativeLabel}
            </button>
          );
        })}
      </div>
    </div>
  );
}
