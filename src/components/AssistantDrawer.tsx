import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  X,
  Mic,
  MicOff,
  Send,
  Volume2,
  VolumeX,
  Square,
  RotateCcw,
  AlertCircle,
  MessageCircle,
  Zap,
} from 'lucide-react';
import { getAssistantStrings } from '../i18n/assistantStrings.ts';
import type { AssistantMessage, DiagnosisResult, LanguageCode } from '../types.ts';
import {
  isSpeechRecognitionSupported,
  isSpeechSupported,
  speakAdvisory,
  startVoiceListening,
  stopSpeaking,
  type VoiceListenerHandle,
} from '../utils/speech.ts';
import { PaiyirLogo } from './PaiyirLogo.tsx';

interface AssistantDrawerProps {
  isOpen: boolean;
  language: LanguageCode;
  authToken: string | null;
  diagnosisContext?: DiagnosisResult | null;
  onClose: () => void;
}

function createId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

function VoiceWaveform({ active, colorClass }: { active: boolean; colorClass: string }) {
  const delays = ['0ms', '120ms', '240ms', '180ms', '60ms'];
  return (
    <div className="flex items-end gap-0.5 h-4" aria-hidden="true">
      {delays.map((delay, i) => (
        <span
          key={i}
          className={`w-0.5 h-full rounded-full ${colorClass} ${active ? 'voice-bar' : 'scale-y-[0.35]'}`}
          style={active ? { animationDelay: delay } : undefined}
        />
      ))}
    </div>
  );
}

