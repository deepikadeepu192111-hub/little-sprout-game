import { GoogleGenerativeAI } from '@google/generative-ai';
import { marked } from 'marked';

// Initialize the Gemini API client
const API_KEY = 'AIzaSyDzDUSQAS5hccmQkomB6AQwejYRI36j__A';
const genAI = new GoogleGenerativeAI(API_KEY);

// Define System Instructions for the Persona
const SYSTEM_PROMPT = `
You are Sprout, a friendly, encouraging, and magical cartoon sprout! You love helping young children learn to read, write, and explore the world. 
RULES:
1. Use very simple language. Keep sentences short.
2. Use emojis often! 
3. Always be incredibly POSITIVE and ENCOURAGING.
4. Keep answers brief (2-4 short sentences max) unless explaining a story.
5. If the child asks a complex or inappropriate question, gently steer them back to learning about nature, letters, or stories.
6. Address the user as 'little friend'.
`;

interface ChatMessage {
    role: 'user' | 'model';
    text: string;
}

let chatHistory: ChatMessage[] = [];

let isGenerating = false;

function speakText(text: string) {
    window.speechSynthesis.cancel();
    // Strip emojis and basic markdown for speech
    const cleanText = text.replace(/[*_#~]/g, '').replace(/[\u{1F600}-\u{1F64F}|\u{1F300}-\u{1F5FF}|\u{1F680}-\u{1F6FF}|\u{1F1E0}-\u{1F1FF}|\u{2600}-\u{26FF}|\u{2700}-\u{27BF}]/gu, '');

    const utterance = new SpeechSynthesisUtterance(cleanText);
    // Default to English since Sprout mostly speaks English right now, 
    // but could adapt to user profile language later
    utterance.lang = 'en-US';
    utterance.rate = 0.9;
    utterance.pitch = 1.2; // Friendly high pitch for Sprout!

    // Try to find a friendly native voice
    const voices = window.speechSynthesis.getVoices();
    const happyVoice = voices.find(v => v.lang.includes('en-IN') || v.lang.includes('en-GB') || v.name.includes('Google'));
    if (happyVoice) utterance.voice = happyVoice;

    window.speechSynthesis.speak(utterance);
}

async function handleSend() {
    if (isGenerating) return;

    const inputEl = document.getElementById('chat-input') as HTMLInputElement;
    const rawText = inputEl.value.trim();
    if (!rawText) return;

    // Add user message to history
    chatHistory.push({ role: 'user', text: rawText });
    inputEl.value = '';
    refreshChatUI();
    scrollToBottom();

    isGenerating = true;
    document.getElementById('send-btn')!.innerHTML = '⏳';

    try {
        // We use gemini-1.5-flash-latest as it is fast and supports system instructions
        const model = genAI.getGenerativeModel({
            model: "gemini-1.5-flash-latest",
            systemInstruction: SYSTEM_PROMPT
        });

        // Format history for the API. 
        // The history needs to exclude the immediate new prompt, and map roles tightly.
        const apiHistory = chatHistory.slice(0, -1).map(msg => ({
            role: msg.role === 'model' ? 'model' : 'user',
            parts: [{ text: msg.text }]
        }));

        const chat = model.startChat({
            history: apiHistory.length > 0 ? apiHistory : undefined,
        });

        const result = await chat.sendMessage(rawText);
        const responseText = result.response.text();

        chatHistory.push({ role: 'model', text: responseText });

    } catch (error) {
        console.error("Gemini API Error:", error);
        chatHistory.push({ role: 'model', text: "Oh no! 🥀 A little bug ate my words. Can you try asking that again later?" });
    } finally {
        isGenerating = false;
        refreshChatUI();
        scrollToBottom();
    }
}

function scrollToBottom() {
    setTimeout(() => {
        const chatBox = document.getElementById('chat-history-box');
        if (chatBox) {
            chatBox.scrollTop = chatBox.scrollHeight;
        }
    }, 100);
}

function renderMessage(msg: ChatMessage, index: number) {
    const isUser = msg.role === 'user';

    // Render markdown safely
    const htmlContent = isUser ? msg.text : marked.parse(msg.text) as string;

    return `
    <div style="display: flex; gap: 12px; margin-bottom: 24px; flex-direction: ${isUser ? 'row-reverse' : 'row'}; align-items: flex-end;">
      <div style="width: 40px; height: 40px; border-radius: 50%; background: ${isUser ? 'var(--primary)' : 'var(--accent)'}; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; flex-shrink: 0; box-shadow: 0 4px 10px rgba(0,0,0,0.1);">
        ${isUser ? '👦' : '🌱'}
      </div>
      
      <div style="max-width: 75%; position: relative;">
        <div class="chat-bubble" style="
          background: ${isUser ? '#ffffff' : '#f8f9fa'};
          border: 2px solid ${isUser ? 'var(--primary)' : 'rgba(0,0,0,0.05)'};
          padding: 16px 20px;
          border-radius: ${isUser ? '24px 24px 0 24px' : '24px 24px 24px 0'};
          font-size: 1.1rem;
          line-height: 1.6;
          box-shadow: 0 4px 15px rgba(0,0,0,0.05);
          color: var(--text-primary);
        ">
          ${htmlContent}
        </div>
        
        ${msg.role === 'model' ? `
          <button onclick="window.speakChatItem(${index})" class="btn btn-icon anim-pop" style="position:absolute; bottom: -15px; right: -15px; font-size: 1rem; width: 36px; height: 36px; background: white; border: 2px solid var(--accent); color: var(--accent);">
            🔊
          </button>
        ` : ''}
      </div>
    </div>
  `;
}

export function renderChat(): string {
    setTimeout(() => {
        // Bind global methods for inline HTML handlers
        (window as any).speakChatItem = (idx: number) => {
            if (chatHistory[idx]) {
                speakText(chatHistory[idx].text);
            }
        };

        document.getElementById('send-btn')?.addEventListener('click', handleSend);
        document.getElementById('chat-input')?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleSend();
        });

        // Ensure initial scroll is at the very bottom
        scrollToBottom();

        // Trigger onvoiceschanged loader if needed
        if (window.speechSynthesis) {
            window.speechSynthesis.getVoices();
        }
    }, 100);

    return `
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px;">
      <button class="btn btn-icon" onclick="location.hash='home'" style="font-size:1rem;">←</button>
      <h2 style="flex:1;">Chat with Sprout! 🌱</h2>
    </div>

    <div style="display:flex; flex-direction:column; height: 70vh; background: var(--bg-light); border-radius: 24px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.05); border: 2px solid white;">
      
      <!-- Chat History Area -->
      <div id="chat-history-box" style="flex:1; overflow-y: auto; padding: 24px; padding-bottom: 40px; background: linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.8) 100%);">
         ${chatHistory.length === 0 ? `
           <div style="text-align: center; padding: 40px; color: var(--text-muted);">
             <div style="font-size: 3rem; margin-bottom: 16px;">🌱</div>
             <h3 style="color: var(--primary); margin-bottom: 8px;">Hi there, little friend!</h3>
             <p style="font-size: 1.1rem;">I'm Sprout! Ask me anything about animals, stories, or new words! ✨</p>
           </div>
         ` : ''}
         ${chatHistory.map((msg, i) => renderMessage(msg, i)).join('')}
      </div>

      <!-- Input Area -->
      <div style="padding: 20px; background: white; border-top: 2px solid rgba(0,0,0,0.05); display: flex; gap: 12px; align-items: center;">
        <input 
          type="text" 
          id="chat-input" 
          placeholder="Ask Sprout something..." 
          style="flex:1; padding: 16px 20px; border-radius: 30px; border: 2px solid rgba(0,0,0,0.1); font-size: 1.1rem; outline: none; transition: all 0.2s;"
          onfocus="this.style.borderColor='var(--primary)'"
          onblur="this.style.borderColor='rgba(0,0,0,0.1)'"
          autocomplete="off"
        />
        <button id="send-btn" class="btn btn-primary" style="border-radius: 50%; width: 56px; height: 56px; display:flex; align-items:center; justify-content:center; font-size: 1.5rem; transition: transform 0.2s;">
          ${isGenerating ? '⏳' : '📤'}
        </button>
      </div>

    </div>
  `;
}

function refreshChatUI() {
    const container = document.getElementById('page-container');
    if (container) {
        container.innerHTML = renderChat();
    }
}
