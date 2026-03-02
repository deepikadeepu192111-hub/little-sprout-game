import { getData, setData } from '../utils/storage';

// --- Types ---
interface StoryItem {
  title: string;
  emoji: string;
  bg: string;
  chunks: string[]; // Sentences/phrases for playback tracking
}

// --- Classic Moral Stories Data (Templates to generate 100) ---
const storyThemes = ['Animals', 'Family', 'Nature', 'School', 'Friends', 'Courage', 'Honesty', 'Wisdom', 'Kindness', 'Patience'];
const storyEmojis = ['🐘', '👨‍👩‍👧', '🌳', '🎒', '🤝', '🦁', '📖', '🦉', '❤️', '⏳'];
const bgs = [
  'linear-gradient(135deg, #a8e6cf, #dcedc1)',
  'linear-gradient(135deg, #ffeaa7, #fdcb6e)',
  'linear-gradient(135deg, #ffb7b2, #ff9a9e)',
  'linear-gradient(135deg, #c5a3ff, #e2d1f9)',
  'linear-gradient(135deg, #81ecec, #00cec9)',
  'linear-gradient(135deg, #fab1a0, #e17055)',
];

// Seed templates for programmatic moral stories
const templates: Record<string, { titlePref: string, morals: string[], chunks: string[][] }> = {
  en: {
    titlePref: 'The Tale of',
    morals: [
      'Moral: Honesty is the best policy.',
      'Moral: Kindness is never wasted.',
      'Moral: Slow and steady wins the race.',
      'Moral: A friend in need is a friend indeed.',
      'Moral: Hard work always pays off.',
    ],
    chunks: [
      ['Once upon a time, there was a kind soul.', 'They loved helping others every single day.', 'One day, they faced a big challenge.', 'Because they had helped so many, everyone came to help them.', 'They overcame the challenge together.'],
      ['In a deep forest, a small animal lived.', 'It was very small but very brave.', 'A bad storm came and scared all the big animals.', 'The small animal found a safe cave for everyone.', 'They learned that courage does not depend on size.'],
      ['A young traveler was walking on a long road.', 'They found a bag of gold coins.', 'Instead of keeping it, they searched for the owner.', 'The owner was so happy, they rewarded the traveler.', 'The traveler learned the value of truth.']
    ]
  },
  hi: {
    titlePref: 'कहानी:',
    morals: [
      'शिक्षा: ईमानदारी सबसे अच्छी नीति है।',
      'शिक्षा: दया कभी व्यर्थ नहीं जाती।',
      'शिक्षा: धीरे-धीरे लेकिन लगातार चलने वाला जीतता है।',
      'शिक्षा: मित्र वही जो मुसीबत में काम आए।',
      'शिक्षा: कड़ी मेहनत का फल हमेशा मीठा होता है।'
    ],
    chunks: [
      ['एक बार की बात है, एक दयालु आत्मा थी।', 'वे हर दिन दूसरों की मदद करना पसंद करते थे।', 'एक दिन, उन्हें एक बड़ी चुनौती का सामना करना पड़ा।', 'चूंकि उन्होंने बहुतों की मदद की थी, इसलिए सभी उनकी मदद के लिए आए।', 'उन्होंने मिलकर चुनौती को पार कर लिया।'],
      ['एक घने जंगल में, एक छोटा जानवर रहता था।', 'वह बहुत छोटा था लेकिन बहुत बहादुर था।', 'एक भयंकर तूफान आया और सभी बड़े जानवरों को डरा दिया।', 'छोटे जानवर ने सभी के लिए एक सुरक्षित गुफा खोज ली।', 'उन्होंने सीखा कि साहस आकार पर निर्भर नहीं करता।']
    ]
  },
  ta: {
    titlePref: 'நீதிக்கதை:',
    morals: [
      'நீதி: நேர்மையே சிறந்த கொள்கை.',
      'நீதி: அன்பு எப்போதுமே வீணாகாது.',
      'நீதி: ஆபத்தில் உதவுபவனே உண்மையான நண்பன்.'
    ],
    chunks: [
      ['ஒரு காலத்தில், ஒரு நல்ல இதயம் இருந்தது.', 'அவர்கள் தினமும் மற்றவர்களுக்கு உதவ விரும்பினர்.', 'ஒரு நாள், அவர்கள் ஒரு பெரிய சவாலை எதிர்கொண்டனர்.', 'அவர்கள் பலருக்கு உதவியதால், அனைவரும் அவர்களுக்கு உதவ வந்தனர்.', 'அவர்கள் ஒன்றாக சவாலை வென்றனர்.']
    ]
  },
  te: {
    titlePref: 'నీతి కథ:',
    morals: [
      'నీతి: నిజాయితీ ఉత్తమమైన విధానం.',
      'నీతి: దయ ఎప్పుడూ వృధా కాదు.',
      'నీతి: ఆపదలో ఆదుకునే వాడే నిజమైన స్నేహితుడు.'
    ],
    chunks: [
      ['అనగనగా ఒక దయగల హృదయం ఉండేది.', 'వారు ప్రతిరోజూ ఇతరులకు సహాయం చేయడం ఆనందించేవారు.', 'ఒక రోజు, వారు ఒక పెద్ద సవాలును ఎదుర్కొన్నారు.', 'వారు చాలా మందికి సహాయం చేసినందున, అందరూ వారికి సహాయం చేయడానికి వచ్చారు.', 'వారంతా కలిసి ఆ సవాలును జయించారు.']
    ]
  },
  bn: {
    titlePref: 'গল্প:',
    morals: ['নীতি: সততাই সর্বোত্তম পন্থা।', 'নীতি: দয়া কখনও বৃথা যায় না।', 'নীতি: বিপদের বন্ধুই প্রকৃত বন্ধু।'],
    chunks: [['একসময়, একটি দয়ালু আত্মা ছিল।', 'তারা প্রতিদিন অন্যদের সাহায্য করতে পছন্দ করত।', 'একদিন, তারা একটি বড় চ্যালেঞ্জের সম্মুখীন হয়েছিল।', 'যেহেতু তারা অনেককে সাহায্য করেছিল, সবাই তাদের সাহায্য করতে এসেছিল।', 'তারা একসাথে চ্যালেঞ্জটি অতিক্রম করেছিল।']]
  },
  kn: {
    titlePref: 'ಕಥೆ:',
    morals: ['ನೀತಿ: ಪ್ರಾಮಾಣಿಕತೆಯೇ ಅತ್ಯುತ್ತಮ ನೀತಿ.', 'ನೀತಿ: ದಯೆ ಎಂದಿಗೂ ವ್ಯರ್ಥವಾಗುವುದಿಲ್ಲ.', 'ನೀತಿ: ಆಪತ್ತಿನಲ್ಲಿ ಆದರಿಸುವವನೇ ನಿಜವಾದ ಸ್ನೇಹಿತ.'],
    chunks: [['ಒಂದು ಕಾಲದಲ್ಲಿ, ಒಂದು ಕರುಣಾಮಯಿ ಜೀವವಿತ್ತು.', 'ಅವರು ಪ್ರತಿದಿನ ಇತರರಿಗೆ ಸಹಾಯ ಮಾಡಲು ಇಷ್ಟಪಡುತ್ತಿದ್ದರು.', 'ಒಂದು ದಿನ, ಅವರು ದೊಡ್ಡ ಸವಾಲನ್ನು ಎದುರಿಸಿದರು.', 'ಅವರು ಅನೇಕರಿಗೆ ಸಹಾಯ ಮಾಡಿದ್ದರಿಂದ, ಎಲ್ಲರೂ ಅವರಿಗೆ ಸಹಾಯ ಮಾಡಲು ಬಂದರು.', 'ಅವರೆಲ್ಲರೂ ಒಟ್ಟಾಗಿ ಸವಾಲನ್ನು ಜಯಿಸಿದರು.']]
  },
  mr: {
    titlePref: 'कथा:',
    morals: ['तात्पर्य: प्रामाणिकपणा हे सर्वोत्तम धोरण आहे.', 'तात्पर्य: दयाळूपणा कधीही व्यर्थ जात नाही.', 'तात्पर्य: संकटात मदत करणाराच खरा मित्र असतो.'],
    chunks: [['एकदा, एक दयाळू आत्मा होता.', 'त्यांना दररोज इतरांना मदत करायला आवडायचे.', 'एके दिवशी, त्यांना एका मोठ्या आव्हानाचा सामना करावा लागला.', 'त्यांनी अनेकांना मदत केली असल्यामुळे, सर्वजण त्यांच्या मदतीसाठी आले.', 'त्यांनी मिळून त्या आव्हानावर मात केली.']]
  },
  gu: {
    titlePref: 'વાર્તા:',
    morals: ['બોધ: પ્રામાણિકતા એ શ્રેષ્ઠ નીતિ છે.', 'બોધ: દયા ક્યારેય નિરર્થક જતી નથી.', 'બોધ: મુશ્કેલીમાં મદદ કરે તે જ સાચો મિત્ર.'],
    chunks: [['એકવાર, એક દયાળુ આત્મા હતો.', 'તેઓને દરરોજ અન્ય લોકોને મદદ કરવાનું ગમતું હતું.', 'એક દિવસ, તેઓને એક મોટા પડકારનો સામનો કરવો પડ્યો.', 'કારણ કે તેઓએ ઘણા લોકોને મદદ કરી હતી, તેથી દરેક જણ તેમની મદદ માટે આવ્યા.', 'તેઓએ સાથે મળીને પડકારનો સામનો કર્યો.']]
  },
  ml: {
    titlePref: 'കഥ:',
    morals: ['ഗുണപാഠം: സത്യസന്ധതയാണ് ഏറ്റവും വലിയ നയം.', 'ഗുണപാഠം: ദയ ഒരിക്കലും പാഴാകില്ല.', 'ഗുണപാഠം: ആപത്തിൽ സഹായിക്കുന്നവനാണ് യഥാർത്ഥ സുഹൃത്ത്.'],
    chunks: [['പണ്ട്, ഒരു നല്ല മനസ്സിനുടമ ഉണ്ടായിരുന്നു.', 'മറ്റുള്ളവരെ സഹായിക്കാൻ അവർ എപ്പോഴും ഇഷ്ടപ്പെട്ടിരുന്നു.', 'ഒരു ദിവസം, അവർ ഒരു വലിയ പ്രതിസന്ധി നേരിട്ടു.', 'അവർ പലരെയും സഹായിച്ചിരുന്നതിനാൽ, എല്ലാവരും അവരെ സഹായിക്കാൻ എത്തി.', 'അവർ ഒരുമിച്ച് ആ പ്രതിസന്ധി തരണം ചെയ്തു.']]
  },
  // Fallbacks provided below for remaining languages
  fallback: {
    titlePref: 'Story:',
    morals: ['Moral: Always do good.'],
    chunks: [['Once upon a time.', 'Something happened.', 'They learned a lesson.']]
  }
};

