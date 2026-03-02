import { playClick, playCorrect, playWrong } from '../utils/audio';

interface GameItem {
    id: string;
    name: string;
    image: string;
    category: string;
    translations: Record<string, string>;
    completed?: boolean;
}

const gameItems: GameItem[] = [
    {
        id: '1',
        name: 'apple',
        image: '🍎',
        category: 'fruits',
        translations: {
            'en': 'apple',
            'hi': 'सेब',
            'ta': 'ஆப்பிள்',
            'te': 'ఆపిల్',
            'kn': 'ಆಪಲ್',
            'ml': 'ആപ്പിൾ',
            'mr': 'सफरचंद',
            'bn': 'আপেল',
            'gu': 'સફરજન',
            'pa': 'ਸੇਬ'
        }
    },
    {
        id: '2',
        name: 'bat',
        image: '🦇',
        category: 'animals',
        translations: {
            'en': 'bat',
            'hi': 'चमगादड़',
            'ta': 'வௌவால்',
            'te': 'గబ్బి',
            'kn': 'ಬಾವಲಿ',
            'ml': 'വവ്വാല്',
            'mr': 'फलद्रुम',
            'bn': 'বাদুড়',
            'gu': 'પાંડુક',
            'pa': 'ਚਮਗਾਦੜ'
        }
    },
    {
        id: '3',
        name: 'cat',
        image: '🐱',
        category: 'animals',
        translations: {
            'en': 'cat',
            'hi': 'बिल्ली',
            'ta': 'பூனை',
            'te': 'పిల్లి',
            'kn': 'ಬೆಕ್ಕು',
            'ml': 'പൂച്ച',
            'mr': 'मांजर',
            'bn': 'বিড়াল',
            'gu': 'બિલાડી',
            'pa': 'ਬਿੱਲੀ'
        }
    },
    {
        id: '4',
        name: 'ball',
        image: '⚽',
        category: 'toys',
        translations: {
            'en': 'ball',
            'hi': 'गेंद',
            'ta': 'பந்து',
            'te': 'బంతి',
            'kn': 'ಚೆಂಡು',
            'ml': 'പന്ത്',
            'mr': 'चेंडू',
            'bn': 'বল',
            'gu': 'દડુ',
            'pa': 'ਗੇਂਦ'
        }
    },
    {
        id: '5',
        name: 'banana',
        image: '🍌',
        category: 'fruits',
        translations: {
            'en': 'banana',
            'hi': 'केला',
            'ta': 'வாழைப்பழம்',
            'te': 'అరటి పండు',
            'kn': 'ಬಾಳೆ ಹಣ್ಣು',
            'ml': 'വാഴപ്പഴം',
            'mr': 'केळे',
            'bn': 'কলা',
            'gu': 'કેળું',
            'pa': 'ਕੇਲਾ'
        }
    },
    {
        id: '6',
        name: 'dog',
        image: '🐕',
        category: 'animals',
        translations: {
            'en': 'dog',
            'hi': 'कुत्ता',
            'ta': 'நாய்',
            'te': 'కుక్క',
            'kn': 'ನಾಯಿ',
            'ml': 'നായ',
            'mr': 'कुत्रा',
            'bn': 'কুকুর',
            'gu': 'કૂતરો',
            'pa': 'ਕੁੱਤਾ'
        }
    }
];

const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'ta', name: 'தமிழ்', flag: '🇱🇰' },
    { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
    { code: 'kn', name: 'ಕನ್ನಡ', flag: '🇮🇳' },
    { code: 'ml', name: 'മലയാളം', flag: '🇮🇳' },
    { code: 'mr', name: 'मराठी', flag: '🇮🇳' },
    { code: 'bn', name: 'বাংলা', flag: '🇧🇩' },
    { code: 'gu', name: 'ગુજરાતી', flag: '🇮🇳' },
    { code: 'pa', name: 'ਪੰਜਾਬੀ', flag: '🇮🇳' }
];

let currentLanguage = 'en';
let currentItem: GameItem | null = null;
let score = 0;
let itemsCompleted = 0;
let isListening = false;
let recognition: any = null;

