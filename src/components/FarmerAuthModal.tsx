import { useState, type FormEvent } from 'react';
import { Phone, User, MapPin, X } from 'lucide-react';
import type { UIStrings } from '../i18n/translations.ts';
import type { FarmerProfile } from '../types.ts';
import { PaiyirLogo } from './PaiyirLogo.tsx';

interface FarmerAuthModalProps {
  isOpen: boolean;
  t: UIStrings;
  onClose: () => void;
  onSuccess: (farmer: FarmerProfile, token: string) => void;
}

export function FarmerAuthModal({ isOpen, t, onClose, onSuccess }: FarmerAuthModalProps) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [district, setDistrict] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const digits = mobile.replace(/[^\d]/g, '');

    if (trimmedName.length < 2) {
      setError(t.authErrorName);
      return;
    }
    if (digits.length < 10 || digits.length > 15) {
      setError(t.authErrorMobile);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          mobile: digits,
          district: district.trim() || undefined,
        }),
      });
      const data = (await res.json()) as {
        farmer?: FarmerProfile;
        token?: string;
        error?: string;
      };
      if (!res.ok || !data.farmer || !data.token) {
        setError(data.error || t.authErrorMobile);
        return;
      }
      onSuccess(data.farmer, data.token);
      onClose();
    } catch {
      setError(t.authErrorMobile);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0d2417]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="farmer-auth-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-[var(--surface-raised)] border border-[var(--border-hairline)] p-6 sm:p-8 shadow-xl animate-fade-lift">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <PaiyirLogo className="w-10 h-10 shrink-0" />
            <div>
              <h2
                id="farmer-auth-title"
                className="font-display text-xl font-semibold text-[var(--ink-primary)]"
              >
                {t.authTitle}
              </h2>
              <p className="text-xs text-[var(--ink-muted)] mt-0.5">{t.brandName}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.authCancelBtn}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[var(--ink-muted)] hover:bg-[var(--surface)] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm text-[var(--ink-secondary)] leading-relaxed mb-6">
          {t.authSubtitle}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="farmer-name"
              className="block text-sm font-medium text-[var(--ink-primary)] mb-1.5"
            >
              {t.authNameLabel}
            </label>
            <div className="relative">
              <User
                className="w-4 h-4 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="farmer-name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.authNamePlaceholder}
                className="w-full min-h-[48px] pl-10 pr-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] text-[var(--ink-primary)] text-base focus:outline-none focus:ring-2 focus:ring-[var(--leaf-primary)] focus:border-[var(--leaf-primary)]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="farmer-mobile"
              className="block text-sm font-medium text-[var(--ink-primary)] mb-1.5"
            >
              {t.authMobileLabel}
            </label>
            <div className="relative">
              <Phone
                className="w-4 h-4 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="farmer-mobile"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder={t.authMobilePlaceholder}
                className="w-full min-h-[48px] pl-10 pr-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] text-[var(--ink-primary)] text-base tabular-nums focus:outline-none focus:ring-2 focus:ring-[var(--leaf-primary)] focus:border-[var(--leaf-primary)]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="farmer-district"
              className="block text-sm font-medium text-[var(--ink-primary)] mb-1.5"
            >
              {t.authDistrictLabel}
            </label>
            <div className="relative">
              <MapPin
                className="w-4 h-4 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="farmer-district"
                type="text"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                placeholder={t.authDistrictPlaceholder}
                className="w-full min-h-[48px] pl-10 pr-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] text-[var(--ink-primary)] text-base focus:outline-none focus:ring-2 focus:ring-[var(--leaf-primary)] focus:border-[var(--leaf-primary)]"
              />
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="px-4 py-3 rounded-xl bg-[var(--alert-soft)] border border-[#e7bcb6] text-sm text-[var(--alert-clay)]"
            >
              {error}
            </div>
          )}

          <p className="text-xs text-[var(--ink-muted)] leading-relaxed">{t.authPrivacyNote}</p>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[48px] px-5 py-2.5 rounded-xl border border-[var(--border-hairline)] text-sm font-medium text-[var(--ink-secondary)] hover:bg-[var(--surface)] transition-colors cursor-pointer"
            >
              {t.authCancelBtn}
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 min-h-[48px] px-6 py-2.5 rounded-xl bg-[var(--leaf-primary)] hover:bg-[var(--leaf-primary-hover)] disabled:opacity-60 text-sm font-semibold text-white transition-colors cursor-pointer"
            >
              {submitting ? '...' : t.authSubmitBtn}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