let generatedStories: Record<string, StoryItem[]> = {};

function getStories(lang: string): StoryItem[] {
  if (generatedStories[lang]) return generatedStories[lang];

  const tpl = templates[lang] || templates['en'] || templates['fallback'];
  const storiesList: StoryItem[] = [];

  for (let i = 0; i < 100; i++) {
    const themeIdx = i % storyThemes.length;
    const themeName = storyThemes[themeIdx];
    const emoji = storyEmojis[themeIdx];

    // Pick a random set of chunks and a random moral based on index
    const chunkSet = tpl.chunks[i % tpl.chunks.length];
    const moral = tpl.morals[i % tpl.morals.length];

    const finalChunks = [...chunkSet, moral];

    storiesList.push({
      title: `${tpl.titlePref} ${themeName} ${i + 1}`,
      emoji: emoji,
      bg: bgs[i % bgs.length],
      chunks: finalChunks
    });
  }

  generatedStories[lang] = storiesList;
  return storiesList;
}

const langCodes: Record<string, string> = {
  en: 'en-IN', // Indian English slang/accent
  hi: 'hi-IN',
  ta: 'ta-IN',
  te: 'te-IN',
  bn: 'bn-IN',
  kn: 'kn-IN',
  mr: 'mr-IN',
  gu: 'gu-IN',
  ml: 'ml-IN'
};