export function renderVoiceGame(): string {
    setTimeout(() => {
        initializeVoiceRecognition();
        setupEventListeners();
        startNewRound();
    }, 300);

    return `
    <div style="text-align:center;padding-top:16px; position:relative;">
      <span style="font-size:3rem; animation: float 4s ease-in-out infinite;">🎤</span>
      <h1 style="margin:8px 0 4px;">Voice Challenge</h1>
      <p style="color:var(--text-secondary);font-size:0.9rem;">Play to Learn - Speak & Learn!</p>
    </div>

    <div style="display:flex;justify-content:space-between;align-items:center;margin:16px 0;">
      <div style="display:flex;align-items:center;gap:8px;">
        <span style="font-size:1.5rem;">🏆</span>
        <span style="font-weight:bold;color:var(--primary);">Score: <span id="score">0</span></span>
      </div>
      <div style="display:flex;align-items:center;gap:8px;">
        <span style="font-size:1.5rem;">🎯</span>
        <span style="font-weight:bold;color:var(--accent);">Progress: <span id="progress">0/6</span></span>
      </div>
    </div>

    <div class="card" style="margin:16px 0;padding:20px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
        <h3 style="margin:0;color:var(--primary);">🌍 Language</h3>
        <select id="language-select" style="padding:8px 12px;border-radius:8px;border:1px solid #ddd;">
          ${languages.map(lang => `
            <option value="${lang.code}" ${lang.code === currentLanguage ? 'selected' : ''}>
              ${lang.flag} ${lang.name}
            </option>
          `).join('')}
        </select>
      </div>
    </div>

    <div class="card" style="margin:16px 0;padding:30px;background:linear-gradient(135deg,#f8f9fa,#e9ecef);">
      <div id="picture-display" style="text-align:center;margin-bottom:20px;">
        <div style="font-size:8rem;margin:20px 0;" id="current-image">🎯</div>
        <p style="color:var(--text-secondary);font-size:1.1rem;" id="instruction">Get ready...</p>
      </div>

      <div id="voice-status" style="text-align:center;margin:20px 0;">
        <div id="listening-indicator" style="display:none;">
          <div style="display:inline-flex;align-items:center;gap:8px;padding:12px 20px;background:#e3f2fd;border-radius:20px;">
            <span style="font-size:1.5rem;">🎤</span>
            <span style="color:#1976d2;font-weight:bold;">Listening...</span>
            <div class="listening-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
        
        <div id="result-display" style="display:none;">
          <div id="result-content"></div>
        </div>
      </div>

      <button id="voice-btn" class="btn btn-primary w-full" style="font-size:1.2rem;padding:16px;margin-top:20px;">
        🎤 Start Speaking
      </button>

      <div id="confidence-bar" style="display:none;margin-top:16px;">
        <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
          <span style="font-size:0.8rem;color:var(--text-secondary);">Confidence</span>
          <span id="confidence-value" style="font-size:0.8rem;color:var(--text-secondary);">0%</span>
        </div>
        <div class="progress-bar">
          <div id="confidence-fill" class="progress-fill" style="width:0%;"></div>
        </div>
      </div>
    </div>

    <div class="card" style="background:#f8f9fa;border:1px solid #e9ecef;">
      <h4 style="color:var(--text-secondary);margin-bottom:12px;">🎯 How to Play</h4>
      <ul style="font-size:0.9rem;color:var(--text-secondary);padding-left:20px;">
        <li>Look at the picture shown</li>
        <li>Click "Start Speaking" and say what you see</li>
        <li>Try to say the word clearly</li>
        <li>Get points for correct answers!</li>
      </ul>
    </div>

    <div style="display:flex;gap:8px;margin-top:16px;">
      <button class="btn btn-outline" style="flex:1;" onclick="location.hash='play-to-learn'">
        � Play to Learn
      </button>
      <button class="btn btn-outline" style="flex:1;" onclick="location.hash='home'">
        🏠 Home
      </button>
    </div>

    <style>
      @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
      }
      
      .listening-dots {
        display: flex;
        gap: 4px;
      }
      
      .listening-dots span {
        width: 8px;
        height: 8px;
        background: #1976d2;
        border-radius: 50%;
        animation: pulse 1.4s infinite ease-in-out both;
      }
      
      .listening-dots span:nth-child(1) { animation-delay: -0.32s; }
      .listening-dots span:nth-child(2) { animation-delay: -0.16s; }
      .listening-dots span:nth-child(3) { animation-delay: 0s; }
      
      @keyframes pulse {
        0%, 80%, 100% {
          transform: scale(0);
          opacity: 0.5;
        }
        40% {
          transform: scale(1);
          opacity: 1;
        }
      }

      .correct-answer {
        animation: correctPulse 0.6s ease;
        background: linear-gradient(135deg, #4caf50, #8bc34a) !important;
        color: white !important;
      }

      .wrong-answer {
        animation: wrongShake 0.6s ease;
        background: linear-gradient(135deg, #f44336, #e91e63) !important;
        color: white !important;
      }

      @keyframes correctPulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
      }

      @keyframes wrongShake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
      }
    </style>
  `;
}

