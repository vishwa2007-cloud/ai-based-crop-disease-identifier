import { Camera, Upload, Volume2, RefreshCw, Compass, Sprout, ArrowRight, Phone } from 'lucide-react';
import type { UIStrings } from '../i18n/translations.ts';
import type { AppView } from '../types.ts';

const HERO_IMG = '/src/assets/images/hero_tamil_farmland_1797911886562.jpg';
const FARMER_IMG = '/src/assets/images/farmer_field_scan_1797911888580.jpg';
const TOMATO_IMG = '/src/assets/images/crop_tomato_leaves_1797911885584.jpg';
const PEPPER_IMG = '/src/assets/images/crop_pepper_leaves_1797911888985.jpg';
const POTATO_IMG = '/src/assets/images/crop_potato_leaves_1797911889249.jpg';

interface HomeViewProps {
  t: UIStrings;
  onStartScan: (mode: 'upload' | 'camera') => void;
  onNavigate: (view: AppView, cropFilter?: 'tomato' | 'pepper' | 'potato' | 'all') => void;
}

export function HomeView({ t, onStartScan, onNavigate }: HomeViewProps) {
  const crops = [
    {
      key: 'tomato' as const,
      name: t.cropTomato,
      note: t.cropTomatoNote,
      image: TOMATO_IMG,
      alt: 'Fresh green tomato leaves with morning dewdrops',
    },
    {
      key: 'pepper' as const,
      name: t.cropPepper,
      note: t.cropPepperNote,
      image: PEPPER_IMG,
      alt: 'Healthy green pepper and chili leaves on plant',
    },
    {
      key: 'potato' as const,
      name: t.cropPotato,
      note: t.cropPotatoNote,
      image: POTATO_IMG,
      alt: 'Lush green potato foliage growing in fertile ridges',
    },
  ];

  const steps = [
    { title: t.step1Title, body: t.step1Body },
    { title: t.step2Title, body: t.step2Body },
    { title: t.step3Title, body: t.step3Body },
    { title: t.step4Title, body: t.step4Body },
  ];

  const differentiators = [
    { icon: Sprout, title: t.unique1Title, body: t.unique1Body },
    { icon: Volume2, title: t.unique2Title, body: t.unique2Body },
    { icon: RefreshCw, title: t.unique3Title, body: t.unique3Body },
    { icon: Compass, title: t.unique4Title, body: t.unique4Body },
  ];

  return (
    <div className="space-y-16 sm:space-y-24 pb-12">
      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch pt-2 sm:pt-4">
        <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
          <div className="space-y-2">
            <p className="text-sm font-medium text-[var(--leaf-primary)]">
              {t.brandName} · {t.brandSub}
            </p>
            <h1 className="font-display text-[clamp(2rem,4vw,3.35rem)] font-semibold leading-[1.18] tracking-tight text-[var(--ink-primary)]">
              {t.tagline}
            </h1>
            <p className="text-sm text-[var(--ink-muted)]">{t.taglineAlt}</p>
          </div>

          <div className="space-y-3 max-w-xl">
            <p className="text-lg sm:text-xl font-medium text-[var(--ink-primary)] leading-snug">
              {t.heroMessage}
            </p>
            <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
              {t.heroBody}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="button"
              onClick={() => onStartScan('upload')}
              className="min-h-[52px] px-7 py-3 rounded-xl bg-[var(--leaf-primary)] hover:bg-[var(--leaf-primary-hover)] text-white text-base font-semibold inline-flex items-center justify-center gap-2.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Upload className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{t.uploadBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => onStartScan('camera')}
              className="min-h-[52px] px-7 py-3 rounded-xl bg-[var(--surface-raised)] hover:bg-[var(--surface)] text-[var(--ink-primary)] border border-[var(--border-strong)] text-base font-semibold inline-flex items-center justify-center gap-2.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Camera className="w-5 h-5 shrink-0 text-[var(--leaf-primary)]" aria-hidden="true" />
              <span>{t.takePhotoBtn}</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative w-full h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[440px] rounded-2xl overflow-hidden bg-gradient-to-br from-[#e2efe3] to-[#c7dfc9] border border-[var(--border-hairline)]">
            <img
              src={HERO_IMG}
              alt="Lush South Indian farmland and vegetable plots at sunrise"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0d2417]/80 via-[#0d2417]/30 to-transparent p-5 sm:p-6">
              <p className="text-sm font-medium text-white/95">{t.anyCropNoteTitle}</p>
              <p className="text-xs sm:text-sm text-white/80 mt-1 max-w-md">{t.anyCropNoteBody}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Standout Differentiator Section */}
      <section className="border-t border-[var(--border-hairline)] pt-12 sm:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="w-full h-full min-h-[280px] rounded-2xl overflow-hidden bg-gradient-to-br from-[#e7efe3] to-[#d0e0ca] border border-[var(--border-hairline)]">
              <img
                src={FARMER_IMG}
                alt="Farmer inspecting a green crop leaf in morning sunlight"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center space-y-6">
            <div className="space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)]">
                {t.uniqueTitle}
              </h2>
              <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed max-w-2xl">
                {t.uniqueLead}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-2">
              {differentiators.map(({ icon: Icon, title, body }) => (
                <div
                  key={title}
                  className="pt-4 border-t border-[var(--border-hairline)] space-y-1.5"
                >
                  <Icon className="w-5 h-5 text-[var(--leaf-primary)]" aria-hidden="true" />
                  <h3 className="text-base font-semibold text-[var(--ink-primary)]">{title}</h3>
                  <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-t border-[var(--border-hairline)] pt-12 sm:pt-16 space-y-8">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)]">
          {t.howItWorksTitle}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <div
              key={step.title}
              className="p-5 rounded-2xl bg-[var(--surface)] border border-[var(--border-hairline)] space-y-2"
            >
              <h3 className="text-base font-semibold text-[var(--ink-primary)]">{step.title}</h3>
              <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Supported Reference Crops + Any Crop */}
      <section className="border-t border-[var(--border-hairline)] pt-12 sm:pt-16 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)]">
              {t.cropsTitle}
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-secondary)]">{t.cropsSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('guide', 'all')}
            className="self-start sm:self-auto min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--leaf-primary)] hover:underline cursor-pointer whitespace-nowrap"
          >
            <span>{t.navGuide}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {crops.map((crop) => (
            <button
              key={crop.key}
              type="button"
              onClick={() => onNavigate('guide', crop.key)}
              className="group text-left rounded-2xl overflow-hidden bg-[var(--surface-raised)] border border-[var(--border-hairline)] hover:border-[var(--leaf-primary)] transition-colors cursor-pointer"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-[#e2efe3] to-[#cde1cf]">
                <img
                  src={crop.image}
                  alt={crop.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <div className="p-5 space-y-1">
                <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                  {crop.name}
                </h3>
                <p className="text-sm text-[var(--ink-secondary)]">{crop.note}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Agricultural Expert Teaser */}
      <section className="rounded-2xl bg-[var(--ink-primary)] text-white p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <h2 className="font-display text-2xl font-semibold text-white">{t.expertTeaserTitle}</h2>
          <p className="text-sm sm:text-base text-white/85 leading-relaxed">{t.expertTeaserBody}</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <a
            href="tel:18001801551"
            className="min-h-[48px] px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="tabular-nums">1800-180-1551</span>
          </a>
          <button
            type="button"
            onClick={() => onNavigate('experts')}
            className="min-h-[48px] px-6 py-2.5 rounded-xl bg-white hover:bg-[#f0f4ee] text-[var(--ink-primary)] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>{t.expertTeaserBtn}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
