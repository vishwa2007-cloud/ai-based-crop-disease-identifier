import type { LanguageCode } from '../types.ts';

export interface AssistantStrings {
  fabLabel: string;
  drawerTitle: string;
  drawerSubtitle: string;
  welcomeMessage: string;
  contextBannerPrefix: string;
  autoSpeakLabel: string;
  clearChatLabel: string;
  closeLabel: string;
  inputPlaceholder: string;
  sendLabel: string;
  micStartLabel: string;
  micStopLabel: string;
  listeningStatus: string;
  thinkingStatus: string;
  speakReplyLabel: string;
  stopReplyLabel: string;
  micUnsupported: string;
  micDenied: string;
  errorGeneric: string;
  disclaimer: string;
  quickPrompts: string[];
  contextPrompts: string[];
  askAboutResultBtn: string;
}

const TA: AssistantStrings = {
  fabLabel: 'பேச & கேட்க',
  drawerTitle: 'பயிர் மொழி உதவியாளர்',
  drawerSubtitle: 'தமிழில் பேசியோ தட்டச்சு செய்தோ பயிர் ஆலோசனை பெறலாம்',
  welcomeMessage:
    'வணக்கம்! உங்கள் பயிர், இலை நோய், இயற்கை பராமரிப்பு அல்லது நீர்ப்பாசனம் பற்றி என்னிடம் பேசலாம் அல்லது தட்டச்சு செய்து கேட்கலாம்.',
  contextBannerPrefix: 'தற்போதைய பரிசோதனை:',
  autoSpeakLabel: 'குரலில் பதில் சொல்லு',
  clearChatLabel: 'புதிய உரையாடல்',
  closeLabel: 'மூடு',
  inputPlaceholder: 'இங்கே தட்டச்சு செய்யவும் அல்லது மைக்கைப் பயன்படுத்திப் பேசவும்...',
  sendLabel: 'அனுப்பு',
  micStartLabel: 'பேச மைக்கைத் தொடவும்',
  micStopLabel: 'பேச்சை நிறுத்து',
  listeningStatus: 'உங்கள் குரலைக் கேட்கிறேன்... பேசுங்கள்.',
  thinkingStatus: 'பதில் தயாரிக்கிறேன்...',
  speakReplyLabel: 'கேள்',
  stopReplyLabel: 'நிறுத்து',
  micUnsupported: 'இந்த உலாவியில் குரல் உள்ளீடு கிடைக்கவில்லை. தயவுசெய்து தட்டச்சு செய்து கேட்கவும்.',
  micDenied: 'மைக்ரோஃபோன் அனுமதி கிடைக்கவில்லை. அனுமதி வழங்கி மீண்டும் முயற்சிக்கவும் அல்லது தட்டச்சு செய்யவும்.',
  errorGeneric: 'தற்போது பதில் அளிக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.',
  disclaimer: 'குறிப்பு: இது ஆரம்பகட்ட AI ஆலோசனை மட்டுமே; உறுதி செய்யப்பட்ட ஆய்வகப் பரிசோதனை அல்ல.',
  quickPrompts: [
    'தக்காளி இலை மஞ்சளாக மாறுகிறது, என்ன செய்வது?',
    'மழைக்குப் பிறகு பயிர் நோய் வராமல் தடுப்பது எப்படி?',
    'இயற்கை முறையில் பூச்சிகளைக் கட்டுப்படுத்தும் வழிகள் என்ன?',
  ],
  contextPrompts: [
    'இந்த நோய் பக்கத்து செடிக்கும் பரவுமா?',
    'இதைக் கட்டுப்படுத்த முதலில் என்ன செய்ய வேண்டும்?',
    'எப்போது வேளாண் நிபுணரை அழைக்க வேண்டும்?',
  ],
  askAboutResultBtn: 'AI உதவியாளரிடம் கேள்',
};

const EN: AssistantStrings = {
  fabLabel: 'Speak & Chat',
  drawerTitle: 'Paiyir Mozhi Assistant',
  drawerSubtitle: 'Speak or type to ask about any crop disease, care, or prevention',
  welcomeMessage:
    'Hello! You can speak or type any question about your crops, leaf symptoms, organic care, watering, or when to contact an agricultural expert.',
  contextBannerPrefix: 'Using scan:',
  autoSpeakLabel: 'Read replies aloud',
  clearChatLabel: 'New chat',
  closeLabel: 'Close',
  inputPlaceholder: 'Type a question or tap the mic to speak...',
  sendLabel: 'Send',
  micStartLabel: 'Tap mic to speak',
  micStopLabel: 'Stop listening',
  listeningStatus: 'Listening... please speak now.',
  thinkingStatus: 'Preparing answer...',
  speakReplyLabel: 'Listen',
  stopReplyLabel: 'Stop',
  micUnsupported: 'Voice input is not supported in this browser. Please type your question.',
  micDenied: 'Microphone permission was denied. Please allow access or type your question.',
  errorGeneric: 'Unable to respond right now. Please try again.',
  disclaimer: 'Note: Preliminary AI field guidance only, not a confirmed laboratory diagnosis.',
  quickPrompts: [
    'Why are my tomato leaves turning yellow?',
    'How can I prevent crop diseases after heavy rain?',
    'What safe organic steps help control leaf pests?',
  ],
  contextPrompts: [
    'Will this spread to neighboring plants?',
    'What safe step should I take first today?',
    'When should I call an agricultural expert?',
  ],
  askAboutResultBtn: 'Ask AI Assistant',
};