function initializeVoiceRecognition() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = getLanguageCode(currentLanguage);

        recognition.onresult = (event: any) => {
            const transcript = event.results[0][0].transcript.toLowerCase().trim();
            const confidence = Math.round(event.results[0][0].confidence * 100);
            checkAnswer(transcript, confidence);
        };

        recognition.onerror = (event: any) => {
            console.error('Speech recognition error:', event.error);
            stopListening();
            showError('Could not understand. Please try again!');
        };

        recognition.onend = () => {
            stopListening();
        };
    } else {
        showError('Speech recognition is not supported in your browser.');
    }
}

function getLanguageCode(lang: string): string {
    const langMap: Record<string, string> = {
        'en': 'en-US',
        'hi': 'hi-IN',
        'ta': 'ta-IN',
        'te': 'te-IN',
        'kn': 'kn-IN',
        'ml': 'ml-IN',
        'mr': 'mr-IN',
        'bn': 'bn-IN',
        'gu': 'gu-IN',
        'pa': 'pa-IN'
    };
    return langMap[lang] || 'en-US';
}

function setupEventListeners() {
    const voiceBtn = document.getElementById('voice-btn');
    const languageSelect = document.getElementById('language-select');
    const restartBtn = document.getElementById('restart-btn');

    voiceBtn?.addEventListener('click', toggleListening);
    
    languageSelect?.addEventListener('change', (e) => {
        currentLanguage = (e.target as HTMLSelectElement).value;
        if (recognition) {
            recognition.lang = getLanguageCode(currentLanguage);
        }
    });

    restartBtn?.addEventListener('click', restartGame);
}

function startNewRound() {
    const availableItems = gameItems.filter(item => !item.completed);
    if (availableItems.length === 0) {
        endGame();
        return;
    }

    currentItem = availableItems[Math.floor(Math.random() * availableItems.length)];
    
    const imageEl = document.getElementById('current-image');
    const instructionEl = document.getElementById('instruction');
    const voiceBtn = document.getElementById('voice-btn');
    
    if (imageEl) imageEl.textContent = currentItem.image;
    
    // Update instruction and button based on recognition availability
    if (instructionEl) {
        if (!recognition) {
            instructionEl.textContent = 'Voice recognition not available in this browser.';
            if (voiceBtn) {
                voiceBtn.textContent = '🚫 Voice Not Available';
                voiceBtn.disabled = true;
                voiceBtn.classList.add('btn-disabled');
            }
        } else {
            instructionEl.textContent = 'What do you see? Say it out loud!';
            if (voiceBtn) {
                voiceBtn.textContent = '🎤 Start Speaking';
                voiceBtn.disabled = false;
                voiceBtn.classList.remove('btn-disabled');
            }
        }
    }
    
    // Reset UI
    hideResult();
    updateScore();
}

function toggleListening() {
    if (isListening) {
        stopListening();
    } else {
        startListening();
    }
}

function startListening() {
    if (!recognition || !currentItem) {
        showError('Voice recognition not available. Please refresh the page.');
        return;
    }

    isListening = true;
    const voiceBtn = document.getElementById('voice-btn');
    const listeningIndicator = document.getElementById('listening-indicator');
    
    if (voiceBtn) {
        voiceBtn.innerHTML = '⏹️ Stop Listening';
        voiceBtn.classList.add('btn-danger');
    }
    
    if (listeningIndicator) {
        listeningIndicator.style.display = 'block';
    }

    try {
        recognition.start();
    } catch (error) {
        console.error('Failed to start recognition:', error);
        stopListening();
        showError('Failed to start voice recognition. Please try again.');
    }
}

