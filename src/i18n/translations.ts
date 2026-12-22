import type { LanguageCode } from '../types.ts';

export interface LanguageOption {
  code: LanguageCode;
  nativeLabel: string;
  englishLabel: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'ta', nativeLabel: 'தமிழ்', englishLabel: 'Tamil' },
  { code: 'en', nativeLabel: 'English', englishLabel: 'English' },
  { code: 'te', nativeLabel: 'తెలుగు', englishLabel: 'Telugu' },
  { code: 'kn', nativeLabel: 'ಕನ್ನಡ', englishLabel: 'Kannada' },
  { code: 'ml', nativeLabel: 'മലയാളം', englishLabel: 'Malayalam' },
  { code: 'hi', nativeLabel: 'हिन्दी', englishLabel: 'Hindi' },
];

export interface UIStrings {
  brandName: string;
  brandSub: string;
  tagline: string;
  taglineAlt: string;
  heroMessage: string;
  heroBody: string;
  navHome: string;
  navScan: string;
  navGuide: string;
  navExperts: string;
  navHistory: string;
  loginBtn: string;
  logoutBtn: string;
  uploadBtn: string;
  takePhotoBtn: string;
  analyzeBtn: string;
  analyzingTitle: string;
  analyzingHint: string;
  replacePhotoBtn: string;
  removePhotoBtn: string;
  howItWorksTitle: string;
  step1Title: string;
  step1Body: string;
  step2Title: string;
  step2Body: string;
  step3Title: string;
  step3Body: string;
  step4Title: string;
  step4Body: string;
  uniqueTitle: string;
  uniqueLead: string;
  unique1Title: string;
  unique1Body: string;
  unique2Title: string;
  unique2Body: string;
  unique3Title: string;
  unique3Body: string;
  unique4Title: string;
  unique4Body: string;
  cropsTitle: string;
  cropsSubtitle: string;
  anyCropNoteTitle: string;
  anyCropNoteBody: string;
  cropTomato: string;
  cropTomatoNote: string;
  cropPepper: string;
  cropPepperNote: string;
  cropPotato: string;
  cropPotatoNote: string;
  expertTeaserTitle: string;
  expertTeaserBody: string;
  expertTeaserBtn: string;
  scannerTitle: string;
  scannerSubtitle: string;
  dropzoneTitle: string;
  dropzoneHint: string;
  liveCameraBtn: string;
  captureNowBtn: string;
  cancelCameraBtn: string;
  contextHeading: string;
  cropHintLabel: string;
  cropHintPlaceholder: string;
  plotLabel: string;
  plotPlaceholder: string;
  stageLabel: string;
  moistureLabel: string;
  stageSeedling: string;
  stageVegetative: string;
  stageFlowering: string;
  stageFruiting: string;
  stageHarvest: string;
  moistDry: string;
  moistNormal: string;
  moistHumid: string;
  moistRecentRain: string;
  errInvalidType: string;
  errTooLarge: string;
  errReadImage: string;
  errCameraDenied: string;
  errNoImage: string;
  followUpBanner: string;
  resultCropLabel: string;
  resultDiseaseLabel: string;
  resultConfidenceLabel: string;
  healthyBannerTitle: string;
  healthyBannerBody: string;
  uncertainBanner: string;
  listenBtn: string;
  stopListeningBtn: string;
  speechUnavailable: string;
  tabRemedies: string;
  tabOrganic: string;
  tabPrevention: string;
  tabHygiene: string;
  symptomsHeading: string;
  spreadRiskHeading: string;
  expertAdviceHeading: string;
  preliminaryDisclaimer: string;
  saveToDiaryBtn: string;
  savedLabel: string;
  rescanBtn: string;
  scanAnotherBtn: string;
  contactExpertsBtn: string;
  recheckNotePrefix: string;
  recheckNoteSuffix: string;
  severityHealthy: string;
  severityMild: string;
  severityModerate: string;
  severitySevere: string;
  severityUnknown: string;
  recoveryTitle: string;
  recoveryRecovered: string;
  recoveryImproving: string;
  recoveryStable: string;
  recoveryWorsening: string;
  recoveryUncertain: string;
  guideTitle: string;
  guideSubtitle: string;
  guideSearchPlaceholder: string;
  filterAll: string;
  expertsTitle: string;
  expertsSubtitle: string;
  expertsSearchPlaceholder: string;
  catHelpline: string;
  catUniversity: string;
  catPortal: string;
  catFieldCenter: string;
  callNowBtn: string;
  visitPortalBtn: string;
  verifiedLabel: string;
  historyTitle: string;
  historySubtitle: string;
  historySignedOutTitle: string;
  historySignedOutBody: string;
  historyEmptyTitle: string;
  historyEmptyBody: string;
  historyFilterAll: string;
  historyFilterSaved: string;
  viewResultBtn: string;
  deleteBtn: string;
  authTitle: string;
  authSubtitle: string;
  authNameLabel: string;
  authNamePlaceholder: string;
  authMobileLabel: string;
  authMobilePlaceholder: string;
  authDistrictLabel: string;
  authDistrictPlaceholder: string;
  authSubmitBtn: string;
  authCancelBtn: string;
  authErrorName: string;
  authErrorMobile: string;
  authPrivacyNote: string;
  footerCopyright: string;
}