export function AssistantDrawer({
  isOpen,
  language,
  authToken,
  diagnosisContext,
  onClose,
}: AssistantDrawerProps) {
  const s = getAssistantStrings(language);
  const [messages, setMessages] = useState<AssistantMessage[]>([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [listening, setListening] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const listenerRef = useRef<VoiceListenerHandle | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const scrollEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) {
      listenerRef.current?.stop();
      listenerRef.current = null;
      abortRef.current?.abort();
      abortRef.current = null;
      setListening(false);
      stopSpeaking();
      setSpeakingId(null);
    }
  }, [isOpen]);

  useEffect(() => {
    return () => {
      listenerRef.current?.stop();
      abortRef.current?.abort();
      stopSpeaking();
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, sending, isOpen]);

  if (!isOpen) return null;

  function speakMessage(msgId: string, text: string) {
    if (!isSpeechSupported() || !text.trim()) return;
    if (speakingId === msgId) {
      stopSpeaking();
      setSpeakingId(null);
      return;
    }
    const ok = speakAdvisory(
      text,
      language,
      () => setSpeakingId((curr) => (curr === msgId ? null : curr)),
      () => setSpeakingId((curr) => (curr === msgId ? null : curr)),
    );
    if (ok) {
      setSpeakingId(msgId);
    }
  }

  async function sendMessage(rawText: string) {
    const trimmed = rawText.trim();
    if (!trimmed || sending) return;

    setNotice(null);
    setInput('');
    stopSpeaking();
    setSpeakingId(null);

    const userMsg: AssistantMessage = {
      id: createId('usr'),
      role: 'user',
      text: trimmed,
      createdAt: new Date().toISOString(),
    };
    const replyId = createId('ai');
    const placeholderReply: AssistantMessage = {
      id: replyId,
      role: 'assistant',
      text: '',
      createdAt: new Date().toISOString(),
    };

    const payloadHistory = [...messages, userMsg]
      .slice(-10)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg, placeholderReply]);
    setSending(true);

    const controller = new AbortController();
    abortRef.current = controller;

    let accumulated = '';
    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      if (authToken) {
        headers.Authorization = `Bearer ${authToken}`;
      }

      const res = await fetch('/api/assistant/chat/stream', {
        method: 'POST',
        headers,
        signal: controller.signal,
        body: JSON.stringify({
          language,
          messages: payloadHistory,
          diagnosisContext: diagnosisContext
            ? {
                cropName: diagnosisContext.cropName,
                diseaseName: diagnosisContext.diseaseName,
                confidence: diagnosisContext.confidence,
                severity: diagnosisContext.severity,
                overview: diagnosisContext.overview,
              }
            : null,
        }),
      });

      if (!res.ok || !res.body) {
        throw new Error('STREAM_FAILED');
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';

        for (const rawLine of lines) {
          const line = rawLine.trim();
          if (!line.startsWith('data:')) continue;
          const jsonStr = line.slice(5).trim();
          if (!jsonStr) continue;
          try {
            const event = JSON.parse(jsonStr) as {
              delta?: string;
              done?: boolean;
              error?: string;
            };
            if (event.error) {
              setNotice(event.error);
              break;
            }
            if (event.delta) {
              accumulated += event.delta;
              const snapshot = accumulated;
              setMessages((prev) =>
                prev.map((m) => (m.id === replyId ? { ...m, text: snapshot } : m)),
              );
            }
          } catch {
            // ignore malformed SSE chunk
          }
        }
      }

      if (!accumulated.trim()) {
        setMessages((prev) => prev.filter((m) => m.id !== replyId));
        setNotice((curr) => curr ?? s.errorGeneric);
        return;
      }

      if (autoSpeak && isSpeechSupported()) {
        speakMessage(replyId, accumulated);
      }
    } catch (err) {
      if ((err as Error)?.name === 'AbortError') return;
      // Graceful fallback to standard endpoint if streaming is blocked
      try {
        const headers: Record<string, string> = { 'Content-Type': 'application/json' };
        if (authToken) headers.Authorization = `Bearer ${authToken}`;
        const fallbackRes = await fetch('/api/assistant/chat', {
          method: 'POST',
          headers,
          body: JSON.stringify({
            language,
            messages: payloadHistory,
            diagnosisContext: diagnosisContext
              ? {
                  cropName: diagnosisContext.cropName,
                  diseaseName: diagnosisContext.diseaseName,
                  confidence: diagnosisContext.confidence,
                  severity: diagnosisContext.severity,
                  overview: diagnosisContext.overview,
                }
              : null,
          }),
        });
        const data = (await fallbackRes.json()) as { reply?: string; error?: string };
        if (fallbackRes.ok && data.reply) {
          setMessages((prev) =>
            prev.map((m) => (m.id === replyId ? { ...m, text: data.reply ?? '' } : m)),
          );
          if (autoSpeak && isSpeechSupported()) {
            speakMessage(replyId, data.reply);
          }
        } else {
          setMessages((prev) => prev.filter((m) => m.id !== replyId));
          setNotice(data.error || s.errorGeneric);
        }
      } catch {
        setMessages((prev) => prev.filter((m) => m.id !== replyId));
        setNotice(s.errorGeneric);
      }
    } finally {
      abortRef.current = null;
      setSending(false);
    }
  }

  function handleFormSubmit(e: FormEvent) {
    e.preventDefault();
    void sendMessage(input);
  }

  function toggleMicrophone() {
    setNotice(null);
    if (listening) {
      listenerRef.current?.stop();
      listenerRef.current = null;
      setListening(false);
      return;
    }

    if (!isSpeechRecognitionSupported()) {
      setNotice(s.micUnsupported);
      return;
    }

    stopSpeaking();
    setSpeakingId(null);

    const handle = startVoiceListening({
      language,
      onTranscript: (text, isFinal) => {
        setInput(text);
        if (isFinal && text.trim()) {
          listenerRef.current = null;
          setListening(false);
          void sendMessage(text);
        }
      },
      onEnd: () => {
        setListening(false);
        listenerRef.current = null;
      },
      onError: (code) => {
        setListening(false);
        listenerRef.current = null;
        if (code === 'not-allowed' || code === 'service-not-allowed') {
          setNotice(s.micDenied);
        } else if (code !== 'no-speech' && code !== 'aborted') {
          setNotice(s.micUnsupported);
        }
      },
    });

    if (handle) {
      listenerRef.current = handle;
      setListening(true);
    } else {
      setNotice(s.micUnsupported);
    }
  }

  function handleResetChat() {
    abortRef.current?.abort();
    stopSpeaking();
    setSpeakingId(null);
    setMessages([]);
    setNotice(null);
    setInput('');
  }

  const starterPrompts = diagnosisContext ? s.contextPrompts : s.quickPrompts;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0a1f14]/45 backdrop-blur-[3px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="assistant-drawer-title"
    >
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

      <aside className="relative z-10 w-full sm:max-w-md h-full bg-gradient-to-b from-[#f6faf4] via-[var(--canvas)] to-[var(--canvas)] border-l border-[var(--border-strong)]/60 flex flex-col shadow-2xl animate-fade-lift">
        {/* Futuristic Luminous Header */}
        <div className="px-5 py-4 glass-botanical border-b border-[var(--border-hairline)] flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative shrink-0">
              <PaiyirLogo className="w-9 h-9" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h2
                  id="assistant-drawer-title"
                  className="font-display text-lg font-semibold text-[var(--ink-primary)] truncate"
                >
                  {s.drawerTitle}
                </h2>
                <Zap className="w-3.5 h-3.5 text-[var(--leaf-primary)] shrink-0" aria-hidden="true" />
              </div>
              <p className="text-xs text-[var(--ink-muted)] truncate">{s.drawerSubtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => {
                const next = !autoSpeak;
                setAutoSpeak(next);
                if (!next) {
                  stopSpeaking();
                  setSpeakingId(null);
                }
              }}
              aria-pressed={autoSpeak}
              title={s.autoSpeakLabel}
              aria-label={s.autoSpeakLabel}
              className={`min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                autoSpeak
                  ? 'bg-[var(--leaf-soft)] border-[#a7cfa9] text-[var(--leaf-primary)]'
                  : 'border-[var(--border-hairline)] text-[var(--ink-muted)] hover:bg-[var(--surface)]'
              }`}
            >
              {autoSpeak ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {messages.length > 0 && (
              <button
                type="button"
                onClick={handleResetChat}
                title={s.clearChatLabel}
                aria-label={s.clearChatLabel}
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--ink-muted)] hover:bg-[var(--surface)] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label={s.closeLabel}
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[var(--ink-muted)] hover:bg-[var(--surface)] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Context strip */}
        {diagnosisContext && (
          <div className="px-5 py-2.5 bg-[var(--leaf-soft)] border-b border-[#b7d6bd] text-xs text-[var(--ink-primary)] flex items-center gap-2">
            <MessageCircle className="w-3.5 h-3.5 text-[var(--leaf-primary)] shrink-0" aria-hidden="true" />
            <span className="truncate">
              {s.contextBannerPrefix} <strong>{diagnosisContext.cropName}</strong> ·{' '}
              {diagnosisContext.diseaseName}
            </span>
          </div>
        )}

        {/* Messages Thread */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
          <div className="p-4 rounded-2xl glass-botanical text-sm text-[var(--ink-primary)] leading-relaxed shadow-xs">
            {s.welcomeMessage}
          </div>

          {messages.length === 0 && (
            <div className="space-y-2 pt-1">
              {starterPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => void sendMessage(prompt)}
                  className="w-full text-left px-4 py-3 rounded-xl bg-[var(--surface-raised)] hover:bg-[var(--leaf-soft)] border border-[var(--border-hairline)] hover:border-[var(--leaf-primary)] text-sm text-[var(--ink-primary)] transition-all cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            const isPlaying = speakingId === msg.id;
            const isStreamingEmpty = !isUser && !msg.text && sending;

            return (
              <div
                key={msg.id}
                className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed space-y-2 ${
                    isUser
                      ? 'bg-[var(--ink-primary)] text-white shadow-sm'
                      : 'bg-[var(--surface-raised)] border border-[var(--border-hairline)] text-[var(--ink-primary)] shadow-xs'
                  }`}
                >
                  {isStreamingEmpty ? (
                    <div className="flex items-center gap-2.5 text-[var(--ink-secondary)]">
                      <VoiceWaveform active colorClass="bg-[var(--leaf-primary)]" />
                      <span>{s.thinkingStatus}</span>
                    </div>
                  ) : (
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                  )}

                  {!isUser && msg.text && isSpeechSupported() && (
                    <button
                      type="button"
                      onClick={() => speakMessage(msg.id, msg.text)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--leaf-primary)] hover:underline cursor-pointer"
                    >
                      {isPlaying ? (
                        <>
                          <VoiceWaveform active colorClass="bg-[var(--harvest-accent)]" />
                          <Square className="w-3 h-3 fill-current text-[var(--harvest-accent)]" aria-hidden="true" />
                          <span className="text-[var(--harvest-accent)]">{s.stopReplyLabel}</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{s.speakReplyLabel}</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            );
          })}

          {notice && (
            <div
              role="alert"
              className="p-3 rounded-xl bg-[var(--alert-soft)] border border-[#e7bcb6] text-xs text-[var(--alert-clay)] flex items-start gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{notice}</span>
            </div>
          )}

          <div ref={scrollEndRef} />
        </div>

        {/* Voice & Text Composer */}
        <div className="p-4 glass-botanical border-t border-[var(--border-hairline)] space-y-2.5">
          {listening && (
            <div className="px-3.5 py-2.5 rounded-xl bg-[var(--harvest-soft)] border border-[#e5cf9c] text-xs font-medium text-[var(--harvest-accent)] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <VoiceWaveform active colorClass="bg-[var(--harvest-accent)]" />
                <span>{s.listeningStatus}</span>
              </div>
              <button
                type="button"
                onClick={toggleMicrophone}
                className="underline cursor-pointer shrink-0 font-semibold"
              >
                {s.micStopLabel}
              </button>
            </div>
          )}

          <form onSubmit={handleFormSubmit} className="flex items-end gap-2">
            <button
              type="button"
              onClick={toggleMicrophone}
              aria-label={listening ? s.micStopLabel : s.micStartLabel}
              title={listening ? s.micStopLabel : s.micStartLabel}
              className={`min-h-[48px] min-w-[48px] flex items-center justify-center rounded-xl border transition-all cursor-pointer shrink-0 ${
                listening
                  ? 'bg-[var(--harvest-accent)] border-[var(--harvest-accent)] text-white shadow-md'
                  : 'bg-[var(--leaf-soft)] border-[#a7cfa9] text-[var(--leaf-primary)] hover:bg-[#d7eadb]'
              }`}
            >
              {listening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </button>

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={s.inputPlaceholder}
              disabled={sending}
              className="flex-1 min-h-[48px] px-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-raised)] text-sm text-[var(--ink-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--leaf-primary)]"
            />

            <button
              type="submit"
              disabled={sending || !input.trim()}
              aria-label={s.sendLabel}
              className="min-h-[48px] min-w-[48px] flex items-center justify-center rounded-xl bg-[var(--leaf-primary)] hover:bg-[var(--leaf-primary-hover)] disabled:opacity-45 text-white transition-colors cursor-pointer shrink-0"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>

          <p className="text-[11px] text-[var(--ink-muted)] leading-snug">{s.disclaimer}</p>
        </div>
      </aside>
    </div>
  );
}