function stopListening() {
    isListening = false;
    const voiceBtn = document.getElementById('voice-btn');
    const listeningIndicator = document.getElementById('listening-indicator');
    
    if (voiceBtn) {
        voiceBtn.innerHTML = '🎤 Start Speaking';
        voiceBtn.classList.remove('btn-danger');
    }
    
    if (listeningIndicator) {
        listeningIndicator.style.display = 'none';
    }

    if (recognition) {
        try {
            recognition.stop();
        } catch (error) {
            // Already stopped
        }
    }
}

function checkAnswer(transcript: string, confidence: number) {
    if (!currentItem) return;

    const correctAnswer = currentItem.translations[currentLanguage].toLowerCase();
    const isCorrect = transcript.includes(correctAnswer) || correctAnswer.includes(transcript);
    
    showConfidence(confidence);
    
    if (isCorrect) {
        handleCorrectAnswer();
    } else {
        handleWrongAnswer(transcript, correctAnswer);
    }
}

function handleCorrectAnswer() {
    if (!currentItem) return;
    
    playCorrect();
    currentItem.completed = true;
    score += 10;
    itemsCompleted++;
    
    showResult(true, `🎉 Excellent! You said "${currentItem.translations[currentLanguage]}" correctly!`);
    updateScore();
    
    setTimeout(() => {
        startNewRound();
    }, 2000);
}

function handleWrongAnswer(transcript: string, correctAnswer: string) {
    if (!currentItem) return;
    
    playWrong();
    showResult(false, `🤔 You said "${transcript}". The correct answer is "${correctAnswer}". Try again!`);
    
    setTimeout(() => {
        hideResult();
    }, 3000);
}

function showResult(isCorrect: boolean, message: string) {
    const resultDisplay = document.getElementById('result-display');
    const resultContent = document.getElementById('result-content');
    
    if (resultDisplay && resultContent) {
        resultContent.innerHTML = `
          <div class="card ${isCorrect ? 'correct-answer' : 'wrong-answer'}" style="padding:16px;">
            <p style="margin:0;font-weight:bold;">${message}</p>
          </div>
        `;
        resultDisplay.style.display = 'block';
    }
}

function hideResult() {
    const resultDisplay = document.getElementById('result-display');
    if (resultDisplay) {
        resultDisplay.style.display = 'none';
    }
}

function showConfidence(confidence: number) {
    const confidenceBar = document.getElementById('confidence-bar');
    const confidenceFill = document.getElementById('confidence-fill');
    const confidenceValue = document.getElementById('confidence-value');
    
    if (confidenceBar && confidenceFill && confidenceValue) {
        confidenceBar.style.display = 'block';
        confidenceFill.style.width = `${confidence}%`;
        confidenceValue.textContent = `${confidence}%`;
        
        setTimeout(() => {
            confidenceBar.style.display = 'none';
        }, 2000);
    }
}

function showError(message: string) {
    const resultDisplay = document.getElementById('result-display');
    const resultContent = document.getElementById('result-content');
    
    if (resultDisplay && resultContent) {
        resultContent.innerHTML = `
          <div class="card wrong-answer" style="padding:16px;">
            <p style="margin:0;font-weight:bold;">${message}</p>
          </div>
        `;
        resultDisplay.style.display = 'block';
        
        setTimeout(() => {
            hideResult();
        }, 3000);
    }
}

function updateScore() {
    const scoreEl = document.getElementById('score');
    const progressEl = document.getElementById('progress');
    
    if (scoreEl) scoreEl.textContent = score.toString();
    if (progressEl) progressEl.textContent = `${itemsCompleted}/${gameItems.length}`;
}

function restartGame() {
    playClick();
    score = 0;
    itemsCompleted = 0;
    gameItems.forEach(item => delete item.completed);
    startNewRound();
}

function endGame() {
    const imageEl = document.getElementById('current-image');
    const instructionEl = document.getElementById('instruction');
    const voiceBtn = document.getElementById('voice-btn');
    
    if (imageEl) imageEl.textContent = '🏆';
    if (instructionEl) {
        instructionEl.innerHTML = `
          <div style="font-size:1.2rem;color:var(--primary);font-weight:bold;margin-bottom:8px;">
            Game Complete!
          </div>
          <div style="font-size:1rem;">
            Final Score: ${score} points
          </div>
        `;
    }
    
    if (voiceBtn) {
        voiceBtn.textContent = '🔄 Play Again';
        voiceBtn.onclick = restartGame;
    }
}
