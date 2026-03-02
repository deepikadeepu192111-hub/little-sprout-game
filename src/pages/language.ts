import { navigate } from '../utils/router';
import { setData } from '../utils/storage';
import { playClick } from '../utils/audio';

const languages = [
    { code: 'hi', name: 'Hindi', native: 'हिंदी', char: 'अ', color: '#e74c3c' },
    { code: 'ta', name: 'Tamil', native: 'தமிழ்', char: 'அ', color: '#3498db' },
    { code: 'te', name: 'Telugu', native: 'తెలుగు', char: 'అ', color: '#9b59b6' },
    { code: 'bn', name: 'Bengali', native: 'বাংলা', char: 'অ', color: '#27ae60' },
    { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ', char: 'ಅ', color: '#f39c12' },
    { code: 'mr', name: 'Marathi', native: 'मराठी', char: 'अ', color: '#e84393' },
    { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી', char: 'અ', color: '#00cec9' },
    { code: 'ml', name: 'Malayalam', native: 'മലയാളം', char: 'അ', color: '#6c5ce7' },
];

export function renderLanguage(): string {
    setTimeout(() => {
        document.querySelectorAll('.lang-card').forEach(card => {
            card.addEventListener('click', () => {
                playClick();
                document.querySelectorAll('.lang-card').forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                const code = card.getAttribute('data-lang');
                const lang = languages.find(l => l.code === code);
                if (lang) {
                    setData({ profile: { name: '', avatar: '', age: 0, language: lang.code } });
                    setTimeout(() => navigate('profile'), 500);
                }
            });
        });
    }, 200);

    return `
    <div style="text-align:center;padding-top:20px;">
      <span style="font-size:3rem;">🌐</span>
      <h1 style="margin:8px 0 4px;">Choose Language</h1>
      <p style="color:var(--text-secondary);font-size:0.9rem;">Select your child's mother tongue</p>
    </div>
    <div class="lang-grid">
      ${languages.map(l => `
        <div class="lang-card" data-lang="${l.code}">
          <span class="script-char" style="color:${l.color};">${l.char}</span>
          <div class="lang-name">${l.name}</div>
          <div class="lang-native">${l.native}</div>
        </div>
      `).join('')}
    </div>
    <div style="text-align:center;margin-top:24px;">
      <button class="btn btn-outline" onclick="location.hash='home'">← Back</button>
    </div>
  `;
}
