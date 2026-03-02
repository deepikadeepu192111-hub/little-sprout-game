import { navigate } from '../utils/router';
import { getData, setData } from '../utils/storage';
import { playClick, playBadge } from '../utils/audio';

const avatars = [
    { emoji: '🦚', name: 'Peacock', color: '#3498db' },
    { emoji: '🐯', name: 'Tiger', color: '#f39c12' },
    { emoji: '🐘', name: 'Elephant', color: '#95a5a6' },
    { emoji: '🦜', name: 'Parrot', color: '#2ecc71' },
    { emoji: '🐬', name: 'Dolphin', color: '#00cec9' },
    { emoji: '🦋', name: 'Butterfly', color: '#9b59b6' },
];

export function renderProfile(): string {
    setTimeout(() => {
        let selectedAvatar = '';
        document.querySelectorAll('.avatar-option').forEach(opt => {
            opt.addEventListener('click', () => {
                playClick();
                document.querySelectorAll('.avatar-option').forEach(o => o.classList.remove('selected'));
                opt.classList.add('selected');
                selectedAvatar = opt.getAttribute('data-avatar') || '';
            });
        });

        // Phone number validation
        const phoneInput = document.getElementById('parent-phone') as HTMLInputElement;
        phoneInput?.addEventListener('input', (e) => {
            const value = (e.target as HTMLInputElement).value.replace(/\D/g, '');
            if (value.length <= 10) {
                (e.target as HTMLInputElement).value = value;
            }
        });

        const saveBtn = document.getElementById('save-profile');
        if (saveBtn) {
            saveBtn.addEventListener('click', () => {
                const nameInput = document.getElementById('kid-name') as HTMLInputElement;
                const ageSelect = document.getElementById('kid-age') as HTMLSelectElement;
                const name = nameInput?.value || 'Little Sprout';
                const age = parseInt(ageSelect?.value || '6');
                const phoneNumber = phoneInput?.value || '';
                
                const data = getData();
                setData({
                    ...data,
                    profile: {
                        name,
                        avatar: selectedAvatar || '🦚',
                        age,
                        language: data.profile?.language || 'hi',
                    },
                    parentPhone: phoneNumber
                });
                playBadge();
                navigate('home');
            });
        }
    }, 200);

    return `
    <div style="text-align:center;padding-top:16px;">
      <span style="font-size:3rem;">👶</span>
      <h1 style="margin:8px 0 4px;">Create Profile</h1>
      <p style="color:var(--text-secondary);font-size:0.9rem;">Choose your avatar & name</p>
    </div>

    <div class="section-header"><h3>🎭 Pick Your Avatar</h3></div>
    <div class="avatar-grid">
      ${avatars.map(a => `
        <div class="avatar-option" data-avatar="${a.emoji}">
          <span class="avatar-emoji">${a.emoji}</span>
          <span class="avatar-name">${a.name}</span>
        </div>
      `).join('')}
    </div>

    <div class="profile-form">
      <div class="form-group">
        <label>👤 Your Name</label>
        <input type="text" id="kid-name" placeholder="Enter your name..." maxlength="20" />
      </div>
      <div class="form-group">
        <label>🎂 Your Age</label>
        <select id="kid-age">
          ${[4, 5, 6, 7, 8, 9, 10].map(a => `<option value="${a}" ${a === 6 ? 'selected' : ''}>${a} years</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label>📞 Parent's Phone Number</label>
        <input type="tel" id="parent-phone" placeholder="Enter 10-digit number" maxlength="10" />
        <small style="color:var(--text-secondary);">For important updates and progress reports</small>
      </div>
    </div>

    <div class="card" style="background:#f8f9fa;border:1px solid #e9ecef;margin:16px 0;">
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
        <span style="font-size:1.2rem;">🛡️</span>
        <strong style="color:var(--primary);">Privacy Protection</strong>
      </div>
      <p style="font-size:0.8rem;color:var(--text-secondary);margin-bottom:12px;">
        Your child's data is protected under GDPR guidelines
      </p>
      <button class="btn btn-outline" style="font-size:0.8rem;width:100%;" onclick="location.hash='gdpr'">
        🔐 Configure Privacy Settings
      </button>
    </div>

    <button id="save-profile" class="btn btn-primary w-full" style="margin-top:8px;">
      🚀 Let's Go!
    </button>

    <div style="text-align:center;margin-top:16px;">
      <button class="btn btn-outline" onclick="location.hash='language'">← Change Language</button>
    </div>
  `;
}