const TE: Partial<AssistantStrings> = {
  fabLabel: 'మాట్లాడండి',
  drawerTitle: 'పయిర్ మొழி సహాయకుడు',
  drawerSubtitle: 'మాట్లాడి లేదా టైప్ చేసి పంట సలహాలు పొందండి',
  welcomeMessage:
    'నమస్కారం! మీ పంట, ఆకు వ్యాధులు, సేంద్రీయ సంరక్షణ లేదా నీటిపారుదల గురించి నన్ను మాట్లాడి లేదా టైప్ చేసి అడగవచ్చు.',
  autoSpeakLabel: 'బిగ్గరగా చదువు',
  inputPlaceholder: 'ఇక్కడ టైప్ చేయండి లేదా మైక్ నొక్కి మాట్లాడండి...',
  listeningStatus: 'వింటున్నాను... మాట్లాడండి.',
  askAboutResultBtn: 'AI సహాయకుడిని అడగండి',
};

const KN: Partial<AssistantStrings> = {
  fabLabel: 'ಮಾತನಾಡಿ',
  drawerTitle: 'ಪಯಿರ್ ಮೊಳಿ ಸಹಾಯಕ',
  drawerSubtitle: 'ಮಾತನಾಡಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ ಬೆಳೆ ಸಲಹೆ ಪಡೆಯಿರಿ',
  welcomeMessage:
    'ನಮಸ್ಕಾರ! ನಿಮ್ಮ ಬೆಳೆ, ಎಲೆ ರೋಗಗಳು, ಸಾವಯವ ಆರೈಕೆ ಅಥವಾ ನೀರಾವರಿ ಬಗ್ಗೆ ಮಾತನಾಡಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ ಕೇಳಬಹುದು.',
  autoSpeakLabel: 'ಗಟ್ಟಿಯಾಗಿ ಓದು',
  inputPlaceholder: 'ಇಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಮೈಕ್ ಒತ್ತಿ ಮಾತನಾಡಿ...',
  listeningStatus: 'ಕೇಳಿಸಿಕೊಳ್ಳುತ್ತಿದ್ದೇನೆ... ಮಾತನಾಡಿ.',
  askAboutResultBtn: 'AI ಸಹಾಯಕರನ್ನು ಕೇಳಿ',
};

const ML: Partial<AssistantStrings> = {
  fabLabel: 'സംസാരിക്കൂ',
  drawerTitle: 'പയിർ മൊഴി സഹായി',
  drawerSubtitle: 'സംസാരിച്ചോ ടൈപ്പ് ചെയ്തോ വിള ഉപദേശം നേടൂ',
  welcomeMessage:
    'നമസ്കാരം! വിളകൾ, ഇല രോഗങ്ങൾ, ജൈവ പരിചരണം, ജലസേചനം എന്നിവയെക്കുറിച്ച് സംസാരിച്ചോ ടൈപ്പ് ചെയ്തോ ചോദിക്കാം.',
  autoSpeakLabel: 'ശബ്ദത്തിൽ വായിക്കുക',
  inputPlaceholder: 'ഇവിടെ ടൈപ്പ് ചെയ്യുക അല്ലെങ്കിൽ മൈക്ക് അമർത്തി സംസാരിക്കുക...',
  listeningStatus: 'കേൾക്കുന്നു... സംസാരിക്കൂ.',
  askAboutResultBtn: 'AI സഹായിയോട് ചോദിക്കൂ',
};

const HI: Partial<AssistantStrings> = {
  fabLabel: 'बोलें और पूछें',
  drawerTitle: 'पयिर मोझि सहायक',
  drawerSubtitle: 'बोलकर या लिखकर फसल रोग और देखभाल की सलाह लें',
  welcomeMessage:
    'नमस्ते! आप अपनी फसल, पत्ती के रोग, जैविक देखभाल या सिंचाई के बारे में बोलकर या लिखकर मुझसे पूछ सकते हैं।',
  autoSpeakLabel: 'जवाब बोलकर सुनाएं',
  inputPlaceholder: 'यहाँ लिखें या माइक दबाकर बोलें...',
  listeningStatus: 'सुन रहा हूँ... कृपया बोलें।',
  askAboutResultBtn: 'AI सहायक से पूछें',
};

const MAP: Record<LanguageCode, AssistantStrings> = {
  ta: TA,
  en: EN,
  te: { ...EN, ...TE },
  kn: { ...EN, ...KN },
  ml: { ...EN, ...ML },
  hi: { ...EN, ...HI },
};

export function getAssistantStrings(lang: LanguageCode): AssistantStrings {
  return MAP[lang] ?? TA;
}