const TA: UIStrings = {
  brandName: 'பயிர் மொழி',
  brandSub: 'Paiyir Mozhi',
  tagline: 'பயிரின் மொழியை அறிந்து, விவசாயத்தை பாதுகாப்போம்.',
  taglineAlt: 'Understand Your Crops. Protect Your Farming.',
  heroMessage: 'உங்கள் பயிரின் இலைப் படத்தை பதிவேற்றுங்கள். நோயைக் கண்டறிய உதவுகிறோம்.',
  heroBody:
    'தக்காளி, மிளகாய், உருளைக்கிழங்கு முதல் நெல், வாழை, தென்னை, பருத்தி வரை எந்தப் பயிரையும் படம் எடுத்து உடனடி நோய் கண்டறிதல், இயற்கை மற்றும் பாதுகாப்பான தீர்வுகள், குரல் வழி வழிகாட்டுதல் பெறலாம்.',
  navHome: 'முகப்பு',
  navScan: 'பரிசோதனை',
  navGuide: 'வழிகாட்டி',
  navExperts: 'நிபுணர்கள்',
  navHistory: 'வரலாறு',
  loginBtn: 'உள்நுழைய',
  logoutBtn: 'வெளியேறு',
  uploadBtn: 'படம் பதிவேற்று',
  takePhotoBtn: 'புகைப்படம் எடு',
  analyzeBtn: 'நோயைக் கண்டறி',
  analyzingTitle: 'இலையை ஆய்வு செய்கிறோம்...',
  analyzingHint: 'தயவுசெய்து சில விநாடிகள் காத்திருக்கவும். பயிர் அடையாளம் மற்றும் தீர்வுகளைத் தயாரிக்கிறோம்.',
  replacePhotoBtn: 'வேறு படம் தேர்வு செய்',
  removePhotoBtn: 'படத்தை நீக்கு',
  howItWorksTitle: 'பயிர் மொழி எவ்வாறு செயல்படுகிறது',
  step1Title: '01. பெயர் & அலைபேசி உள்நுழைவு',
  step1Body: 'கடவுச்சொல் இல்லாமல் உங்கள் பெயர் மற்றும் அலைபேசி எண்ணுடன் எளிதாக உள்நுழையவும்.',
  step2Title: '02. இலையைத் தெளிவாகப் படம் எடுக்கவும்',
  step2Body: 'எந்தப் பயிரின் பாதிக்கப்பட்ட இலையையும் இயற்கை வெளிச்சத்தில் படம் எடுத்துப் பதிவேற்றவும்.',
  step3Title: '03. நோய் & தீர்வுகளைத் தமிழில் கேட்கவும்',
  step3Body: 'நோயின் பெயர், உடனடி பாதுகாப்பு நடவடிக்கைகள் மற்றும் இயற்கை வழிமுறைகளைப் படிக்கவும் அல்லது கேட்கவும்.',
  step4Title: '04. குணமடைவதைக் கண்காணிக்கவும்',
  step4Body: '5–7 நாட்கள் கழித்து மீண்டும் படம் எடுத்து பயிர் குணமாகி வருகிறதா என ஒப்பிட்டுப் பார்க்கவும்.',
  uniqueTitle: 'பயிர் மொழி ஏன் தனித்துவமானது?',
  uniqueLead:
    'சாதாரண இலைப் படச் செயலிகள் நோயின் பெயரை மட்டுமே கூறுகின்றன. பயிர் மொழி விவசாயியின் வயல் சூழலுக்கும் மொழிக்கும் ஏற்ப முழுமையான வழிகாட்டுதலை வழங்குகிறது.',
  unique1Title: 'எந்தப் பயிரையும் கண்டறியும் திறன்',
  unique1Body: 'வெறும் 3 பயிர்கள் மட்டுமல்லாமல் நெல், வாழை, தென்னை, கரும்பு, மிளகாய் உள்ளிட்ட அனைத்துப் பயிர்களையும் அடையாளம் காணும்.',
  unique2Title: 'குரல் வழி தமிழ் வழிகாட்டுதல்',
  unique2Body: 'வாசிக்கச் சிரமமாக உள்ள நேரங்களில் ஒரே தொடுதலில் நோய் மற்றும் தீர்வுகளைத் உங்கள் மொழியிலேயே கேட்கலாம்.',
  unique3Title: 'குணமடைதல் கண்காணிப்பு',
  unique3Body: 'மருந்து அல்லது பராமரிப்பு செய்த 5–7 நாட்கள் கழித்து மீண்டும் படம் எடுத்து முன்னேற்றத்தை ஒப்பிடலாம்.',
  unique4Title: 'வானிலை மற்றும் வளர்ச்சிப் பருவ ஆலோசனை',
  unique4Body: 'சமீபத்திய மழை, ஈரப்பதம் மற்றும் பயிர் பருவத்தைப் பொறுத்து நோய் பரவும் அபாயத்தை முன்கூட்டியே எச்சரிக்கும்.',
  cropsTitle: 'முக்கிய வழிகாட்டிப் பயிர்கள் & அனைத்துப் பயிர்கள்',
  cropsSubtitle:
    'ஆஃப்லைனிலும் படிக்கக் கூடிய 15 வகை நோய் வழிகாட்டிப் பட்டியல் கீழே உள்ளது. நேரடி AI பரிசோதனை அனைத்துப் பயிர்களுக்கும் செயல்படும்.',
  anyCropNoteTitle: 'உங்கள் பயிர் இப்பட்டியலில் இல்லையா?',
  anyCropNoteBody:
    'கவலை வேண்டாம். நெல், வாழை, மஞ்சள், கத்திரிக்காய், வெண்டை, சோளம், நிலக்கடலை, வெங்காயம், தென்னை போன்ற எந்தப் பயிரின் இலைப் படத்தையும் நேரடியாகப் பதிவேற்றலாம்.',
  cropTomato: 'தக்காளி',
  cropTomatoNote: '10 வகை நோய் மற்றும் ஆரோக்கிய வழிகாட்டிகள்',
  cropPepper: 'குடைமிளகாய் / மிளகாய்',
  cropPepperNote: 'பாக்டீரியா இலைப்புள்ளி & ஆரோக்கியப் பராமரிப்பு',
  cropPotato: 'உருளைக்கிழங்கு',
  cropPotatoNote: 'ஆரம்ப/பிற்கால கருகல் நோய் வழிகாட்டி',
  expertTeaserTitle: 'சரிபார்க்கப்பட்ட வேளாண் நிபுணர் உதவிகள்',
  expertTeaserBody:
    'அரசின் கிசான் அழைப்பு மையம் (1800-180-1551), தமிழ்நாடு வேளாண்மைப் பல்கலைக்கழகம் (TNAU), மற்றும் மாவட்ட KVK மையங்களின் அதிகாரப்பூர்வத் தொடர்புகள் ஒரே இடத்தில்.',
  expertTeaserBtn: 'நிபுணர் உதவிகளைப் பார்',
  scannerTitle: 'பயிர் இலைப் பரிசோதனை',
  scannerSubtitle: 'நல்ல பகல் வெளிச்சத்தில் இலையின் பாதிக்கப்பட்ட பகுதி தெளிவாகத் தெரியும்படி படம் எடுக்கவும்.',
  dropzoneTitle: 'இலைப் படத்தை இங்கே இழுத்துப் போடவும் அல்லது தேர்வு செய்யவும்',
  dropzoneHint: 'எந்தப் பட வடிவத்திலும், அளவு வரம்பின்றி பதிவேற்றலாம்',
  liveCameraBtn: 'கேமரா திறக்க',
  captureNowBtn: 'படம் எடு',
  cancelCameraBtn: 'மூடு',
  contextHeading: 'மேலும் துல்லியமான ஆலோசனைக்கு (விருப்பத்திற்குரியது)',
  cropHintLabel: 'பயிர் பெயர் (தெரிந்தால்)',
  cropHintPlaceholder: 'எ.கா. தக்காளி, நெல், வாழை, மிளகாய்',
  plotLabel: 'வயல் / பாத்தி பெயர்',
  plotPlaceholder: 'எ.கா. கிழக்கு வயல் - பாத்தி 2',
  stageLabel: 'பயிர் வளர்ச்சிப் பருவம்',
  moistureLabel: 'சமீபத்திய வானிலை / ஈரப்பதம்',
  stageSeedling: 'நாற்று',
  stageVegetative: 'தளிர் / வளர்ச்சி',
  stageFlowering: 'பூக்கும் பருவம்',
  stageFruiting: 'காய் / கதிர்',
  stageHarvest: 'அறுவடை',
  moistDry: 'வறண்டது',
  moistNormal: 'சாதாரணம்',
  moistHumid: 'அதிக ஈரப்பதம்',
  moistRecentRain: 'சமீபத்தில் மழை',
  errInvalidType: 'தயவுசெய்து ஒரு படக் கோப்பைத் தேர்வு செய்யவும்.',
  errTooLarge: 'படத்தைத் தயார்படுத்துவதில் சிக்கல். மீண்டும் முயற்சிக்கவும்.',
  errReadImage: 'படத்தைப் படிக்க முடியவில்லை. வேறு படத்தைத் தேர்வு செய்யவும்.',
  errCameraDenied: 'கேமரா அனுமதி கிடைக்கவில்லை. அதற்குப் பதிலாகப் படத்தைப் பதிவேற்றவும்.',
  errNoImage: 'முதலில் ஒரு பயிர் இலைப் படத்தைத் தேர்வு செய்யவும்.',
  followUpBanner: 'தொடர் பரிசோதனை: முந்தைய பதிவுடன் ஒப்பிட்டு குணமடைதல் நிலையைக் காண்கிறோம்.',
  resultCropLabel: 'பயிர்',
  resultDiseaseLabel: 'கண்டறியப்பட்ட நிலை',
  resultConfidenceLabel: 'நம்பகத்தன்மை',
  healthyBannerTitle: 'நல்ல செய்தி — உங்கள் பயிர் ஆரோக்கியமாக உள்ளது!',
  healthyBannerBody: 'தொடர்ந்து சீரான நீர்ப்பாசனம் மற்றும் வாராந்திர இலைப் பரிசோதனையைப் பின்பற்றவும்.',
  uncertainBanner:
    'நோயை உறுதியாகக் கண்டறிய முடியவில்லை. தெளிவான படத்தைப் பதிவேற்றவும் அல்லது வேளாண் நிபுணரை அணுகவும்.',
  listenBtn: 'குரலில் கேள்',
  stopListeningBtn: 'நிறுத்து',
  speechUnavailable: 'உங்கள் உலாவியில் குரல் வாசிப்பு வசதி கிடைக்கவில்லை.',
  tabRemedies: 'உடனடி தீர்வுகள்',
  tabOrganic: 'இயற்கை வழிமுறை',
  tabPrevention: 'தடுப்பு முறைகள்',
  tabHygiene: 'வயல் சுகாதாரம்',
  symptomsHeading: 'காணப்பட்ட அறிகுறிகள்',
  spreadRiskHeading: 'பரவும் அபாயம் & வானிலை குறிப்பு',
  expertAdviceHeading: 'வேளாண் நிபுணரை எப்போது அணுக வேண்டும்',
  preliminaryDisclaimer:
    'குறிப்பு: இது AI மூலம் வழங்கப்படும் ஆரம்பகட்ட வழிகாட்டுதல் மட்டுமே; உறுதி செய்யப்பட்ட ஆய்வகப் பரிசோதனை அல்ல.',
  saveToDiaryBtn: 'சேமித்து வை',
  savedLabel: 'சேமிக்கப்பட்டது',
  rescanBtn: 'குணமடைதலை மீண்டும் பரிசோதி',
  scanAnotherBtn: 'மற்றொரு இலை பரிசோதனை',
  contactExpertsBtn: 'வேளாண் நிபுணரை அணுகு',
  recheckNotePrefix: 'பரிந்துரைக்கப்பட்ட மறுபரிசோதனை:',
  recheckNoteSuffix: 'நாட்களில்',
  severityHealthy: 'ஆரோக்கியமானது',
  severityMild: 'ஆரம்ப நிலை',
  severityModerate: 'மிதமான பாதிப்பு',
  severitySevere: 'தீவிர கவனம் தேவை',
  severityUnknown: 'உறுதி செய்ய முடியவில்லை',
  recoveryTitle: 'குணமடைதல் ஒப்பீட்டு முடிவு',
  recoveryRecovered: 'முழு முன்னேற்றம்',
  recoveryImproving: 'குணமாகி வருகிறது',
  recoveryStable: 'மாற்றம் இல்லை',
  recoveryWorsening: 'பாதிப்பு அதிகரித்துள்ளது',
  recoveryUncertain: 'தெளிவாக ஒப்பிட முடியவில்லை',
  guideTitle: 'பயிர் நோய் வழிகாட்டி நூலகம்',
  guideSubtitle: 'குடைமிளகாய், உருளைக்கிழங்கு மற்றும் தக்காளிக்கான 15 வகை அடிப்படை பாதுகாப்பு வழிகாட்டிகள்.',
  guideSearchPlaceholder: 'நோய் அல்லது பயிர் பெயரைத் தேடவும்...',
  filterAll: 'அனைத்தும்',
  expertsTitle: 'வேளாண் நிபுணர்கள் & அரசு உதவிகள்',
  expertsSubtitle: 'அதிகாரப்பூர்வமாகச் சரிபார்க்கப்பட்ட இலவச விவசாயி உதவி மையங்கள் மற்றும் பல்கலைக்கழக வளங்கள் மட்டுமே.',
  expertsSearchPlaceholder: 'மாவட்டம், அமைப்பு அல்லது சேவையைத் தேடவும்...',
  catHelpline: 'உதவி எண்',
  catUniversity: 'பல்கலைக்கழகம்',
  catPortal: 'அரசு தளம்',
  catFieldCenter: 'கள மையம்',
  callNowBtn: 'இலவசமாக அழைக்கவும்',
  visitPortalBtn: 'தளத்தைத் திற',
  verifiedLabel: 'அதிகாரப்பூர்வ மூலம்',
  historyTitle: 'எனது வயல் நாட்குறிப்பு',
  historySubtitle: 'உங்கள் முந்தைய பரிசோதனைகள், சேமித்த தீர்வுகள் மற்றும் குணமடைதல் கண்காணிப்பு.',
  historySignedOutTitle: 'உங்கள் பரிசோதனை வரலாற்றைப் பார்க்க உள்நுழையவும்',
  historySignedOutBody: 'உங்கள் பெயர் மற்றும் அலைபேசி எண்ணை மட்டும் உள்ளிட்டு உங்களின் தனிப்பட்ட பயிர் பதிவுகளைச் சேமிக்கலாம்.',
  historyEmptyTitle: 'இன்னும் பரிசோதனைப் பதிவுகள் இல்லை',
  historyEmptyBody: 'உங்கள் முதல் பயிர் இலைப் படத்தை எடுத்து இங்கே சேமிக்கவும்.',
  historyFilterAll: 'அனைத்துப் பதிவுகள்',
  historyFilterSaved: 'சேமித்தவை',
  viewResultBtn: 'முடிவைப் பார்',
  deleteBtn: 'நீக்கு',
  authTitle: 'விவசாயி உள்நுழைவு',
  authSubtitle: 'உங்கள் பெயர் மற்றும் அலைபேசி எண்ணுடன் எளிதாக உள்நுழைந்து பரிசோதனை வரலாற்றைச் சேமிக்கவும்.',
  authNameLabel: 'உங்கள் பெயர்',
  authNamePlaceholder: 'எ.கா. முருகேசன்',
  authMobileLabel: 'அலைபேசி எண்',
  authMobilePlaceholder: '10 இலக்க எண் (எ.கா. 9876543210)',
  authDistrictLabel: 'மாவட்டம் (விருப்பத்திற்குரியது)',
  authDistrictPlaceholder: 'எ.கா. தஞ்சாவூர், மதுரை, கோயம்புத்தூர்',
  authSubmitBtn: 'உள்நுழைக',
  authCancelBtn: 'பின்னர்',
  authErrorName: 'குறைந்தது 2 எழுத்துகள் கொண்ட பெயரை உள்ளிடவும்.',
  authErrorMobile: 'சரியான 10 இலக்க அலைபேசி எண்ணை உள்ளிடவும்.',
  authPrivacyNote: 'உங்கள் அலைபேசி எண் உங்கள் தனிப்பட்ட பரிசோதனைப் பதிவுகளைப் பிரிக்க மட்டுமே பயன்படுத்தப்படும்.',
  footerCopyright: 'பயிர் மொழி (Paiyir Mozhi) · விவசாயிகளுக்கான ஆரம்பகட்ட AI பயிர் ஆலோசனைத் தளம்',
};