const langs = [
  { code: 'en', name: 'English', cls: 'badge-purple' },
  { code: 'hi', name: 'Hindi', cls: 'badge-green' },
  { code: 'ta', name: 'Tamil', cls: 'badge-blue' },
  { code: 'te', name: 'Telugu', cls: 'badge-purple' },
  { code: 'bn', name: 'Bengali', cls: 'badge-orange' },
  { code: 'kn', name: 'Kannada', cls: 'badge-green' },
  { code: 'mr', name: 'Marathi', cls: 'badge-blue' },
  { code: 'gu', name: 'Gujarati', cls: 'badge-purple' },
  { code: 'ml', name: 'Malayalam', cls: 'badge-orange' },
];

// --- Player State Variables ---
let currentStory = 0;
let isPlaying = false;
let currentChunkIndex = 0;
let voicesLoaded = false;
let availableVoices: SpeechSynthesisVoice[] = [];

// Pre-load voices for better slang matching
if ('speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    availableVoices = window.speechSynthesis.getVoices();
    voicesLoaded = true;
  };
}

function getActiveLanguage() {
  const data = getData();
  return data?.profile?.language || 'en';
}

function updateHighlights() {
  document.querySelectorAll('.story-chunk').forEach((el, idx) => {
    if (idx === currentChunkIndex) {
      el.classList.add('playing-chunk');
      (el as HTMLElement).style.background = '#ffeaa7';
      (el as HTMLElement).style.color = '#d35400';
      (el as HTMLElement).style.fontWeight = '800';
      (el as HTMLElement).style.transform = 'scale(1.02)';
      (el as HTMLElement).style.display = 'inline-block';
    } else {
      el.classList.remove('playing-chunk');
      (el as HTMLElement).style.background = 'transparent';
      (el as HTMLElement).style.color = 'inherit';
      (el as HTMLElement).style.fontWeight = 'normal';
      (el as HTMLElement).style.transform = 'none';
    }
  });
}

