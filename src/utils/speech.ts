import type { LanguageCode } from '../types.ts';

const SPEECH_LOCALE: Record<LanguageCode, string> = {
  ta: 'ta-IN',
  en: 'en-IN',
  te: 'te-IN',
  kn: 'kn-IN',
  ml: 'ml-IN',
  hi: 'hi-IN',
};

interface SpeechRecognitionResultEventLike {
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      [index: number]: {
        transcript: string;
      };
    };
  };
}

interface SpeechRecognitionInstanceLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionResultEventLike) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstanceLike;

function getRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function isSpeechRecognitionSupported(): boolean {
  return getRecognitionCtor() !== null;
}

export function stopSpeaking(): void {
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
}

export function speakAdvisory(
  text: string,
  language: LanguageCode,
  onEnd?: () => void,
  onError?: () => void,
): boolean {
  if (!isSpeechSupported() || !text.trim()) {
    return false;
  }

  stopSpeaking();
  const targetLocale = SPEECH_LOCALE[language] ?? 'ta-IN';
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = targetLocale;
  utterance.rate = 0.92;
  utterance.pitch = 1.0;

  const voices = window.speechSynthesis.getVoices();
  const langPrefix = targetLocale.split('-')[0];
  const matchedVoice =
    voices.find((v) => v.lang.toLowerCase() === targetLocale.toLowerCase()) ??
    voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix));
  if (matchedVoice) {
    utterance.voice = matchedVoice;
  }

  utterance.onend = () => onEnd?.();
  utterance.onerror = () => onError?.();

  window.speechSynthesis.speak(utterance);
  return true;
}

export interface VoiceListenerHandle {
  stop: () => void;
}

export function startVoiceListening(params: {
  language: LanguageCode;
  onTranscript: (text: string, isFinal: boolean) => void;
  onEnd: () => void;
  onError: (code: string) => void;
}): VoiceListenerHandle | null {
  const Ctor = getRecognitionCtor();
  if (!Ctor) return null;

  const recognition = new Ctor();
  recognition.lang = SPEECH_LOCALE[params.language] ?? 'ta-IN';
  recognition.interimResults = true;
  recognition.continuous = false;
  recognition.maxAlternatives = 1;

  recognition.onresult = (event) => {
    let combined = '';
    let hasFinal = false;
    for (let i = 0; i < event.results.length; i += 1) {
      const res = event.results[i];
      if (res?.[0]?.transcript) {
        combined += res[0].transcript;
      }
      if (res?.isFinal) {
        hasFinal = true;
      }
    }
    params.onTranscript(combined.trim(), hasFinal);
  };

  recognition.onerror = (event) => {
    params.onError(event.error ?? 'unknown');
  };

  recognition.onend = () => {
    params.onEnd();
  };

  try {
    recognition.start();
    return {
      stop: () => {
        try {
          recognition.stop();
        } catch {
          // ignore already-stopped errors
        }
      },
    };
  } catch {
    return null;
  }
}