const EN: UIStrings = {
  brandName: 'Paiyir Mozhi',
  brandSub: 'பயிர் மொழி',
  tagline: 'Understand Your Crops. Protect Your Farming.',
  taglineAlt: 'பயிரின் மொழியை அறிந்து, விவசாயத்தை பாதுகாப்போம்.',
  heroMessage: 'Upload your crop leaf image to check for possible diseases.',
  heroBody:
    'Photograph any crop leaf—from tomato, pepper, and potato to paddy, banana, coconut, and cotton—for instant AI disease detection, safe practical remedies, voice read-aloud guidance, and recovery tracking.',
  navHome: 'Home',
  navScan: 'Diagnose',
  navGuide: 'Library',
  navExperts: 'Experts',
  navHistory: 'My Diary',
  loginBtn: 'Sign In',
  logoutBtn: 'Sign Out',
  uploadBtn: 'Upload Crop Image',
  takePhotoBtn: 'Take Photo',
  analyzeBtn: 'Analyze Leaf',
  analyzingTitle: 'Examining crop leaf...',
  analyzingHint: 'Please wait a few seconds while we identify the crop, symptoms, and safe care steps.',
  replacePhotoBtn: 'Choose Another Photo',
  removePhotoBtn: 'Remove Photo',
  howItWorksTitle: 'How Paiyir Mozhi Works',
  step1Title: '01. Quick Farmer Sign-In',
  step1Body: 'Enter your name and mobile number—no complicated passwords needed.',
  step2Title: '02. Capture a Clear Leaf Photo',
  step2Body: 'Snap or upload a daylight image of any crop leaf showing symptoms.',
  step3Title: '03. Read or Listen to Remedies',
  step3Body: 'Get exact disease names, safe immediate care, organic options, and voice read-aloud advice.',
  step4Title: '04. Track Crop Recovery',
  step4Body: 'Re-scan the same plot 5–7 days later to verify whether symptoms are improving.',
  uniqueTitle: 'What Makes Paiyir Mozhi Stand Out',
  uniqueLead:
    'Ordinary leaf-scanner apps stop at returning a label. Paiyir Mozhi closes the gap between detection and real field action.',
  unique1Title: 'Any-Crop Recognition',
  unique1Body: 'Works beyond 3 starter crops—diagnose paddy, banana, coconut, sugarcane, turmeric, cotton, vegetables, and more.',
  unique2Title: 'Voice-First Field Advisory',
  unique2Body: 'Hear every disease overview and remedy spoken clearly in Tamil, English, Telugu, Kannada, Malayalam, or Hindi.',
  unique3Title: 'Recovery Check-In Timeline',
  unique3Body: 'Re-scan treated leaves days later to compare before-and-after recovery status instead of isolated one-off guesses.',
  unique4Title: 'Context-Aware Risk Triage',
  unique4Body: 'Factor in crop growth stage and recent rain or humidity to surface sharper spread warnings and prevention steps.',
  cropsTitle: 'Reference Crops & Any-Crop Support',
  cropsSubtitle:
    'Browse our offline-ready 15-class reference library for tomato, pepper, and potato—or scan any crop live with Vision AI.',
  anyCropNoteTitle: 'Growing a different crop?',
  anyCropNoteBody:
    'Upload paddy, banana, turmeric, groundnut, maize, brinjal, okra, onion, mango, or coconut leaves directly in the scanner.',
  cropTomato: 'Tomato',
  cropTomatoNote: '10 disease & healthy care profiles',
  cropPepper: 'Pepper / Chili',
  cropPepperNote: 'Bacterial spot & healthy care guide',
  cropPotato: 'Potato',
  cropPotatoNote: 'Early & late blight field guidance',
  expertTeaserTitle: 'Verified Agricultural Expert Resources',
  expertTeaserBody:
    'Direct access to real public resources: Kisan Call Centre (1800-180-1551), TNAU Agritech Portal, and ICAR Krishi Vigyan Kendra finder.',
  expertTeaserBtn: 'View Verified Resources',
  scannerTitle: 'Crop Leaf Diagnosis',
  scannerSubtitle: 'Take a clear daylight photo focusing closely on the affected leaf surface.',
  dropzoneTitle: 'Drop a leaf photo here or tap to browse',
  dropzoneHint: 'Any image format · No size limit',
  liveCameraBtn: 'Open Camera',
  captureNowBtn: 'Capture Photo',
  cancelCameraBtn: 'Close',
  contextHeading: 'Optional Field Context (Sharper Advice)',
  cropHintLabel: 'Crop Name (if known)',
  cropHintPlaceholder: 'e.g. Tomato, Paddy, Banana, Chili',
  plotLabel: 'Plot / Field Name',
  plotPlaceholder: 'e.g. East Plot - Row 2',
  stageLabel: 'Growth Stage',
  moistureLabel: 'Recent Weather / Moisture',
  stageSeedling: 'Seedling',
  stageVegetative: 'Vegetative',
  stageFlowering: 'Flowering',
  stageFruiting: 'Fruiting',
  stageHarvest: 'Harvest',
  moistDry: 'Dry',
  moistNormal: 'Normal',
  moistHumid: 'Humid',
  moistRecentRain: 'Recent Rain',
  errInvalidType: 'Please select a valid image file.',
  errTooLarge: 'Could not optimize that image. Please try again.',
  errReadImage: 'Could not read that image. Please try another photo.',
  errCameraDenied: 'Camera permission was denied. Please upload a photo instead.',
  errNoImage: 'Please select or capture a crop leaf image first.',
  followUpBanner: 'Follow-Up Recovery Scan: Comparing this new image with your previous check-in.',
  resultCropLabel: 'Detected Crop',
  resultDiseaseLabel: 'Identified Condition',
  resultConfidenceLabel: 'Confidence',
  healthyBannerTitle: 'Good News — Your Crop Looks Healthy',
  healthyBannerBody: 'Keep up balanced soil watering and simple weekly leaf checks.',
  uncertainBanner:
    'Unable to identify the disease reliably. Please upload a clearer image or contact an agricultural expert.',
  listenBtn: 'Listen Aloud',
  stopListeningBtn: 'Stop Audio',
  speechUnavailable: 'Voice playback is not available in this browser.',
  tabRemedies: 'Immediate Remedies',
  tabOrganic: 'Organic Care',
  tabPrevention: 'Prevention',
  tabHygiene: 'Farm Hygiene',
  symptomsHeading: 'Visible Signs Observed',
  spreadRiskHeading: 'Spread Risk & Context',
  expertAdviceHeading: 'When to Contact an Expert',
  preliminaryDisclaimer:
    'Note: AI predictions are preliminary field guidance, not a confirmed laboratory diagnosis.',
  saveToDiaryBtn: 'Save to Diary',
  savedLabel: 'Saved',
  rescanBtn: 'Re-Scan Recovery',
  scanAnotherBtn: 'Scan Another Leaf',
  contactExpertsBtn: 'Contact Experts',
  recheckNotePrefix: 'Recommended follow-up in',
  recheckNoteSuffix: 'days',
  severityHealthy: 'Healthy',
  severityMild: 'Mild',
  severityModerate: 'Moderate',
  severitySevere: 'Severe Attention',
  severityUnknown: 'Uncertain',
  recoveryTitle: 'Recovery Comparison',
  recoveryRecovered: 'Recovered',
  recoveryImproving: 'Improving',
  recoveryStable: 'Stable',
  recoveryWorsening: 'Worsening',
  recoveryUncertain: 'Uncertain',
  guideTitle: 'Crop Disease Reference Library',
  guideSubtitle: 'Offline-readable preventive guidance for all 15 supported pepper, potato, and tomato classes.',
  guideSearchPlaceholder: 'Search by crop or disease name...',
  filterAll: 'All Crops',
  expertsTitle: 'Verified Agricultural Experts & Helplines',
  expertsSubtitle: 'Only officially verified government helplines, universities, and extension portals.',
  expertsSearchPlaceholder: 'Search by region, organization, or service...',
  catHelpline: 'Helpline',
  catUniversity: 'University',
  catPortal: 'Portal',
  catFieldCenter: 'Field Center',
  callNowBtn: 'Call Toll-Free',
  visitPortalBtn: 'Open Portal',
  verifiedLabel: 'Verified Source',
  historyTitle: 'My Field Diary',
  historySubtitle: 'Your past diagnoses, saved remedies, and recovery follow-up records.',
  historySignedOutTitle: 'Sign in to view your scan history',
  historySignedOutBody: 'Use just your name and mobile number to keep your crop diary organized privately.',
  historyEmptyTitle: 'No crop scans yet',
  historyEmptyBody: 'Capture your first crop leaf photo to start tracking plant health.',
  historyFilterAll: 'All Scans',
  historyFilterSaved: 'Saved',
  viewResultBtn: 'View Report',
  deleteBtn: 'Delete',
  authTitle: 'Farmer Sign-In',
  authSubtitle: 'Enter your name and mobile number to save predictions and track recovery over time.',
  authNameLabel: 'Your Name',
  authNamePlaceholder: 'e.g. Murugesan',
  authMobileLabel: 'Mobile Number',
  authMobilePlaceholder: '10-digit number (e.g. 9876543210)',
  authDistrictLabel: 'District (Optional)',
  authDistrictPlaceholder: 'e.g. Thanjavur, Madurai, Coimbatore',
  authSubmitBtn: 'Continue',
  authCancelBtn: 'Later',
  authErrorName: 'Please enter a name with at least 2 characters.',
  authErrorMobile: 'Please enter a valid 10-digit mobile number.',
  authPrivacyNote: 'Your mobile number is used strictly to keep your personal crop history separate.',
  footerCopyright: 'Paiyir Mozhi (பயிர் மொழி) · Preliminary AI crop health guidance for farmers',
};

