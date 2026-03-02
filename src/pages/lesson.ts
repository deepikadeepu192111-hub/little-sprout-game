import { addStars, completeLesson, getData, setData } from '../utils/storage';
import { playCorrect, playWrong, playLevelUp, showConfetti } from '../utils/audio';

interface LessonItem {
  letter: string;
  sound: string; // Used for speech synthesis lang code
  options: string[];
  correct: number;
}

interface WordItem {
  word: string;
  syllables: string[];
  meaning: string;
  translation?: string;
  distractors: string[];
}

// Full alphabets for all languages including English
const alphabets: Record<string, { langCode: string, chars: string }> = {
  en: { langCode: 'en-US', chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ" },
  hi: { langCode: 'hi-IN', chars: "अआइईउऊऋएऐओऔकखगघङचछजझञटठडढणतथदधनपफबभमयरलवशषसह" },
  ta: { langCode: 'ta-IN', chars: "அஆஇஈஉஊஎஏஐஒஓஔகஙசஞடணதநபமயரலவழளறன" },
  te: { langCode: 'te-IN', chars: "అఆఇఈఉఊఋఎఏఐఒఓఔకఖగఘఙచఛజఝఞటఠడఢణతథదధనపఫబభమయరలవశషసహళక్షఱ" },
  bn: { langCode: 'bn-IN', chars: "অআইঈউঊঋএঐওঔকখগঘঙচছজঝঞটঠডঢণতথদধনপফবভমযরলবশষসহড়ঢ়য়" },
  kn: { langCode: 'kn-IN', chars: "ಅಆಇಈಉಊಋಎಏಐಒಓಔಕಖಗಘಙಚಛಜಝಞಟಠಡಢಣತಥದಧನಪಫಬಭಮಯರಲವಶಷಸಹಳ" },
  mr: { langCode: 'mr-IN', chars: "अआइईउऊऋएऐओऔकखगघङचछजझञटठडढणतथदधनपफबभमयरलवशषसहळक्षज्ञ" },
  gu: { langCode: 'gu-IN', chars: "અઆઇઈઉઊઋએઐઓઔકખગઘઙચછજઝઞટઠડઢણતથદધનપફબભમયરલવશષસહળકક્ષજ્ઞ" },
  ml: { langCode: 'ml-IN', chars: "അആഇഈഉഊഋഎഏഐഒഓഔകഖഗഘങചഛജഝഞടഠഡഢണതഥദധനപഫബഭമയരലവശഷസഹളഴറ" }
};

function generateLessons(lang: string): LessonItem[] {
  const data = alphabets[lang] || alphabets.hi;
  const charsArr = data.chars.split('');
  return charsArr.map((char) => {
    const options = new Set<string>();
    options.add(char);
    while (options.size < 4 && options.size < charsArr.length) {
      options.add(charsArr[Math.floor(Math.random() * charsArr.length)]);
    }
    const shuffled = Array.from(options).sort(() => Math.random() - 0.5);
    return {
      letter: char,
      sound: data.langCode,
      options: shuffled,
      correct: shuffled.indexOf(char)
    };
  });
}

// Keeping the hardcoded words with English translations for World Builder
const wordData: Record<string, WordItem[]> = {
  en: [
    { word: 'APPLE', syllables: ['A', 'P', 'P', 'L', 'E'], meaning: 'APPLE', translation: '🍎', distractors: ['B', 'C', 'X'] },
    { word: 'CAT', syllables: ['C', 'A', 'T'], meaning: 'CAT', translation: '🐱', distractors: ['B', 'R', 'P'] },
    { word: 'BALL', syllables: ['B', 'A', 'L', 'L'], meaning: 'BALL', translation: '⚽', distractors: ['H', 'S', 'T'] },
  ],
  hi: [
    { word: 'कमल', syllables: ['क', 'म', 'ल'], meaning: 'कमल', translation: 'Lotus', distractors: ['ग', 'प', 'ट'] },
    { word: 'नमक', syllables: ['न', 'म', 'क'], meaning: 'नमक', translation: 'Salt', distractors: ['ल', 'च', 'र'] },
    { word: 'फल', syllables: ['फ', 'ल'], meaning: 'फल', translation: 'Fruit', distractors: ['म', 'ग', 'च'] },
    { word: 'घर', syllables: ['घ', 'र'], meaning: 'घर', translation: 'House', distractors: ['ख', 'ब', 'त'] },
    { word: 'जल', syllables: ['ज', 'ल'], meaning: 'जल', translation: 'Water', distractors: ['म', 'न', 'प'] },
  ],
  ta: [
    { word: 'படம்', syllables: ['ப', 'ட', 'ம்'], meaning: 'படம்', translation: 'Picture', distractors: ['ம', 'க'] },
    { word: 'மரம்', syllables: ['ம', 'ர', 'ம்'], meaning: 'மரம்', translation: 'Tree', distractors: ['ப', 'ல'] },
  ],
  te: [
    { word: 'పలక', syllables: ['ప', 'ల', 'క'], meaning: 'పలక', translation: 'Slate', distractors: ['మ', 'గ'] },
    { word: 'వెలయ', syllables: ['వె', 'ల', 'య'], meaning: 'వెలయ', translation: 'Light', distractors: ['ప', 'ట'] },
  ],
  bn: [{ word: 'জল', syllables: ['জ', 'ল'], meaning: 'জল', translation: 'Water', distractors: ['ম'] }],
  kn: [{ word: 'ಮರ', syllables: ['ಮ', 'ರ'], meaning: 'ಮರ', translation: 'Tree', distractors: ['ಪ'] }],
  mr: [{ word: 'कमळ', syllables: ['क', 'म', 'ळ'], meaning: 'कमळ', translation: 'Lotus', distractors: ['ग'] }],
  gu: [{ word: 'ફળ', syllables: ['ફ', 'ળ'], meaning: 'ફળ', translation: 'Fruit', distractors: ['મ'] }],
  ml: [{ word: 'മരം', syllables: ['മ', 'ര', 'ം'], meaning: 'മരം', translation: 'Tree', distractors: ['പ'] }]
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

let generatedLessons: Record<string, LessonItem[]> = {};

function getLessons(lang: string): LessonItem[] {
  if (!generatedLessons[lang]) {
    generatedLessons[lang] = generateLessons(lang);
  }
  return generatedLessons[lang];
}

let currentLesson = 0;
let currentWord = 0;
let lessonStars = 0;
let mode: 'letters' | 'words' = 'letters';
let filledSlots: string[] = [];

function getActiveLanguage() {
  const data = getData();
  return data?.profile?.language || 'hi';
}

function speakLetter(letter: string, langCode: string) {
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(letter);
    // Explicitly set language so pronunciation matches nicely
    utterance.lang = langCode;
    utterance.rate = 0.8; // slightly slower for kids
    window.speechSynthesis.speak(utterance);
  }
}

// Expose speakLetter to the global window object so onclick attributes can call it
(window as any).speakLetter = speakLetter;

function renderLanguageBadges() {
  const activeLang = getActiveLanguage();
  return `
      <div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:12px;cursor:pointer;">
        ${langs.map(l => `
            <span class="badge ${l.code === activeLang ? l.cls : ''} lang-selector" data-code="${l.code}" style="${l.code !== activeLang ? 'background: rgba(0,0,0,0.05); color: var(--text-primary);' : ''}">${l.code === 'en' ? '🇬🇧' : '🇮🇳'} ${l.name}</span>
        `).join('')}
      </div>
    `;
}

function renderLetterMode(): string {
  const langKey = getActiveLanguage();
  const lessons = getLessons(langKey);
  const item = lessons[currentLesson];
  const starIcons = Array(5).fill(0).map((_, i) => i < lessonStars ? '⭐' : '☆').join('');

  return `
    <div class="lesson-header">
      <button class="btn btn-icon" onclick="location.hash='home'" style="font-size:1rem;">←</button>
      <div class="lesson-title">Letter ${currentLesson + 1} / ${lessons.length}</div>
      <div class="lesson-stars">${starIcons}</div>
    </div>

    ${renderLanguageBadges()}

    <div class="progress-bar mb-16">
      <div class="progress-fill" style="width:${((currentLesson) / lessons.length) * 100}%"></div>
    </div>

    <div class="letter-display" style="cursor:pointer;" onclick="speakLetter('${item.letter}', '${item.sound}')">
      <span class="big-letter anim-bounce">${item.letter}</span>
      <div style="font-size: 2rem; margin-top: 8px;">🔊</div>
    </div>

    <p style="text-align:center;color:var(--text-secondary);font-weight:600;margin:12px 0;">
      Tap the sound icon to listen!
    </p>

    <div class="letter-options" id="letter-options">
      ${item.options.map((o, i) => `
        <div class="letter-option" data-idx="${i}">${o}</div>
      `).join('')}
    </div>

    <div style="text-align:center;margin-top:20px; display:flex; flex-direction:column; gap: 12px;">
      <button class="btn btn-outline" id="switch-mode">🔤 Try Word Building →</button>
    </div>
  `;
}

function renderWordMode(): string {
  const langKey = getActiveLanguage();
  const words = wordData[langKey] || wordData['hi'];
  const item = words[currentWord];
  const allParts = [...item.syllables, ...item.distractors].sort(() => Math.random() - 0.5);
  const starIcons = Array(5).fill(0).map((_, i) => i < lessonStars ? '⭐' : '☆').join('');

  // Only show translation tag if there is one (we use emoji for English or raw English word for regional languages)
  const translationHtml = item.translation ?
    `<span style="font-size:0.85rem; color:var(--text-secondary); background:#f0f0f0; padding:2px 6px; border-radius:12px;">EN: ${item.translation}</span>` : '';

  return `
    <div class="lesson-header">
      <button class="btn btn-icon" onclick="location.hash='home'" style="font-size:1rem;">←</button>
      <div class="lesson-title">Word ${currentWord + 1} / ${words.length}</div>
      <div class="lesson-stars">${starIcons}</div>
    </div>

    <div class="progress-bar mb-16">
      <div class="progress-fill" style="width:${((currentWord) / words.length) * 100}%"></div>
    </div>

    <div class="word-builder">
      <h3 style="text-align:center;margin-bottom:4px;">🔨 Build the word</h3>
      <div style="display:flex; justify-content:center; align-items:center; gap:8px; margin-bottom:12px;">
         <span style="font-size:1.2rem; font-weight:800; color:var(--primary);">${item.meaning}</span>
         ${translationHtml}
      </div>
      
      <div class="word-slots" id="word-slots">
        ${item.syllables.map((_, i) => `
          <div class="word-slot" data-pos="${i}" id="slot-${i}"></div>
        `).join('')}
      </div>
      <div class="syllable-options" id="syllable-options">
        ${allParts.map(s => `
          <button class="syllable-btn" data-syl="${s}">${s}</button>
        `).join('')}
      </div>
    </div>

    <div style="text-align:center;margin-top:16px;">
      <button class="btn btn-outline" id="switch-letters">← Back to Letters</button>
    </div>
  `;
}

function attachLetterHandlers() {
  const langKey = getActiveLanguage();
  const lessons = getLessons(langKey);
  const options = document.querySelectorAll('.letter-option');
  const item = lessons[currentLesson];

  options.forEach(opt => {
    opt.addEventListener('click', () => {
      const idx = parseInt(opt.getAttribute('data-idx') || '0');
      if (idx === item.correct) {
        opt.classList.add('correct');
        playCorrect();
        lessonStars++;
        addStars(1);

        setTimeout(() => {
          if (currentLesson < lessons.length - 1) {
            currentLesson++;
            refreshLesson();
          } else {
            playLevelUp();
            showConfetti();
            completeLesson();
            const container = document.getElementById('page-container');
            if (container) {
              container.innerHTML = `
                <div style="text-align:center;padding:60px 20px;">
                  <span style="font-size:5rem;display:block;margin-bottom:16px;" class="anim-bounce">🎉</span>
                  <h1 style="color:var(--primary);margin-bottom:8px;">Amazing!</h1>
                  <p style="color:var(--text-secondary);font-size:1.1rem;margin-bottom:24px;">You earned ${lessonStars} stars!</p>
                  <div style="font-size:2rem;margin-bottom:24px;">${'⭐'.repeat(lessonStars)}</div>
                  <button class="btn btn-primary" onclick="location.hash='badges'">🏆 View Badges</button>
                  <br/><br/>
                  <button class="btn btn-outline" onclick="location.hash='home'">🏠 Go Home</button>
                </div>
              `;
            }
          }
        }, 800);
      } else {
        opt.classList.add('wrong');
        playWrong();
        setTimeout(() => opt.classList.remove('wrong'), 600);
      }
    });
  });
}

function attachWordHandlers() {
  const langKey = getActiveLanguage();
  const words = wordData[langKey] || wordData['hi'];
  const item = words[currentWord];
  filledSlots = [];

  document.querySelectorAll('.syllable-btn').forEach((btn: Element) => {
    btn.addEventListener('click', () => {
      const syl = btn.getAttribute('data-syl') || '';

      if (item.syllables.includes(syl) && !filledSlots.includes(syl)) {
        playCorrect();
        filledSlots.push(syl);
        btn.classList.add('used');

        const correctPos = item.syllables.indexOf(syl);
        const slot = document.getElementById(`slot-${correctPos}`);
        if (slot) {
          slot.textContent = syl;
          slot.classList.add('filled');
        }

        if (filledSlots.length === item.syllables.length) {
          lessonStars++;
          addStars(2);
          setTimeout(() => {
            if (currentWord < words.length - 1) {
              currentWord++;
              refreshLesson();
            } else {
              playLevelUp();
              showConfetti();
              completeLesson();
              const container = document.getElementById('page-container');
              if (container) {
                container.innerHTML = `
                  <div style="text-align:center;padding:60px 20px;">
                    <span style="font-size:5rem;display:block;margin-bottom:16px;" class="anim-bounce">🌟</span>
                    <h1 style="color:var(--primary);margin-bottom:8px;">Word Master!</h1>
                    <p style="color:var(--text-secondary);font-size:1.1rem;margin-bottom:24px;">You built all words!</p>
                    <button class="btn btn-primary" onclick="location.hash='story'">📖 Read a Story</button>
                    <br/><br/>
                    <button class="btn btn-outline" onclick="location.hash='home'">🏠 Go Home</button>
                  </div>
                `;
              }
            }
          }, 1000);
        }
      } else {
        playWrong();
        (btn as HTMLElement).style.animation = 'wiggle 0.5s ease';
        setTimeout(() => (btn as HTMLElement).style.animation = '', 500);
      }
    });
  });
}

function bindLanguageSelectors() {
  document.querySelectorAll('.lang-selector').forEach(badge => {
    badge.addEventListener('click', () => {
      const newLang = badge.getAttribute('data-code');
      if (newLang) {
        const currentData = getData();
        const newProfile = currentData.profile
          ? { ...currentData.profile, language: newLang }
          : { name: '', avatar: '', age: 0, language: newLang };
        setData({ profile: newProfile });
        currentLesson = 0;
        currentWord = 0;
        refreshLesson();
      }
    });
  });
}

function refreshLesson() {
  const container = document.getElementById('page-container');
  if (!container) return;

  if (mode === 'letters') container.innerHTML = renderLetterMode();
  else container.innerHTML = renderWordMode();

  if (mode === 'letters') {
    attachLetterHandlers();
    bindLanguageSelectors();
  } else {
    attachWordHandlers();
  }

  const switchBtn = document.getElementById('switch-mode');
  if (switchBtn) {
    switchBtn.addEventListener('click', () => {
      mode = 'words';
      refreshLesson();
    });
  }

  const switchLettersBtn = document.getElementById('switch-letters');
  if (switchLettersBtn) {
    switchLettersBtn.addEventListener('click', () => {
      mode = 'letters';
      refreshLesson();
    })
  }
}

export function renderLesson(): string {
  currentLesson = 0;
  currentWord = 0;
  lessonStars = 0;
  mode = 'letters';

  // Automatically speak the first letter when loaded initially, if possible
  // Many browsers require user gesture first, so this might fail silently, which is fine
  const initialLang = getActiveLanguage();
  const firstLesson = getLessons(initialLang)[0];
  if (firstLesson) {
    setTimeout(() => speakLetter(firstLesson.letter, firstLesson.sound), 800);
  }

  setTimeout(() => {
    attachLetterHandlers();
    bindLanguageSelectors();

    const switchBtn = document.getElementById('switch-mode');
    if (switchBtn) {
      switchBtn.addEventListener('click', () => {
        mode = 'words';
        refreshLesson();
      });
    }

  }, 200);

  return renderLetterMode();
}
