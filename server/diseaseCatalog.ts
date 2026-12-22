import type { DiseaseReferenceItem, ExpertResource } from '../src/types.ts';

export const DISEASE_CATALOG: DiseaseReferenceItem[] = [
  // PEPPER (2 classes)
  {
    id: 'pepper-bacterial-spot',
    cropKey: 'pepper',
    cropEn: 'Pepper',
    cropTa: 'குடைமிளகாய் / மிளகாய்',
    nameEn: 'Bacterial Spot',
    nameTa: 'பாக்டீரியா இலைப்புள்ளி நோய்',
    isHealthy: false,
    summaryEn:
      'Small dark, water-soaked spots that appear on pepper leaves and fruits during warm, humid, or rainy weather.',
    summaryTa:
      'வெப்பமான, ஈரப்பதமான அல்லது மழைக்காலத்தில் மிளகாய் இலைகளிலும் காய்களிலும் சிறிய கரும் பழுப்பு நீர்கசிவுப் புள்ளிகள் தோன்றும்.',
    symptomsEn: [
      'Small dark brown or black spots on leaves, sometimes surrounded by yellow rings.',
      'Leaves may turn yellow and drop early, reducing fruit yield.',
      'Raised rough scabs can appear on pepper pods.',
    ],
    symptomsTa: [
      'இலைகளில் சிறிய கரும் பழுப்புப் புள்ளிகள், சில சமயம் மஞ்சள் வளையத்துடன் காணப்படும்.',
      'பாதிக்கப்பட்ட இலைகள் மஞ்சளாகி முன்கூட்டியே உதிர்ந்து விளைச்சலைக் குறைக்கும்.',
      'காய்களின் மேல் சொரசொரப்பான புள்ளிகள் தோன்றலாம்.',
    ],
    preventionEn: [
      'Use certified disease-free seeds and healthy seedlings.',
      'Water at the soil base rather than overhead spraying.',
      'Maintain good spacing between plants for airflow.',
    ],
    preventionTa: [
      'சான்றளிக்கப்பட்ட நோயற்ற விதைகள் மற்றும் ஆரோக்கியமான நாற்றுகளைப் பயன்படுத்தவும்.',
      'இலைகளின் மேல் தெளிப்பதைத் தவிர்த்து, செடியின் வேர்ப் பகுதியில் நீர் பாய்ச்சவும்.',
      'காற்றோட்டம் நன்றாக இருக்கும்படி செடிகளுக்கு இடையே சரியான இடைவெளி விடவும்.',
    ],
    hygieneEn: [
      'Remove and safely dispose of severely infected fallen leaves.',
      'Avoid working in the field when leaves are wet from rain or dew.',
      'Rotate crops with non-solanaceous plants next season.',
    ],
    hygieneTa: [
      'கடுமையாக பாதிக்கப்பட்ட உதிர்ந்த இலைகளை அகற்றி அப்புறப்படுத்தவும்.',
      'மழை அல்லது பனியால் இலைகள் ஈரமாக இருக்கும்போது வயலில் வேலை செய்வதைத் தவிர்க்கவும்.',
      'அடுத்த பருவத்தில் பயிர் சுழற்சி முறையைப் பின்பற்றவும்.',
    ],
    whenToCallExpertEn:
      'If spots spread quickly across multiple plants or fruits during rainy weather, contact your local Krishi Vigyan Kendra or horticulture officer.',
    whenToCallExpertTa:
      'மழைக்காலத்தில் புள்ளிகள் பல செடிகளுக்கும் காய்களுக்கும் வேகமாகப் பரவினால், அருகிலுள்ள வேளாண் அறிவியல் மையம் அல்லது தோட்டக்கலை அலுவலரை அணுகவும்.',
  },
  {
    id: 'pepper-healthy',
    cropKey: 'pepper',
    cropEn: 'Pepper',
    cropTa: 'குடைமிளகாய் / மிளகாய்',
    nameEn: 'Healthy',
    nameTa: 'ஆரோக்கியமான பயிர்',
    isHealthy: true,
    summaryEn:
      'Vibrant green, firm leaves free from spots, curling, discoloration, or pest webbing.',
    summaryTa:
      'புள்ளிகள், சுருக்கம், நிறமாற்றம் அல்லது பூச்சித் தாக்குதல் இன்றி ஆரோக்கியமான பச்சை நிறத்தில் இருக்கும் இலைகள்.',
    symptomsEn: [
      'Uniform deep green leaf color with smooth texture.',
      'Strong stems and steady new shoot growth.',
    ],
    symptomsTa: [
      'சீரான அடர் பச்சை நிறம் மற்றும் மென்மையான இலை அமைப்பு.',
      'உறுதியான தண்டுகள் மற்றும் புதிய தளிர்களின் சீரான வளர்ச்சி.',
    ],
    preventionEn: [
      'Continue balanced soil moisture and regular weeding.',
      'Inspect leaf undersides weekly for early pest or spot signs.',
    ],
    preventionTa: [
      'சீரான மண் ஈரப்பதத்தைப் பராமரித்து, களைகளைத் தொடர்ந்து அகற்றவும்.',
      'ஆரம்பநிலை பூச்சி அல்லது புள்ளிகளைக் கண்டறிய வாரந்தோறும் இலையின் அடிப்பகுதியைப் பரிசோதிக்கவும்.',
    ],
    hygieneEn: [
      'Keep field bunds clean of weeds that shelter pests.',
      'Clean tools between different plots.',
    ],
    hygieneTa: [
      'பூச்சிகள் தங்கும் களைகள் இன்றி வரப்புகளைச் சுத்தமாக வைக்கவும்.',
      'வேறு வேறு வயல்களில் பயன்படுத்தும் கருவிகளைச் சுத்தம் செய்யவும்.',
    ],
    whenToCallExpertEn:
      'No urgent concern. Consult an extension advisor if you want a seasonal soil nutrient plan.',
    whenToCallExpertTa:
      'அவசரப் பிரச்சினை இல்லை. பருவகால மண் ஊட்டச்சத்துத் திட்டத்திற்கு வேளாண் ஆலோசகரை அணுகலாம்.',
  },

  // POTATO (3 classes)
  {
    id: 'potato-early-blight',
    cropKey: 'potato',
    cropEn: 'Potato',
    cropTa: 'உருளைக்கிழங்கு',
    nameEn: 'Early Blight',
    nameTa: 'ஆரம்பகால கருகல் நோய்',
    isHealthy: false,
    summaryEn:
      'A fungal leaf disease forming dry brown spots with concentric rings, typically beginning on older lower leaves.',
    summaryTa:
      'வழக்கமாக பழைய கீழ் இலைகளில் தொடங்கி, வட்ட வளையங்களுடன் உலர்ந்த பழுப்புப் புள்ளிகளை உருவாக்கும் பூஞ்சை நோய்.',
    symptomsEn: [
      'Dark brown spots with target-like concentric rings.',
      'Yellowing around spots leading to premature leaf drying.',
      'Usually starts on older leaves near the soil.',
    ],
    symptomsTa: [
      'அம்புக்குறி இலக்கு போன்ற வட்ட வளையங்களுடன் கரும் பழுப்புப் புள்ளிகள்.',
      'புள்ளிகளைச் சுற்றி மஞ்சள் நிறம் பரவி இலைகள் காய்ந்து உதிரும்.',
      'பெரும்பாலும் மண்ணுக்கு அருகிலுள்ள பழைய இலைகளில் தொடங்கும்.',
    ],
    preventionEn: [
      'Keep plants healthy with balanced nutrition and steady irrigation.',
      'Mulch soil gently to limit splash onto lower leaves.',
      'Select tolerant potato seed tubers recommended for your region.',
    ],
    preventionTa: [
      'சீரான ஊட்டச்சத்தும் நீர்ப்பாசனமும் வழங்கி செடியின் எதிர்ப்புச் சக்தியைப் பராமரிக்கவும்.',
      'மண் துளிகள் கீழ் இலைகளில் தெறிப்பதைத் தடுக்க மூடாக்கு (Mulch) இடவும்.',
      'உங்கள் பகுதிக்குப் பரிந்துரைக்கப்பட்ட நோய் எதிர்ப்புத் திறன் கொண்ட விதைக் கிழங்குகளைத் தேர்வு செய்யவும்.',
    ],
    hygieneEn: [
      'Clear old crop debris thoroughly after harvest.',
      'Practice at least 2–3 years of crop rotation before replanting potato.',
    ],
    hygieneTa: [
      'அறுவடைக்குப் பிறகு பழைய பயிர் கழிவுகளை முழுமையாக அகற்றவும்.',
      'அதே நிலத்தில் மீண்டும் உருளைக்கிழங்கு நடுவதற்கு முன் 2–3 ஆண்டுகள் பயிர் சுழற்சி செய்யவும்.',
    ],
    whenToCallExpertEn:
      'Reach out to a local agriculture extension officer if rings spread rapidly to upper leaves or flowering stalks.',
    whenToCallExpertTa:
      'வளையப் புள்ளிகள் மேல் இலைகளுக்கும் பூக்கும் தண்டுகளுக்கும் வேகமாகப் பரவினால், வேளாண் விரிவாக்க அலுவலரை அணுகவும்.',
  },
  {
    id: 'potato-late-blight',
    cropKey: 'potato',
    cropEn: 'Potato',
    cropTa: 'உருளைக்கிழங்கு',
    nameEn: 'Late Blight',
    nameTa: 'பிற்கால கருகல் நோய்',
    isHealthy: false,
    summaryEn:
      'A fast-spreading cool, wet-weather disease causing dark water-soaked patches and pale fuzzy growth under leaves.',
    summaryTa:
      'குளிர்ந்த மற்றும் ஈரப்பதமான காலநிலையில் வேகமாகப் பரவி, இலைகளில் கரும் நீர்கசிவுப் படலங்களையும் அடிப்பகுதியில் வெண் பூஞ்சை வளர்ச்சியையும் ஏற்படுத்தும் நோய்.',
    symptomsEn: [
      'Dark green to blackish water-soaked patches at leaf tips or edges.',
      'Fine whitish mold visible on the underside of leaves in humid mornings.',
      'Rapid browning and collapse of stems during cool wet spells.',
    ],
    symptomsTa: [
      'இலை நுனி அல்லது ஓரங்களில் கருமை கலந்த நீர்கசிவுப் படலங்கள்.',
      'ஈரமான காலை நேரங்களில் இலையின் அடிப்பகுதியில் வெள்ளை நிற மெல்லிய பூஞ்சை தெரியும்.',
      'குளிர்ந்த மழைக்காலத்தில் தண்டுகள் வேகமாகக் கருகி வாடும்.',
    ],
    preventionEn: [
      'Monitor fields closely during foggy, cool, or prolonged rainy weather.',
      'Ensure good soil drainage so water does not stand between ridges.',
      'Hill soil firmly around tubers to protect them from spores.',
    ],
    preventionTa: [
      'பனி, குளிர் மற்றும் தொடர் மழை நாட்களில் வயலை அடிக்கடி கண்காணிக்கவும்.',
      'பாத்திகளுக்கு இடையே நீர் தேங்காமல் நல்ல வடிகால் வசதி செய்யவும்.',
      'கிழங்குகள் பாதிக்கப்படாமல் இருக்க மண் அணைத்துப் பாதுகாக்கவும்.',
    ],
    hygieneEn: [
      'Remove heavily infected plants carefully to slow nearby spread.',
      'Do not compost blighted foliage or leave cull tubers in the field.',
    ],
    hygieneTa: [
      'அருகிலுள்ள செடிகளுக்குப் பரவாமல் இருக்க கடுமையாக பாதிக்கப்பட்ட செடிகளைக் கவனமாக அகற்றவும்.',
      'நோயுற்ற இலைகளையோ கழிவுக் கிழங்குகளையோ வயலிலோ உரக்குழியிலோ விட வேண்டாம்.',
    ],
    whenToCallExpertEn:
      'Because late blight spreads very quickly across neighboring fields, contact your local horticulture office or KCC (1800-180-1551) immediately.',
    whenToCallExpertTa:
      'பிற்கால கருகல் நோய் அருகிலுள்ள வயல்களுக்கும் மிக வேகமாகப் பரவும் என்பதால், உடனடியாக தோட்டக்கலை அலுவலகம் அல்லது கிசான் அழைப்பு மையத்தை (1800-180-1551) தொடர்பு கொள்ளவும்.',
  },
  {
    id: 'potato-healthy',
    cropKey: 'potato',
    cropEn: 'Potato',
    cropTa: 'உருளைக்கிழங்கு',
    nameEn: 'Healthy',
    nameTa: 'ஆரோக்கியமான பயிர்',
    isHealthy: true,
    summaryEn:
      'Clean, sturdy green potato canopy with no concentric lesions, water-soaked margins, or pale underside mold.',
    summaryTa:
      'வட்டப் புள்ளிகள், நீர்கசிவு ஓரங்கள் அல்லது அடிப்பகுதிப் பூஞ்சை இன்றி உறுதியான பச்சை நிறத்தில் இருக்கும் உருளைக்கிழங்கு பயிர்.',
    symptomsEn: [
      'Even green compound leaves with crisp firm edges.',
      'No dark patches or stem wilting.',
    ],
    symptomsTa: [
      'தெளிவான ஓரங்களுடன் சீரான பச்சை நிற இலைகள்.',
      'கருமைப் படலங்களோ தண்டு வாடலோ இல்லை.',
    ],
    preventionEn: [
      'Maintain ridge height and steady morning watering.',
      'Check lower leaves once a week during humid spells.',
    ],
    preventionTa: [
      'பாத்தி உயரத்தையும் காலை நேர சீரான நீர்ப்பாசனத்தையும் பராமரிக்கவும்.',
      'ஈரப்பதம் அதிகம் உள்ள நாட்களில் வாரம் ஒருமுறை கீழ் இலைகளைப் பரிசோதிக்கவும்.',
    ],
    hygieneEn: [
      'Keep rows weed-free and well-drained.',
      'Store healthy seed tubers in cool, dry, ventilated areas.',
    ],
    hygieneTa: [
      'வரிசையில் களைகள் இன்றி நல்ல வடிகாலுடன் பராமரிக்கவும்.',
      'விதைக் கிழங்குகளைக் குளிர்ந்த, உலர்ந்த, காற்றோட்டமான இடத்தில் சேமிக்கவும்.',
    ],
    whenToCallExpertEn:
      'Healthy crop—no urgent action needed. Seek local advice before peak tuber-bulking for nutrient optimization.',
    whenToCallExpertTa:
      'ஆரோக்கியமான பயிர். அவசர நடவடிக்கை தேவையில்லை; கிழங்கு திரட்சிப் பருவத்திற்கு முன் உள்ளூர் வேளாண் ஆலோசனை பெறலாம்.',
  },

  // TOMATO (10 classes)
  {
    id: 'tomato-bacterial-spot',
    cropKey: 'tomato',
    cropEn: 'Tomato',
    cropTa: 'தக்காளி',
    nameEn: 'Bacterial Spot',
    nameTa: 'பாக்டீரியா இலைப்புள்ளி நோய்',
    isHealthy: false,
    summaryEn:
      'Dark greasy spots on tomato leaves, stems, and young fruits triggered by rain splash and high humidity.',
    summaryTa:
      'மழைநீர் தெறிப்பு மற்றும் அதிக ஈரப்பதத்தால் தக்காளி இலைகள், தண்டுகள் மற்றும் இளம் காய்களில் தோன்றும் கருமையான எண்ணெய் போன்ற புள்ளிகள்.',
    symptomsEn: [
      'Small dark spots that turn ragged or drop out leaving tiny holes.',
      'Dark blister-like marks on green tomato fruits.',
    ],
    symptomsTa: [
      'சிறிய கரும் புள்ளிகள் விரிவடைந்து இலைகளில் சிறு துளைகள் ஏற்படும்.',
      'பச்சைத் தக்காளி காய்களில் கருமையான கொப்புளப் புள்ளிகள் தோன்றும்.',
    ],
    preventionEn: [
      'Irrigate near the roots instead of wetting the foliage.',
      'Stake plants cleanly to keep branches off wet soil.',
    ],
    preventionTa: [
      'இலைகள் நனையாமல் வேர்ப் பகுதியில் நீர் பாய்ச்சவும்.',
      'கிளைகள் ஈரமான மண்ணில் படாமல் இருக்கக் குச்சிகள் நட்டுக் கட்டவும்.',
    ],
    hygieneEn: [
      'Sanitize stakes and pruning tools before reusing.',
      'Clear diseased debris away from tomato beds after harvest.',
    ],
    hygieneTa: [
      'குச்சிகள் மற்றும் கத்தரிக்கும் கருவிகளை மீண்டும் பயன்படுத்தும் முன் சுத்தம் செய்யவும்.',
      'அறுவடைக்குப் பின் நோயுற்ற இலைக்கழிவுகளை வயலிலிருந்து அகற்றவும்.',
    ],
    whenToCallExpertEn:
      'Contact an agricultural expert if spotting moves rapidly onto blossoms and developing fruit clusters.',
    whenToCallExpertTa:
      'பூக்களுக்கும் காய்களுக்கும் புள்ளிகள் வேகமாகப் பரவினால் வேளாண் நிபுணரைத் தொடர்பு கொள்ளவும்.',
  },
  {
    id: 'tomato-early-blight',
    cropKey: 'tomato',
    cropEn: 'Tomato',
    cropTa: 'தக்காளி',
    nameEn: 'Early Blight',
    nameTa: 'ஆரம்பகால கருகல் நோய்',
    isHealthy: false,
    summaryEn:
      'Fungal disease showing target-shaped dark brown rings starting on lower mature tomato leaves.',
    summaryTa:
      'முதிர்ந்த கீழ் தக்காளி இலைகளில் இலக்கு வளையங்கள் போன்ற கரும் பழுப்புப் புள்ளிகளுடன் தொடங்கும் பூஞ்சை நோய்.',
    symptomsEn: [
      'Round brown lesions with dark concentric rings.',
      'Surrounding leaf tissue turns yellow and drops.',
    ],
    symptomsTa: [
      'அடர் வட்ட வளையங்களுடன் கூடிய வட்டமான பழுப்புப் புள்ளிகள்.',
      'சுற்றியுள்ள இலைப் பகுதி மஞ்சளாகி உதிரும்.',
    ],
    preventionEn: [
      'Prune lowest leaves that touch the soil to improve airflow.',
      'Apply organic mulch beneath plants to block soil splash.',
    ],
    preventionTa: [
      'காற்றோட்டம் மேம்பட மண்ணைத் தொடும் கீழ் இலைகளைக் கவனமாகக் கத்தரிக்கவும்.',
      'மண் தெறிப்பைத் தடுக்க செடியின் அடியில் இயற்கை மூடாக்கு இடவும்.',
    ],
    hygieneEn: [
      'Collect and remove fallen blighted leaves.',
      'Rotate away from tomato, potato, and brinjal next season.',
    ],
    hygieneTa: [
      'கீழே உதிர்ந்த நோயுற்ற இலைகளைச் சேகரித்து அகற்றவும்.',
      'அடுத்த பருவத்தில் தக்காளி, உருளை, கத்திரி அல்லாத பயிர்களைப் பயிரிடவும்.',
    ],
    whenToCallExpertEn:
      'If yellowing climbs beyond the lower third of the plant, seek field-specific advice from your extension center.',
    whenToCallExpertTa:
      'செடியின் கீழ் மூன்றில் ஒரு பகுதியைத் தாண்டி மஞ்சள் நிறம் பரவினால் வேளாண் விரிவாக்க மையத்தை அணுகவும்.',
  },
  {
    id: 'tomato-late-blight',
    cropKey: 'tomato',
    cropEn: 'Tomato',
    cropTa: 'தக்காளி',
    nameEn: 'Late Blight',
    nameTa: 'பிற்கால கருகல் நோய்',
    isHealthy: false,
    summaryEn:
      'Serious cool-weather disease causing dark greasy blotches on leaves and firm brown patches on fruits.',
    summaryTa:
      'குளிர்ந்த ஈரமான வானிலையில் இலைகளில் கருமையான நீர்கசிவுத் தழும்புகளையும் காய்களில் கடினமான பழுப்புப் படலங்களையும் ஏற்படுத்தும் தீவிர நோய்.',
    symptomsEn: [
      'Irregular dark brown or purplish-black patches on leaves and stems.',
      'White powdery halo underneath leaves on damp mornings.',
    ],
    symptomsTa: [
      'இலைகளிலும் தண்டுகளிலும் ஒழுங்கற்ற கரும் பழுப்பு அல்லது கருப்புப் படலங்கள்.',
      'ஈரமான காலை நேரங்களில் இலையின் அடிப்பகுதியில் வெண் பூஞ்சை காணப்படும்.',
    ],
    preventionEn: [
      'Avoid evening overhead irrigation during cool cloudy periods.',
      'Increase airflow with staking and proper spacing.',
    ],
    preventionTa: [
      'குளிர் மற்றும் மேகமூட்டமான நாட்களில் மாலை நேரத்தில் இலைகள் நனைய நீர் பாய்ச்ச வேண்டாம்.',
      'குச்சிகள் நட்டு சரியான இடைவெளி விட்டுக் காற்றோட்டத்தை அதிகரிக்கவும்.',
    ],
    hygieneEn: [
      'Promptly isolate or remove severely collapsing plants.',
      'Keep tools washed clean after touching affected plots.',
    ],
    hygieneTa: [
      'கடுமையாக வாடும் செடிகளை உடனடியாகத் தனிமைப்படுத்தி அகற்றவும்.',
      'பாதிக்கப்பட்ட வயலில் பயன்படுத்திய கருவிகளை நன்கு கழுவவும்.',
    ],
    whenToCallExpertEn:
      'Seek immediate local agronomist help or call Kisan Call Centre (1800-180-1551) to limit spread to nearby tomato plots.',
    whenToCallExpertTa:
      'அருகிலுள்ள வயல்களுக்குப் பரவாமல் தடுக்க உடனடியாக வேளாண் அலுவலர் அல்லது கிசான் அழைப்பு மையத்தை (1800-180-1551) அணுகவும்.',
  },
  {
    id: 'tomato-leaf-mold',
    cropKey: 'tomato',
    cropEn: 'Tomato',
    cropTa: 'தக்காளி',
    nameEn: 'Leaf Mold',
    nameTa: 'இலை பூஞ்சை நோய்',
    isHealthy: false,
    summaryEn:
      'Common in humid shadehouses or crowded crops; shows pale yellow top spots and olive-velvet mold underneath.',
    summaryTa:
      'அதிக ஈரப்பதம் உள்ள பசுமைக்குடில்கள் அல்லது நெருக்கமான பயிர்களில் இலையின் மேலே வெளிர் மஞ்சள் புள்ளிகளும் கீழே ஆலிவ்-பழுப்பு வெல்வெட் போன்ற பூஞ்சையும் தோன்றும்.',
    symptomsEn: [
      'Pale yellow patches on the upper leaf surface.',
      'Velvety olive-green or brownish fungal layer on the leaf underside.',
    ],
    symptomsTa: [
      'இலையின் மேல் பகுதியில் வெளிர் மஞ்சள் திட்டுகள்.',
      'இலையின் அடிப்பகுதியில் ஆலிவ்-பச்சை அல்லது பழுப்பு நிற மென்மையான பூஞ்சைப் படலம்.',
    ],
    preventionEn: [
      'Improve ventilation inside polyhouses and prune crowded side shoots.',
      'Water early in the morning so foliage dries fast.',
    ],
    preventionTa: [
      'பசுமைக்குடிலில் காற்றோட்டத்தை அதிகரித்து, நெருக்கமான பக்கக் கிளைகளைக் கத்தரிக்கவும்.',
      'இலைகள் விரைவாகக் காயும் வகையில் காலையில் நீர் பாய்ச்சவும்.',
    ],
    hygieneEn: [
      'Remove yellowed lower leaves carefully.',
      'Keep polyhouse gutters and walkways clean of plant waste.',
    ],
    hygieneTa: [
      'மஞ்சள் நிறமான கீழ் இலைகளைக் கவனமாக அகற்றவும்.',
      'பசுமைக்குடில் நடைபாதைகளில் பயிர் கழிவுகள் சேராமல் சுத்தமாக வைக்கவும்.',
    ],
    whenToCallExpertEn:
      'If humidity control does not slow leaf yellowing, consult a horticulture specialist for greenhouse airflow and approved protection.',
    whenToCallExpertTa:
      'காற்றோட்டம் செய்தும் இலை மஞ்சள் ஆவது குறையவில்லையென்றால் தோட்டக்கலை நிபுணரை அணுகவும்.',
  },
  {
    id: 'tomato-septoria-leaf-spot',
    cropKey: 'tomato',
    cropEn: 'Tomato',
    cropTa: 'தக்காளி',
    nameEn: 'Septoria Leaf Spot',
    nameTa: 'செப்டோரியா இலைப்புள்ளி நோய்',
    isHealthy: false,
    summaryEn:
      'Numerous small circular spots with pale gray centers and dark borders, mostly starting on lower leaves after wet weather.',
    summaryTa:
      'மழைக்குப் பிறகு கீழ் இலைகளில் தொடங்கும் சாம்பல் நிற மையமும் அடர் விளிம்பும் கொண்ட ஏராளமான சிறிய வட்டப் புள்ளிகள்.',
    symptomsEn: [
      'Tiny circular spots with gray-white centers and dark brown rims.',
      'Heavy spotting causes lower leaves to turn brown and fall off.',
    ],
    symptomsTa: [
      'சாம்பல்-வெள்ளை மையமும் கரும் பழுப்பு விளிம்பும் கொண்ட சிறு வட்டப் புள்ளிகள்.',
      'அதிக புள்ளிகள் சேர்ந்து கீழ் இலைகள் பழுப்பாகி உதிர்ந்துவிடும்.',
    ],
    preventionEn: [
      'Avoid splashing soil onto leaves by mulching and drip/base watering.',
      'Keep wider spacing between tomato rows.',
    ],
    preventionTa: [
      'மூடாக்கு இடுதல் மற்றும் சொட்டு/வேர் நீர்ப்பாசனம் மூலம் மண் தெறிப்பைத் தவிர்க்கவும்.',
      'தக்காளி வரிசைகளுக்கு இடையே போதிய இடைவெளி விடவும்.',
    ],
    hygieneEn: [
      'Remove spotted lower leaves when foliage is dry.',
      'Destroy or discard infected plant residues after the crop cycle.',
    ],
    hygieneTa: [
      'இலைகள் காய்ந்திருக்கும் போது புள்ளியுடைய கீழ் இலைகளை அகற்றவும்.',
      'அறுவடை முடிந்ததும் நோயுற்ற பயிர் எச்சங்களை அப்புறப்படுத்தவும்.',
    ],
    whenToCallExpertEn:
      'Contact your extension advisor if defoliation exposes green fruit to direct midday sun.',
    whenToCallExpertTa:
      'இலைகள் அதிகம் உதிர்ந்து காய்கள் நேரடி வெயிலில் பட்டால் வேளாண் விரிவாக்க அலுவலரை அணுகவும்.',
  },
  {
    id: 'tomato-spider-mites',
    cropKey: 'tomato',
    cropEn: 'Tomato',
    cropTa: 'தக்காளி',
    nameEn: 'Spider Mites',
    nameTa: 'சிலந்திப் பேன் தாக்குதல்',
    isHealthy: false,
    summaryEn:
      'Tiny sap-sucking pests thriving in hot, dry, dusty weather causing yellow stippling and fine webbing under leaves.',
    summaryTa:
      'வெப்பமான, வறண்ட, தூசியுள்ள காலநிலையில் இலைச்சாற்றை உறிஞ்சி மஞ்சள் புள்ளிகளையும் இலையின் அடியில் நுண்ணிய வலைகளையும் உருவாக்கும் சிலந்திப் பேன்கள்.',
    symptomsEn: [
      'Fine yellow or pale speckled dots across the upper leaf surface.',
      'Silky thin webbing underneath leaves and near shoot tips.',
    ],
    symptomsTa: [
      'இலையின் மேல் பகுதியில் மஞ்சள் அல்லது வெளிர் நிற சிறு புள்ளிகள்.',
      'இலையின் அடிப்பகுதியிலும் தளிர்களிலும் மெல்லிய சிலந்தி வலை போன்ற நூல்கள்.',
    ],
    preventionEn: [
      'Reduce dusty dry conditions along field edges and avoid moisture stress.',
      'Encourage natural beneficial insects rather than unnecessary broad spraying.',
    ],
    preventionTa: [
      'வயல் ஓரங்களில் தூசிப் படிவதைக் குறைத்து, செடிகளுக்கு நீர்ப்பற்றாக்குறை ஏற்படாமல் பார்த்துக் கொள்ளவும்.',
      'நன்மை செய்யும் பூச்சிகளைப் பாதுகாத்து, தேவையற்ற மருந்து தெளிப்பைத் தவிர்க்கவும்.',
    ],
    hygieneEn: [
      'Remove heavily webbed leaves and control nearby dusty weeds.',
      'Inspect leaf undersides weekly during peak summer.',
    ],
    hygieneTa: [
      'அதிக வலை உள்ள இலைகளை அகற்றி, அருகிலுள்ள களைகளைக் கட்டுப்படுத்தவும்.',
      'கோடைக்காலத்தில் வாரந்தோறும் இலையின் அடிப்பகுதியைப் பரிசோதிக்கவும்.',
    ],
    whenToCallExpertEn:
      'If stippling spreads quickly across the canopy, contact a local entomologist or KVK for safe biological or approved mite management.',
    whenToCallExpertTa:
      'தாக்குதல் வேகமாகப் பரவினால் பாதுகாப்பான உயிரியல் அல்லது பரிந்துரைக்கப்பட்ட கட்டுப்பாட்டு முறைகளுக்கு வேளாண் அறிவியல் மையத்தை அணுகவும்.',
  },
  {
    id: 'tomato-target-spot',
    cropKey: 'tomato',
    cropEn: 'Tomato',
    cropTa: 'தக்காளி',
    nameEn: 'Target Spot',
    nameTa: 'இலக்குப் புள்ளி நோய்',
    isHealthy: false,
    summaryEn:
      'Fungal infection producing brown ring-like spots on leaves and sometimes sunken lesions on maturing tomato fruits.',
    summaryTa:
      'இலைகளில் பழுப்பு நிற வளையப் புள்ளிகளையும், சில சமயம் முதிர்ந்த காய்களில் அழுந்திய புள்ளிகளையும் ஏற்படுத்தும் பூஞ்சை நோய்.',
    symptomsEn: [
      'Round brown leaf spots with subtle concentric bands.',
      'Small dark sunken pits occasionally forming near fruit stems.',
    ],
    symptomsTa: [
      'மெல்லிய வட்ட வளையங்களுடன் வட்டமான பழுப்பு இலைப் புள்ளிகள்.',
      'சில நேரங்களில் பழக் காம்பிற்கு அருகில் சிறிய அழுந்திய கரும் புள்ளிகள்.',
    ],
    preventionEn: [
      'Promote rapid leaf drying via wider spacing and timely pruning.',
      'Water early at the base of the plant.',
    ],
    preventionTa: [
      'சரியான இடைவெளியும் கத்தரித்தலும் மூலம் இலைகள் விரைவில் காய உதவவும்.',
      'காலை நேரத்தில் செடியின் வேர்ப் பகுதியில் நீர் பாய்ச்சவும்.',
    ],
    hygieneEn: [
      'Clean up fallen plant litter and keep weeds down.',
      'Rotate crops seasonally to reduce lingering fungal spores.',
    ],
    hygieneTa: [
      'உதிர்ந்த இலைக்கழிவுகளையும் களைகளையும் சுத்தம் செய்யவும்.',
      'பூஞ்சை எஞ்சுவதைத் தடுக்கப் பருவகாலப் பயிர் சுழற்சி செய்யவும்.',
    ],
    whenToCallExpertEn:
      'Consult an agricultural officer if fruit spotting begins to affect harvest quality.',
    whenToCallExpertTa:
      'காய்களில் புள்ளிகள் தோன்றி அறுவடைத் தரத்தைப் பாதித்தால் வேளாண் அலுவலரை அணுகவும்.',
  },
  {
    id: 'tomato-yellow-leaf-curl-virus',
    cropKey: 'tomato',
    cropEn: 'Tomato',
    cropTa: 'தக்காளி',
    nameEn: 'Yellow Leaf Curl Virus',
    nameTa: 'மஞ்சள் இலை சுருட்டு வைரஸ்',
    isHealthy: false,
    summaryEn:
      'Viral disease transmitted mainly by tiny whiteflies, causing upward leaf curling, yellowing edges, and stunted plants.',
    summaryTa:
      'வெள்ளை ஈக்கள் மூலம் பரவும் வைரஸ் நோய்; இதனால் இலைகள் மேல்நோக்கிச் சுருண்டு, ஓரங்கள் மஞ்சளாகி, செடியின் வளர்ச்சி குன்றும்.',
    symptomsEn: [
      'New leaves become small, curled upward, and yellowish at the margins.',
      'Stunted plant growth with reduced flower and fruit set.',
    ],
    symptomsTa: [
      'புதிய இலைகள் சிறியதாகி, மேல்நோக்கிச் சுருண்டு, ஓரங்களில் மஞ்சள் நிறமாகும்.',
      'செடி வளர்ச்சி குன்றி பூக்கள் மற்றும் காய்கள் பிடிப்பது குறையும்.',
    ],
    preventionEn: [
      'Raise nurseries under fine insect-proof netting to block whiteflies.',
      'Use yellow sticky monitoring traps in the field to spot whiteflies early.',
    ],
    preventionTa: [
      'வெள்ளை ஈக்களைத் தடுக்க நாற்றுகளை மெல்லிய பூச்சித் தடுப்பு வலையின் கீழ் வளர்க்கவும்.',
      'வெள்ளை ஈக்களை ஆரம்பத்திலேயே கண்டறிய வயலில் மஞ்சள் ஒட்டும் பொறிகளைப் பயன்படுத்தவும்.',
    ],
    hygieneEn: [
      'Carefully pull out and remove severely infected young plants early.',
      'Clear broadleaf weeds around borders that harbor whiteflies.',
    ],
    hygieneTa: [
      'ஆரம்பத்தில் கடுமையாக பாதிக்கப்பட்ட செடிகளை அகற்றி அப்புறப்படுத்தவும்.',
      'வெள்ளை ஈக்கள் வாழும் வயல் ஓரக் களைகளைச் சுத்தம் செய்யவும்.',
    ],
    whenToCallExpertEn:
      'Because viruses have no direct cure once inside a plant, consult your local KVK or TNAU advisor for whitefly management and resistant hybrid choices next season.',
    whenToCallExpertTa:
      'வைரஸ் நோய்க்கு நேரடி மருந்து இல்லை என்பதால், வெள்ளை ஈக் கட்டுப்பாடு மற்றும் அடுத்த பருவ எதிர்ப்புத் திறன் கொண்ட ரகங்களுக்கு வேளாண் அறிவியல் மையத்தை அணுகவும்.',
  },
  {
    id: 'tomato-mosaic-virus',
    cropKey: 'tomato',
    cropEn: 'Tomato',
    cropTa: 'தக்காளி',
    nameEn: 'Mosaic Virus',
    nameTa: 'மொசைக் (தேமல்) வைரஸ்',
    isHealthy: false,
    summaryEn:
      'A contact-spread virus causing patchy light- and dark-green mottling and narrowed or twisted leaf shapes.',
    summaryTa:
      'தொடுதல் மற்றும் கருவிகள் மூலம் பரவும் வைரஸ் நோய்; இலைகளில் வெளிர் மற்றும் அடர் பச்சைத் தேமல் திட்டுகளும் இலை சுருக்கமும் காணப்படும்.',
    symptomsEn: [
      'Mottled light-green and dark-green mosaic pattern on leaves.',
      'Leaves may become narrowed, puckered, or mildly curled.',
    ],
    symptomsTa: [
      'இலைகளில் வெளிர் பச்சை மற்றும் அடர் பச்சை நிற தேமல் போன்ற திட்டுகள்.',
      'இலைகள் குறுகலாகவோ சுருக்கமாகவோ மடங்கலாம்.',
    ],
    preventionEn: [
      'Use clean certified seed and handle seedlings with washed hands.',
      'Select mosaic-resistant tomato varieties recommended locally.',
    ],
    preventionTa: [
      'சான்றளிக்கப்பட்ட சுத்தமான விதைகளைப் பயன்படுத்தி, கைகளைக் கழுவிய பின் நாற்றுகளைத் தொடவும்.',
      'தேமல் எதிர்ப்புத் திறன் கொண்ட உள்ளூர் பரிந்துரைக்கப்பட்ட தக்காளி ரகங்களைப் பயிரிடவும்.',
    ],
    hygieneEn: [
      'Wash hands and disinfect pruning knives regularly when moving between plants.',
      'Avoid tobacco handling near tomato seedlings and remove severely mottled plants.',
    ],
    hygieneTa: [
      'ஒரு செடியிலிருந்து மற்றொரு செடிக்குச் செல்லும்போது கைகளையும் கத்தரிகோலையும் சுத்தம் செய்யவும்.',
      'நாற்றுகளுக்கு அருகில் புகையிலை தொடுவதைத் தவிர்க்கவும்; கடுமையாக பாதிக்கப்பட்ட செடிகளை அகற்றவும்.',
    ],
    whenToCallExpertEn:
      'Contact an extension officer to confirm the virus and plan resistant varieties for your next planting.',
    whenToCallExpertTa:
      'வைரஸ் நோயை உறுதிப்படுத்தவும் அடுத்த பருவத்திற்கான எதிர்ப்பு ரகங்களைத் திட்டமிடவும் வேளாண் அலுவலரை அணுகவும்.',
  },
  {
    id: 'tomato-healthy',
    cropKey: 'tomato',
    cropEn: 'Tomato',
    cropTa: 'தக்காளி',
    nameEn: 'Healthy',
    nameTa: 'ஆரோக்கியமான பயிர்',
    isHealthy: true,
    summaryEn:
      'Strong, evenly green tomato leaves free from blight rings, mosaic mottling, curling, or mite webbing.',
    summaryTa:
      'கருகல் வளையங்கள், தேமல் திட்டுகள், சுருக்கம் அல்லது சிலந்தி வலைகள் இன்றி சீரான பச்சை நிறத்தில் இருக்கும் ஆரோக்கியமான தக்காளி இலைகள்.',
    symptomsEn: [
      'Deep green leaflets with vigorous upright stems.',
      'No spotting, yellowing borders, or underside fuzz.',
    ],
    symptomsTa: [
      'உறுதியான நிமிர்ந்த தண்டுகளுடன் அடர் பச்சை நிற இலைகள்.',
      'புள்ளிகள், மஞ்சள் ஓரங்கள் அல்லது அடிப்பகுதிப் பூஞ்சை இல்லை.',
    ],
    preventionEn: [
      'Keep steady soil watering at the base and mulch around roots.',
      'Do quick weekly leaf checks as weather shifts.',
    ],
    preventionTa: [
      'வேர்ப் பகுதியில் சீரான நீர்ப்பாசனம் செய்து மூடாக்கு இடவும்.',
      'வானிலை மாறும்போது வாரந்தோறும் இலைகளை எளிமையாகப் பரிசோதிக்கவும்.',
    ],
    hygieneEn: [
      'Keep rows staked cleanly and weed-free.',
      'Sanitize shears before light pruning.',
    ],
    hygieneTa: [
      'குச்சிகள் நட்டு களைகள் இன்றி வரிசைகளைச் சுத்தமாக வைக்கவும்.',
      'லேசான கத்தரித்தலுக்கு முன் கருவிகளைச் சுத்தம் செய்யவும்.',
    ],
    whenToCallExpertEn:
      'Your tomato plant looks healthy. Check in with your local extension center only if new spots or curling appear.',
    whenToCallExpertTa:
      'தக்காளி பயிர் ஆரோக்கியமாக உள்ளது. புதிய புள்ளிகளோ சுருக்கங்களோ தோன்றினால் மட்டும் வேளாண் மையத்தை அணுகவும்.',
  },
];