const TE: Partial<UIStrings> = {
  brandName: 'పయిర్ మొழி (Paiyir Mozhi)',
  tagline: 'మీ పంటలను అర్థం చేసుకోండి. వ్యవసాయాన్ని రక్షించండి.',
  heroMessage: 'సాధ్యమైన వ్యాధులను తనిఖీ చేయడానికి మీ పంట ఆకు చిత్రాన్ని అప్‌లోడ్ చేయండి.',
  navHome: 'హోమ్',
  navScan: 'పరీక్ష',
  navGuide: 'గైడ్',
  navExperts: 'నిపుణులు',
  navHistory: 'డైరీ',
  loginBtn: 'లాగిన్',
  logoutBtn: 'లాగౌట్',
  uploadBtn: 'చిత్రం అప్‌లోడ్',
  takePhotoBtn: 'ఫోటో తీయండి',
  analyzeBtn: 'వ్యాధిని గుర్తించు',
  listenBtn: 'వినండి',
  stopListeningBtn: 'ఆపండి',
  saveToDiaryBtn: 'సేవ్ చేయండి',
  rescanBtn: 'మళ్ళీ పరీక్షించు',
  authTitle: 'రైతు లాగిన్',
  authNameLabel: 'మీ పేరు',
  authMobileLabel: 'మొబైల్ నంబర్',
  authSubmitBtn: 'కొనసాగించు',
  uncertainBanner: 'వ్యాధిని ఖచ్చితంగా గుర్తించలేకపోయాము. స్పష్టమైన చిత్రాన్ని అప్‌లోడ్ చేయండి లేదా వ్యవసాయ నిపుణుడిని సంప్రదించండి.',
};