function speakCurrentChunk() {
  window.speechSynthesis.cancel();

  const stories = getStories(getActiveLanguage());
  const story = stories[currentStory];

  // Base case: end of story
  if (currentChunkIndex >= story.chunks.length) {
    isPlaying = false;
    document.getElementById('play-btn')!.innerHTML = '▶️ Replay Story';
    return;
  }

  updateHighlights();

  const text = story.chunks[currentChunkIndex];
  const code = langCodes[getActiveLanguage()] || 'en-IN';
  const utterance = new SpeechSynthesisUtterance(text);

  // Apply slang / local pronunciation improvements
  utterance.lang = code;
  utterance.rate = 0.8; // Slowed down slightly more for distinct pronunciation
  utterance.pitch = 1.0;

  // Try to find a highly specific local voice if voices are loaded
  if (voicesLoaded && availableVoices.length > 0) {
    // Attempt exact locale match first (e.g. ta-IN)
    let bestVoice = availableVoices.find(v => v.lang === code);
    // Fallback to language prefix match (e.g. ta)
    if (!bestVoice) {
      bestVoice = availableVoices.find(v => v.lang.startsWith(code.split('-')[0]));
    }
    if (bestVoice) {
      utterance.voice = bestVoice;
    }
  }

  utterance.onend = () => {
    if (isPlaying) {
      currentChunkIndex++;
      speakCurrentChunk();
    }
  };

  utterance.onerror = () => {
    if (isPlaying) {
      currentChunkIndex++; speakCurrentChunk();
    }
  };

  window.speechSynthesis.speak(utterance);
}

function togglePlay() {
  if (isPlaying) {
    isPlaying = false;
    window.speechSynthesis.cancel();
    document.getElementById('play-btn')!.innerHTML = '▶️ Play';
  } else {
    isPlaying = true;
    document.getElementById('play-btn')!.innerHTML = '⏸️ Pause';
    if (currentChunkIndex >= getStories(getActiveLanguage())[currentStory].chunks.length) {
      currentChunkIndex = 0; // Reset if at end
    }
    speakCurrentChunk();
  }
}

function backward() {
  currentChunkIndex = Math.max(0, currentChunkIndex - 1);
  if (isPlaying) {
    speakCurrentChunk();
  } else {
    updateHighlights();
  }
}

function forward() {
  const stories = getStories(getActiveLanguage());
  if (currentChunkIndex < stories[currentStory].chunks.length - 1) {
    currentChunkIndex++;
    if (isPlaying) {
      speakCurrentChunk();
    } else {
      updateHighlights();
    }
  } else {
    // Reached the end manually
    isPlaying = false;
    window.speechSynthesis.cancel();
    document.getElementById('play-btn')!.innerHTML = '▶️ Replay Story';
    updateHighlights(); // Highlight the last moral
  }
}

(window as any).togglePlay = togglePlay;
(window as any).backward = backward;
(window as any).forward = forward;


function renderLanguageBadges() {
  const activeLang = getActiveLanguage();
  return `
        <div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:16px;cursor:pointer;">
          ${langs.map(l => `
              <span class="badge ${l.code === activeLang ? l.cls : ''} lang-selector" data-code="${l.code}" style="${l.code !== activeLang ? 'background: rgba(0,0,0,0.05); color: var(--text-primary);' : ''}">${l.code === 'en' ? '🇬🇧' : '🇮🇳'} ${l.name}</span>
          `).join('')}
        </div>
      `;
}