// Strictly real, publicly verified official Indian & Tamil Nadu agricultural resources — zero fake contacts!
export const VERIFIED_EXPERT_RESOURCES: ExpertResource[] = [
  {
    id: 'kcc-india',
    nameEn: 'Kisan Call Centre (KCC)',
    nameTa: 'கிசான் அழைப்பு மையம் (KCC)',
    organizationEn: 'Ministry of Agriculture & Farmers Welfare, Govt. of India',
    organizationTa: 'வேளாண்மை மற்றும் உழவர் நல அமைச்சகம், இந்திய அரசு',
    category: 'helpline',
    regionEn: 'All India (including Tamil Nadu)',
    regionTa: 'தமிழ்நாடு உட்பட இந்தியா முழுவதும்',
    languagesEn: 'Tamil, English, Hindi, Telugu, Kannada, Malayalam & 16 more',
    languagesTa: 'தமிழ், ஆங்கிலம், இந்தி, தெலுங்கு, கன்னடம், மலையாளம் உள்ளிட்ட 22 மொழிகள்',
    hoursEn: 'Daily, 6:00 AM – 10:00 PM (Toll-Free)',
    hoursTa: 'தினமும் காலை 6:00 – இரவு 10:00 (இலவச அழைப்பு)',
    descriptionEn:
      'Free toll-free telephone advisory connecting farmers directly with trained agricultural graduates in their local language.',
    descriptionTa:
      'விவசாயிகளின் தாய்மொழியிலேயே பயிற்சி பெற்ற வேளாண் வல்லுநர்களிடம் நேரடியாக ஆலோசனை பெறும் இலவசத் தொலைபேசி சேவை.',
    phone: '1800-180-1551',
    verifiedSource: 'Govt. of India Official Helpline',
  },
  {
    id: 'tnau-agritech',
    nameEn: 'TNAU Agritech Portal',
    nameTa: 'தமிழ்நாடு வேளாண்மைப் பல்கலைக்கழக (TNAU) தளம்',
    organizationEn: 'Tamil Nadu Agricultural University, Coimbatore',
    organizationTa: 'தமிழ்நாடு வேளாண்மைப் பல்கலைக்கழகம், கோயம்புத்தூர்',
    category: 'university',
    regionEn: 'Tamil Nadu',
    regionTa: 'தமிழ்நாடு',
    languagesEn: 'Tamil & English',
    languagesTa: 'தமிழ் மற்றும் ஆங்கிலம்',
    hoursEn: '24/7 Online Crop Protection Library',
    hoursTa: '24 மணி நேர ஆன்லைன் பயிர் பாதுகாப்பு வழிகாட்டி',
    descriptionEn:
      'Authoritative university reference covering crop diseases, pest calendars, organic practices, and Tamil Nadu district advisories.',
    descriptionTa:
      'பயிர் நோய்கள், பூச்சி அட்டவணைகள், இயற்கை வேளாண்மை மற்றும் மாவட்ட ஆலோசனைகளுக்கான அதிகாரப்பூர்வ பல்கலைக்கழகத் தகவல் தளம்.',
    website: 'https://agritech.tnau.ac.in',
    verifiedSource: 'TNAU Official Portal',
  },
  {
    id: 'tnagrisnet',
    nameEn: 'TN Agriculture & Uzhavan Portal',
    nameTa: 'தமிழ்நாடு வேளாண்மை & உழவன் தளம்',
    organizationEn: 'Department of Agriculture, Government of Tamil Nadu',
    organizationTa: 'வேளாண்மைத் துறை, தமிழ்நாடு அரசு',
    category: 'portal',
    regionEn: 'Tamil Nadu (All Districts)',
    regionTa: 'தமிழ்நாடு (அனைத்து மாவட்டங்கள்)',
    languagesEn: 'Tamil & English',
    languagesTa: 'தமிழ் மற்றும் ஆங்கிலம்',
    hoursEn: 'Online Service Portal',
    hoursTa: 'ஆன்லைன் அரசு சேவை தளம்',
    descriptionEn:
      'Official portal for Tamil Nadu subsidy schemes, weather alerts, market prices, agricultural office contacts, and Uzhavan farmer services.',
    descriptionTa:
      'மானியத் திட்டங்கள், வானிலை எச்சரிக்கை, சந்தை விலைகள், வேளாண் அலுவலக விவரங்கள் மற்றும் உழவன் சேவைகளுக்கான அதிகாரப்பூர்வ தளம்.',
    website: 'https://www.tnagrisnet.tn.gov.in',
    verifiedSource: 'Govt. of Tamil Nadu',
  },
  {
    id: 'icar-kvk',
    nameEn: 'Krishi Vigyan Kendra (KVK) Finder',
    nameTa: 'வேளாண் அறிவியல் மையம் (KVK) தேடல்',
    organizationEn: 'Indian Council of Agricultural Research (ICAR)',
    organizationTa: 'இந்திய வேளாண் ஆராய்ச்சி கழகம் (ICAR)',
    category: 'fieldCenter',
    regionEn: 'All India (District-level centers)',
    regionTa: 'இந்தியா முழுவதும் (மாவட்ட அளவிலான மையங்கள்)',
    languagesEn: 'Regional Languages & English',
    languagesTa: 'மாநில மொழிகள் மற்றும் ஆங்கிலம்',
    hoursEn: 'Use portal to locate nearest district KVK',
    hoursTa: 'அருகிலுள்ள மாவட்ட KVK மையத்தைக் கண்டறிய தளம்',
    descriptionEn:
      'Find your nearest district-level Krishi Vigyan Kendra for in-person leaf sample testing, soil testing, and local scientist guidance.',
    descriptionTa:
      'நேரடி இலை மாதிரிப் பரிசோதனை, மண் பரிசோதனை மற்றும் விஞ்ஞானிகள் ஆலோசனைக்காக உங்கள் மாவட்ட KVK மையத்தைக் கண்டறியலாம்.',
    website: 'https://kvk.icar.gov.in',
    verifiedSource: 'ICAR Official Directory',
  },
  {
    id: 'mkisan-portal',
    nameEn: 'mKisan Advisory Portal',
    nameTa: 'எம்-கிசான் (mKisan) ஆலோசனைத் தளம்',
    organizationEn: 'Ministry of Agriculture & Farmers Welfare',
    organizationTa: 'வேளாண்மை மற்றும் உழவர் நல அமைச்சகம்',
    category: 'portal',
    regionEn: 'All India',
    regionTa: 'இந்தியா முழுவதும்',
    languagesEn: 'Tamil & Indian Regional Languages',
    languagesTa: 'தமிழ் மற்றும் இந்திய மாநில மொழிகள்',
    hoursEn: '24/7 SMS & Web Advisory Archive',
    hoursTa: '24 மணி நேர செய்தி மற்றும் வலை ஆலோசனை',
    descriptionEn:
      'Government portal providing location-specific weather warnings, pest outbreaks, and seasonal crop advisories by SMS.',
    descriptionTa:
      'பகுதிவாரியான வானிலை எச்சரிக்கை, பூச்சித் தாக்குதல் மற்றும் பருவகாலப் பயிர் ஆலோசனைகளைக் குறுஞ்செய்தி மூலம் வழங்கும் தளம்.',
    website: 'https://mkisan.gov.in',
    verifiedSource: 'Govt. of India',
  },
  {
    id: 'soil-health-card',
    nameEn: 'Soil Health Card Portal',
    nameTa: 'மண் வள அட்டை (Soil Health Card) தளம்',
    organizationEn: 'Department of Agriculture & Farmers Welfare',
    organizationTa: 'வேளாண்மை மற்றும் உழவர் நலத் துறை',
    category: 'fieldCenter',
    regionEn: 'All India',
    regionTa: 'இந்தியா முழுவதும்',
    languagesEn: 'Multilingual',
    languagesTa: 'பல மொழிகள்',
    hoursEn: '24/7 Online Portal',
    hoursTa: '24 மணி நேர ஆன்லைன் தளம்',
    descriptionEn:
      'Locate nearby soil testing laboratories and review crop-wise nutrient balance recommendations to strengthen plant immunity naturally.',
    descriptionTa:
      'பயிரின் இயற்கை நோய் எதிர்ப்புச் சக்தியை அதிகரிக்க அருகிலுள்ள மண் பரிசோதனை மையங்களைக் கண்டறிந்து ஊட்டச்சத்துப் பரிந்துரைகளைப் பெறலாம்.',
    website: 'https://soilhealth.dac.gov.in',
    verifiedSource: 'Govt. of India',
  },
];