const KN: Partial<UIStrings> = {
  brandName: 'ಪಯಿರ್ ಮೊಳಿ (Paiyir Mozhi)',
  tagline: 'ನಿಮ್ಮ ಬೆಳೆಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ. ಕೃಷಿಯನ್ನು ರಕ್ಷಿಸಿ.',
  heroMessage: 'ಸಂಭಾವ್ಯ ರೋಗಗಳನ್ನು ಪರೀಕ್ಷಿಸಲು ನಿಮ್ಮ ಬೆಳೆ ಎಲೆಯ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.',
  navHome: 'ಮುಖಪುಟ',
  navScan: 'ಪರೀಕ್ಷೆ',
  navGuide: 'ಮಾರ್ಗದರ್ಶಿ',
  navExperts: 'ತಜ್ಞರು',
  navHistory: 'ಇತಿಹಾಸ',
  loginBtn: 'ಲಾಗಿನ್',
  logoutBtn: 'ಲಾಗೌಟ್',
  uploadBtn: 'ಚಿತ್ರ ಅಪ್‌ಲೋಡ್',
  takePhotoBtn: 'ಫೋಟೋ ತೆಗೆಯಿರಿ',
  analyzeBtn: 'ರೋಗ ಪತ್ತೆಹಚ್ಚಿ',
  listenBtn: 'ಆಲಿಸಿ',
  stopListeningBtn: 'ನಿಲ್ಲಿಸಿ',
  saveToDiaryBtn: 'ಉಳಿಸಿ',
  rescanBtn: 'ಮತ್ತೆ ಪರೀಕ್ಷಿಸಿ',
  authTitle: 'ರೈತ ಲಾಗಿನ್',
  authNameLabel: 'ನಿಮ್ಮ ಹೆಸರು',
  authMobileLabel: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
  authSubmitBtn: 'ಮುಂದುವರಿಸಿ',
  uncertainBanner: 'ರೋಗವನ್ನು ನಿಖರವಾಗಿ ಗುರುತಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಸ್ಪಷ್ಟವಾದ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಅಥವಾ ಕೃಷಿ ತಜ್ಞರನ್ನು ಸಂಪರ್ಕಿಸಿ.',
};

