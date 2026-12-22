import { useEffect, useRef, useState, type ChangeEvent, type DragEvent } from 'react';
import {
  Camera,
  Upload,
  Trash2,
  Loader2,
  Sparkles,
  RefreshCw,
  ImagePlus,
  X,
  AlertCircle,
} from 'lucide-react';
import type { UIStrings } from '../i18n/translations.ts';
import type {
  GrowthStage,
  HistoryRecord,
  MoistureCondition,
  ScanContextInput,
} from '../types.ts';
import { validateAndPrepareLeafImage } from '../utils/image.ts';

interface ScannerViewProps {
  t: UIStrings;
  initialMode?: 'upload' | 'camera' | null;
  followUpRecord?: HistoryRecord | null;
  analyzing: boolean;
  serverError: string | null;
  onCancelFollowUp: () => void;
  onAnalyze: (imageDataUrl: string, context: ScanContextInput) => void;
}

export function ScannerView({
  t,
  initialMode,
  followUpRecord,
  analyzing,
  serverError,
  onCancelFollowUp,
  onAnalyze,
}: ScannerViewProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>('');
  const [isDragging, setIsDragging] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [cameraOpen, setCameraOpen] = useState(false);

  const [cropHint, setCropHint] = useState(followUpRecord?.diagnosis.cropNameEn ?? '');
  const [plotLabel, setPlotLabel] = useState(followUpRecord?.diagnosis.plotLabel ?? '');
  const [growthStage, setGrowthStage] = useState<GrowthStage | ''>(
    followUpRecord?.diagnosis.growthStage ?? '',
  );
  const [moisture, setMoisture] = useState<MoistureCondition | ''>(
    followUpRecord?.diagnosis.moisture ?? '',
  );

  useEffect(() => {
    if (followUpRecord) {
      setCropHint(followUpRecord.diagnosis.cropNameEn || '');
      setPlotLabel(followUpRecord.diagnosis.plotLabel || '');
    }
  }, [followUpRecord]);

  useEffect(() => {
    if (initialMode === 'camera' && !previewUrl) {
      // Gently prompt live camera only if supported
      if (typeof navigator.mediaDevices?.getUserMedia === 'function') {
        void openLiveCamera();
      }
    }
    return () => {
      stopCameraStream();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function stopCameraStream() {
    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) {
        track.stop();
      }
      streamRef.current = null;
    }
    setCameraOpen(false);
  }

  async function openLiveCamera() {
    setValidationError(null);
    if (typeof navigator.mediaDevices?.getUserMedia !== 'function') {
      cameraInputRef.current?.click();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
        audio: false,
      });
      streamRef.current = stream;
      setCameraOpen(true);
      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      });
    } catch {
      setValidationError(t.errCameraDenied);
      cameraInputRef.current?.click();
    }
  }

  function captureFrameFromVideo() {
    const video = videoRef.current;
    if (!video || !video.videoWidth || !video.videoHeight) return;
    const scale = Math.min(1, 1024 / Math.max(video.videoWidth, video.videoHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(video.videoWidth * scale);
    canvas.height = Math.round(video.videoHeight * scale);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.88);
    setPreviewUrl(dataUrl);
    setFileName('camera-capture.jpg');
    setValidationError(null);
    stopCameraStream();
  }

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setValidationError(null);
    const result = await validateAndPrepareLeafImage(file);
    if (!result.ok) {
      if (result.error === 'invalidType') setValidationError(t.errInvalidType);
      else setValidationError(t.errReadImage);
      return;
    }
    setPreviewUrl(result.image.dataUrl);
    setFileName(result.image.fileName);
  }

  function onInputChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    void handleFile(file);
    e.target.value = '';
  }

  function onDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    void handleFile(file);
  }

  function handleSubmit() {
    if (!previewUrl) {
      setValidationError(t.errNoImage);
      return;
    }
    setValidationError(null);
    onAnalyze(previewUrl, {
      cropHint,
      plotLabel,
      growthStage,
      moisture,
    });
  }

  const stageOptions: { key: GrowthStage; label: string }[] = [
    { key: 'seedling', label: t.stageSeedling },
    { key: 'vegetative', label: t.stageVegetative },
    { key: 'flowering', label: t.stageFlowering },
    { key: 'fruiting', label: t.stageFruiting },
    { key: 'harvest', label: t.stageHarvest },
  ];

  const moistureOptions: { key: MoistureCondition; label: string }[] = [
    { key: 'dry', label: t.moistDry },
    { key: 'normal', label: t.moistNormal },
    { key: 'humid', label: t.moistHumid },
    { key: 'recentRain', label: t.moistRecentRain },
  ];

  return (
    <div className="space-y-8 pb-10">
      <div className="space-y-2 max-w-2xl">
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)]">
          {t.scannerTitle}
        </h1>
        <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
          {t.scannerSubtitle}
        </p>
      </div>

      {followUpRecord && (
        <div className="p-4 rounded-2xl bg-[var(--leaf-soft)] border border-[#b9d6be] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <RefreshCw className="w-5 h-5 text-[var(--leaf-primary)] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-[var(--ink-primary)]">{t.followUpBanner}</p>
              <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
                {followUpRecord.diagnosis.cropName} · {followUpRecord.diagnosis.diseaseName} ·{' '}
                {new Date(followUpRecord.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onCancelFollowUp}
            className="self-end sm:self-center min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium text-[var(--ink-secondary)] hover:bg-white/70 cursor-pointer"
          >
            {t.cancelCameraBtn}
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Image capture & upload column */}
        <div className="lg:col-span-7 space-y-4">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={onInputChange}
            className="hidden"
          />
          <input
            ref={cameraInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={onInputChange}
            className="hidden"
          />

          {cameraOpen ? (
            <div className="rounded-2xl overflow-hidden bg-[#102619] border border-[var(--border-hairline)] space-y-0">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="p-4 flex items-center justify-center gap-3 bg-[#102619]">
                <button
                  type="button"
                  onClick={stopCameraStream}
                  className="min-h-[48px] px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                  <span>{t.cancelCameraBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={captureFrameFromVideo}
                  className="min-h-[48px] px-7 py-2.5 rounded-xl bg-white hover:bg-[#eef4ec] text-[var(--ink-primary)] text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Camera className="w-5 h-5" />
                  <span>{t.captureNowBtn}</span>
                </button>
              </div>
            </div>
          ) : previewUrl ? (
            <div className="rounded-2xl overflow-hidden bg-[var(--surface-raised)] border border-[var(--border-hairline)]">
              <div className="relative aspect-[4/3] bg-[var(--surface)]">
                <img
                  src={previewUrl}
                  alt="Selected crop leaf preview"
                  className="w-full h-full object-contain"
                />
                {analyzing && (
                  <div className="absolute inset-0 overflow-hidden bg-[#0e2a1b]/55 backdrop-blur-[1px] flex flex-col items-center justify-center p-6 text-center text-white">
                    {/* Precision optical reticle corners */}
                    <div className="pointer-events-none absolute inset-6 sm:inset-10">
                      <span className="absolute top-0 left-0 w-7 h-7 border-t-2 border-l-2 border-emerald-300/90 rounded-tl-md" />
                      <span className="absolute top-0 right-0 w-7 h-7 border-t-2 border-r-2 border-emerald-300/90 rounded-tr-md" />
                      <span className="absolute bottom-0 left-0 w-7 h-7 border-b-2 border-l-2 border-emerald-300/90 rounded-bl-md" />
                      <span className="absolute bottom-0 right-0 w-7 h-7 border-b-2 border-r-2 border-emerald-300/90 rounded-br-md" />
                      <div className="scan-beam absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-emerald-300 to-transparent shadow-[0_0_16px_rgba(110,231,183,0.9)]" />
                    </div>
                    <Loader2 className="w-9 h-9 animate-spin mb-3 text-emerald-200" aria-hidden="true" />
                    <p className="text-lg font-semibold">{t.analyzingTitle}</p>
                    <p className="text-sm text-white/85 mt-1.5 max-w-sm">{t.analyzingHint}</p>
                  </div>
                )}
              </div>
              <div className="p-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)]">
                <p className="text-xs text-[var(--ink-muted)] truncate max-w-[200px]">{fileName}</p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={analyzing}
                    onClick={() => fileInputRef.current?.click()}
                    className="min-h-[40px] px-3.5 py-2 rounded-lg border border-[var(--border-hairline)] text-xs sm:text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--surface)] disabled:opacity-50 cursor-pointer"
                  >
                    {t.replacePhotoBtn}
                  </button>
                  <button
                    type="button"
                    disabled={analyzing}
                    onClick={() => {
                      setPreviewUrl(null);
                      setFileName('');
                    }}
                    className="min-h-[40px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium text-[var(--alert-clay)] hover:bg-[var(--alert-soft)] disabled:opacity-50 inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                    <span>{t.removePhotoBtn}</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={onDrop}
              className={`rounded-2xl border-2 border-dashed p-8 sm:p-12 text-center transition-colors ${
                isDragging
                  ? 'border-[var(--leaf-primary)] bg-[var(--leaf-soft)]'
                  : 'border-[var(--border-strong)] bg-[var(--surface)]'
              }`}
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-[var(--surface-raised)] border border-[var(--border-hairline)] flex items-center justify-center">
                <ImagePlus className="w-7 h-7 text-[var(--leaf-primary)]" aria-hidden="true" />
              </div>
              <p className="text-base sm:text-lg font-semibold text-[var(--ink-primary)]">
                {t.dropzoneTitle}
              </p>
              <p className="text-xs sm:text-sm text-[var(--ink-muted)] mt-1.5">{t.dropzoneHint}</p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full sm:w-auto min-h-[48px] px-6 py-2.5 rounded-xl bg-[var(--leaf-primary)] hover:bg-[var(--leaf-primary-hover)] text-white text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Upload className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.uploadBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => void openLiveCamera()}
                  className="w-full sm:w-auto min-h-[48px] px-6 py-2.5 rounded-xl bg-[var(--surface-raised)] hover:bg-white border border-[var(--border-strong)] text-[var(--ink-primary)] text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Camera className="w-4 h-4 shrink-0 text-[var(--leaf-primary)]" aria-hidden="true" />
                  <span>{t.liveCameraBtn}</span>
                </button>
              </div>
            </div>
          )}

          {(validationError || serverError) && (
            <div
              role="alert"
              className="p-4 rounded-xl bg-[var(--alert-soft)] border border-[#e7bcb6] flex items-start gap-2.5 text-sm text-[var(--alert-clay)]"
            >
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{validationError || serverError}</span>
            </div>
          )}
        </div>

        {/* Field context triage column */}
        <div className="lg:col-span-5 rounded-2xl bg-[var(--surface-raised)] border border-[var(--border-hairline)] p-5 sm:p-6 space-y-5">
          <h2 className="text-base font-semibold text-[var(--ink-primary)]">{t.contextHeading}</h2>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="crop-hint"
                className="block text-sm font-medium text-[var(--ink-secondary)] mb-1.5"
              >
                {t.cropHintLabel}
              </label>
              <input
                id="crop-hint"
                type="text"
                value={cropHint}
                onChange={(e) => setCropHint(e.target.value)}
                placeholder={t.cropHintPlaceholder}
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] text-sm text-[var(--ink-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--leaf-primary)]"
              />
              <div className="flex flex-wrap gap-1.5 mt-2">
                {['Tomato', 'Paddy', 'Banana', 'Pepper', 'Potato', 'Coconut'].map((chip) => {
                  const selected = cropHint.toLowerCase() === chip.toLowerCase();
                  return (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => setCropHint(selected ? '' : chip)}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[var(--leaf-soft)] border-[var(--leaf-primary)] text-[var(--leaf-primary)]'
                          : 'bg-[var(--surface)] border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:border-[var(--leaf-primary)]'
                      }`}
                    >
                      {chip}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="plot-label"
                className="block text-sm font-medium text-[var(--ink-secondary)] mb-1.5"
              >
                {t.plotLabel}
              </label>
              <input
                id="plot-label"
                type="text"
                value={plotLabel}
                onChange={(e) => setPlotLabel(e.target.value)}
                placeholder={t.plotPlaceholder}
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] text-sm text-[var(--ink-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--leaf-primary)]"
              />
            </div>

            <div>
              <p className="text-sm font-medium text-[var(--ink-secondary)] mb-2">{t.stageLabel}</p>
              <div className="flex flex-wrap gap-1.5">
                {stageOptions.map((opt) => {
                  const active = growthStage === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setGrowthStage(active ? '' : opt.key)}
                      aria-pressed={active}
                      className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[var(--leaf-primary)] border-[var(--leaf-primary)] text-white'
                          : 'bg-[var(--canvas)] border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:border-[var(--leaf-primary)]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-[var(--ink-secondary)] mb-2">
                {t.moistureLabel}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {moistureOptions.map((opt) => {
                  const active = moisture === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setMoisture(active ? '' : opt.key)}
                      aria-pressed={active}
                      className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[var(--leaf-primary)] border-[var(--leaf-primary)] text-white'
                          : 'bg-[var(--canvas)] border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:border-[var(--leaf-primary)]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <button
            type="button"
            disabled={analyzing || !previewUrl}
            onClick={handleSubmit}
            className="w-full min-h-[52px] px-6 py-3 rounded-xl bg-[var(--leaf-primary)] hover:bg-[var(--leaf-primary-hover)] disabled:opacity-50 disabled:cursor-not-allowed text-white text-base font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            {analyzing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                <span>{t.analyzingTitle}</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" aria-hidden="true" />
                <span>{t.analyzeBtn}</span>
              </>
            )}
          </button>

          <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
            {t.preliminaryDisclaimer}
          </p>
        </div>
      </div>
    </div>
  );
}