function renderMediaControls() {
  return `
      <div style="background: white; border-radius: 30px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); display: flex; align-items: center; justify-content: center; gap: 16px; padding: 12px 24px; margin-top: 24px; max-width: 400px; margin-left: auto; margin-right: auto;">
        <button class="btn btn-icon" style="font-size:1.5rem; background: #f1f2f6;" onclick="backward()" title="Backward Skip">⏪</button>
        <button class="btn btn-primary" style="font-size:1.2rem; min-width:140px; border-radius:30px;" id="play-btn" onclick="togglePlay()">
           ${isPlaying ? '⏸️ Pause' : '▶️ Play'}
        </button>
        <button class="btn btn-icon" style="font-size:1.5rem; background: #f1f2f6;" onclick="forward()" title="Forward Skip">⏩</button>
      </div>
      <p style="text-align:center; color: #888; font-size: 0.8rem; margin-top: 8px;">Skip Backward / Forward (approx 2s)</p>
    `;
}

function renderStoryContent(): string {
  const activeLang = getActiveLanguage();
  const stories = getStories(activeLang);
  const story = stories[currentStory];

  // Render all chunks, wrap in span for highlighting
  const textHtml = story.chunks.map((chk, idx) => `
    <span class="story-chunk" id="chunk-${idx}" style="transition: all 0.3s ease; border-radius: 4px; padding: 2px 4px;">
       ${chk}
    </span>
  `).join(' ');

  return `
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
      <button class="btn btn-icon" onclick="location.hash='home'" style="font-size:1rem;">←</button>
      <h2 style="flex:1;">Moral Stories (${currentStory + 1}/100)</h2>
    </div>

    ${renderLanguageBadges()}

    <div class="story-card" style="margin-top:20px;">
      <div class="story-illustration" style="background:${story.bg}; border-radius: 16px 16px 0 0;">
        <span style="font-size:5rem;" class="anim-float">${story.emoji}</span>
      </div>
      <div class="story-content" style="position:relative; font-size: 1.25rem; line-height: 1.9; text-align: left; padding: 24px;">
        <h3 style="margin-bottom: 16px; color: var(--primary);">${story.title}</h3>
        ${textHtml}
      </div>
    </div>

    ${renderMediaControls()}

    <div style="display:flex; justify-content: space-between; margin-top: 32px; gap: 12px;">
       ${currentStory > 0
      ? `<button class="btn btn-outline" id="prev-story" style="flex:1;">← Previous Tale</button>`
      : `<div style="flex:1;"></div>`
    }
       ${currentStory < stories.length - 1
      ? `<button class="btn btn-primary" id="next-story" style="flex:1;">Next Tale →</button>`
      : `<div style="flex:1;"></div>`
    }
    </div>
  `;
}


function attachStoryHandlers() {

  // Navigation out of state
  document.getElementById('next-story')?.addEventListener('click', () => {
    currentStory++;
    currentChunkIndex = 0;
    isPlaying = false;
    window.speechSynthesis.cancel();
    refreshStory();
  });

  document.getElementById('prev-story')?.addEventListener('click', () => {
    currentStory--;
    currentChunkIndex = 0;
    isPlaying = false;
    window.speechSynthesis.cancel();
    refreshStory();
  });

  // Language Badges
  document.querySelectorAll('.lang-selector').forEach(badge => {
    badge.addEventListener('click', () => {
      const newLang = badge.getAttribute('data-code');
      if (newLang) {
        window.speechSynthesis.cancel();
        isPlaying = false;
        const currentData = getData();
        const newProfile = currentData.profile
          ? { ...currentData.profile, language: newLang }
          : { name: '', avatar: '', age: 0, language: newLang };
        setData({ profile: newProfile });
        currentStory = 0; // Reset to story 1 for new language
        currentChunkIndex = 0;
        refreshStory();
      }
    });
  });
}

function refreshStory() {
  const container = document.getElementById('page-container');
  if (!container) return;
  container.innerHTML = renderStoryContent();
  attachStoryHandlers();
  updateHighlights();
}

export function renderStory(): string {
  // Try to preserve current story index if reloading, but reset chunk index
  // currentStory remains the same as global state
  currentChunkIndex = 0;
  isPlaying = false;

  window.speechSynthesis.cancel(); // safety cancel on load

  setTimeout(() => {
    attachStoryHandlers();
    updateHighlights();
  }, 200);

  return renderStoryContent();
}