const ML: Partial<UIStrings> = {
  brandName: 'പയിർ മൊഴി (Paiyir Mozhi)',
  tagline: 'വിളകളെ മനസ്സിലാക്കൂ. കൃഷിയെ സംരക്ഷിക്കൂ.',
  heroMessage: 'സാധ്യമായ രോഗങ്ങൾ പരിശോധിക്കാൻ നിങ്ങളുടെ വിളയുടെ ഇലയുടെ ചിത്രം അപ്‌ലോഡ് ചെയ്യുക.',
  navHome: 'ഹോം',
  navScan: 'പരിശോധന',
  navGuide: 'വഴികാട്ടി',
  navExperts: 'വിദഗ്ധർ',
  navHistory: 'ചരിത്രം',
  loginBtn: 'ലോഗിൻ',
  logoutBtn: 'ലോഗൗട്ട്',
  uploadBtn: 'ചിത്രം അപ്‌ലോഡ്',
  takePhotoBtn: 'ഫോട്ടോ എടുക്കുക',
  analyzeBtn: 'രോഗം കണ്ടെത്തുക',
  listenBtn: 'കേൾക്കുക',
  stopListeningBtn: 'നിർത്തുക',
  saveToDiaryBtn: 'സൂക്ഷിക്കുക',
  rescanBtn: 'വീണ്ടും പരിശോധിക്കുക',
  authTitle: 'കർഷക ലോഗിൻ',
  authNameLabel: 'നിങ്ങളുടെ പേര്',
  authMobileLabel: 'മൊബൈൽ നമ്പർ',
  authSubmitBtn: 'തുടരുക',
  uncertainBanner: 'രോഗം കൃത്യമായി തിരിച്ചറിയാൻ കഴിഞ്ഞില്ല. വ്യക്തമായ ചിത്രം അപ്‌ലോഡ് ചെയ്യുക അല്ലെങ്കിൽ കാർഷിക വിദഗ്ധനെ സമീപിക്കുക.',
};

const HI: Partial<UIStrings> = {
  brandName: 'पयिर मोझि (Paiyir Mozhi)',
  tagline: 'अपनी फसलों को समझें। खेती की रक्षा करें।',
  heroMessage: 'संभावित रोगों की जांच के लिए अपनी फसल की पत्ती की फोटो अपलोड करें।',
  navHome: 'होम',
  navScan: 'जांच',
  navGuide: 'गाइड',
  navExperts: 'विशेषज्ञ',
  navHistory: 'इतिहास',
  loginBtn: 'लॉगिन',
  logoutBtn: 'लॉगआउट',
  uploadBtn: 'फोटो अपलोड करें',
  takePhotoBtn: 'फोटो लें',
  analyzeBtn: 'रोग पहचानें',
  listenBtn: 'सुनें',
  stopListeningBtn: 'रोकें',
  saveToDiaryBtn: 'सहेजें',
  rescanBtn: 'फिर से जांचें',
  authTitle: 'किसान लॉगिन',
  authNameLabel: 'आपका नाम',
  authMobileLabel: 'मोबाइल नंबर',
  authSubmitBtn: 'आगे बढ़ें',
  uncertainBanner: 'रोग की विश्वसनीय पहचान नहीं हो सकी। कृपया स्पष्ट फोटो अपलोड करें या कृषि विशेषज्ञ से संपर्क करें।',
};

const TRANSLATIONS: Record<LanguageCode, UIStrings> = {
  ta: TA,
  en: EN,
  te: { ...EN, ...TE },
  kn: { ...EN, ...KN },
  ml: { ...EN, ...ML },
  hi: { ...EN, ...HI },
};

export function getStrings(lang: LanguageCode): UIStrings {
  return TRANSLATIONS[lang] ?? TA;
}
