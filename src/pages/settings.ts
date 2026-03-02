import { getData, setData } from '../utils/storage';

interface Theme {
    id: string;
    name: string;
    primary: string;
    secondary: string;
    background: string;
    preview: string;
}

const themes: Theme[] = [
    { id: 'default', name: 'Sprout Green', primary: '#27ae60', secondary: '#f39c12', background: '#f0f9f4', preview: '🌱' },
    { id: 'ocean', name: 'Ocean Blue', primary: '#3498db', secondary: '#1abc9c', background: '#f0f8ff', preview: '🌊' },
    { id: 'sunset', name: 'Sunset Orange', primary: '#e67e22', secondary: '#e74c3c', background: '#fef5f5', preview: '🌅' },
    { id: 'berry', name: 'Berry Purple', primary: '#9b59b6', secondary: '#e91e63', background: '#f9f5ff', preview: '🫐' },
    { id: 'forest', name: 'Forest Dark', primary: '#2d5016', secondary: '#8b4513', background: '#f5f5f0', preview: '🌲' },
];

const avatars = [
    { emoji: '🦚', name: 'Peacock' },
    { emoji: '🐯', name: 'Tiger' },
    { emoji: '🦋', name: 'Butterfly' },
    { emoji: '🐘', name: 'Elephant' },
    { emoji: '🦜', name: 'Parrot' },
    { emoji: '🐬', name: 'Dolphin' },
    { emoji: '🐼', name: 'Panda' },
    { emoji: '🐰', name: 'Rabbit' },
    { emoji: '🦁', name: 'Lion' },
    { emoji: '🦊', name: 'Fox' },
    { emoji: '🦉', name: 'Owl' },
    { emoji: '🐵', name: 'Monkey' },
];

let enteredPin = '';
let isEditingName = false;

export function renderSettings(): string {
    const data = getData();
    const profiles = data.profiles || [{ id: '1', name: 'Priya', avatar: '🦚', age: 5, language: 'hi' }];
    const currentProfileId = data.currentProfileId || profiles[0].id;
    const currentProfile = profiles.find((p: any) => p.id === currentProfileId) || profiles[0];
    const selectedTheme = data.theme || 'default';
    const isSignedIn = data.isSignedIn || false;
    const correctPin = data.pin || '1234';

    setTimeout(() => {
        setupEventListeners(profiles, currentProfileId || '1', correctPin);
    }, 200);

    if (!isSignedIn) {
        return renderPinEntry();
    }

    return renderMainContent(currentProfile, profiles, currentProfileId || '1', selectedTheme, data);
}

function renderPinEntry(): string {
    return `
    <div style="text-align:center;padding-top:16px; position:relative;">
      <span style="font-size:3rem; animation: float 4s ease-in-out infinite;">⚙️</span>
      <h1 style="margin:8px 0 4px;">Settings</h1>
      <p style="color:var(--text-secondary);font-size:0.9rem;">Enter PIN to continue</p>
    </div>

    <div class="card" style="padding:24px; margin:16px 0; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white;">
      <div style="text-align:center; margin-bottom:20px;">
        <span style="font-size:3rem; display:block; margin-bottom:8px;">🔐</span>
        <h3 style="margin:0; color: white;">Enter PIN</h3>
        <p style="font-size:0.9rem; opacity:0.9; margin-top:8px;">Use numpad to enter 4-digit PIN</p>
      </div>
      
      <div style="display:flex;gap:12px;justify-content:center;margin:16px 0;">
        <div class="pin-digit" id="pin-1" style="width:50px;height:60px;font-size:1.5rem;text-align:center;border:2px solid rgba(255,255,255,0.3);border-radius:12px;background:rgba(255,255,255,0.1);color:white;display:flex;align-items:center;justify-content:center;"></div>
        <div class="pin-digit" id="pin-2" style="width:50px;height:60px;font-size:1.5rem;text-align:center;border:2px solid rgba(255,255,255,0.3);border-radius:12px;background:rgba(255,255,255,0.1);color:white;display:flex;align-items:center;justify-content:center;"></div>
        <div class="pin-digit" id="pin-3" style="width:50px;height:60px;font-size:1.5rem;text-align:center;border:2px solid rgba(255,255,255,0.3);border-radius:12px;background:rgba(255,255,255,0.1);color:white;display:flex;align-items:center;justify-content:center;"></div>
        <div class="pin-digit" id="pin-4" style="width:50px;height:60px;font-size:1.5rem;text-align:center;border:2px solid rgba(255,255,255,0.3);border-radius:12px;background:rgba(255,255,255,0.1);color:white;display:flex;align-items:center;justify-content:center;"></div>
      </div>
      
      <div id="pin-error" style="text-align:center; margin-top:12px; color:#ffebee; font-size:0.85rem; display:none;">
        ❌ Incorrect PIN. Try again.
      </div>

      <div id="numpad" style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:280px;margin:20px auto 0;">
        <button class="numpad-btn" data-num="1" style="aspect-ratio:1;font-size:1.5rem;border:none;background:rgba(255,255,255,0.9);border-radius:12px;cursor:pointer;transition:all 0.2s ease;box-shadow:0 2px 4px rgba(0,0,0,0.1);">1</button>
        <button class="numpad-btn" data-num="2" style="aspect-ratio:1;font-size:1.5rem;border:none;background:rgba(255,255,255,0.9);border-radius:12px;cursor:pointer;transition:all 0.2s ease;box-shadow:0 2px 4px rgba(0,0,0,0.1);">2</button>
        <button class="numpad-btn" data-num="3" style="aspect-ratio:1;font-size:1.5rem;border:none;background:rgba(255,255,255,0.9);border-radius:12px;cursor:pointer;transition:all 0.2s ease;box-shadow:0 2px 4px rgba(0,0,0,0.1);">3</button>
        <button class="numpad-btn" data-num="4" style="aspect-ratio:1;font-size:1.5rem;border:none;background:rgba(255,255,255,0.9);border-radius:12px;cursor:pointer;transition:all 0.2s ease;box-shadow:0 2px 4px rgba(0,0,0,0.1);">4</button>
        <button class="numpad-btn" data-num="5" style="aspect-ratio:1;font-size:1.5rem;border:none;background:rgba(255,255,255,0.9);border-radius:12px;cursor:pointer;transition:all 0.2s ease;box-shadow:0 2px 4px rgba(0,0,0,0.1);">5</button>
        <button class="numpad-btn" data-num="6" style="aspect-ratio:1;font-size:1.5rem;border:none;background:rgba(255,255,255,0.9);border-radius:12px;cursor:pointer;transition:all 0.2s ease;box-shadow:0 2px 4px rgba(0,0,0,0.1);">6</button>
        <button class="numpad-btn" data-num="7" style="aspect-ratio:1;font-size:1.5rem;border:none;background:rgba(255,255,255,0.9);border-radius:12px;cursor:pointer;transition:all 0.2s ease;box-shadow:0 2px 4px rgba(0,0,0,0.1);">7</button>
        <button class="numpad-btn" data-num="8" style="aspect-ratio:1;font-size:1.5rem;border:none;background:rgba(255,255,255,0.9);border-radius:12px;cursor:pointer;transition:all 0.2s ease;box-shadow:0 2px 4px rgba(0,0,0,0.1);">8</button>
        <button class="numpad-btn" data-num="9" style="aspect-ratio:1;font-size:1.5rem;border:none;background:rgba(255,255,255,0.9);border-radius:12px;cursor:pointer;transition:all 0.2s ease;box-shadow:0 2px 4px rgba(0,0,0,0.1);">9</button>
        <button id="clear-pin" style="aspect-ratio:1;font-size:1.2rem;border:none;background:#ffebee;color:#c62828;border-radius:12px;cursor:pointer;transition:all 0.2s ease;box-shadow:0 2px 4px rgba(0,0,0,0.1);">⌫</button>
        <button class="numpad-btn" data-num="0" style="aspect-ratio:1;font-size:1.5rem;border:none;background:rgba(255,255,255,0.9);border-radius:12px;cursor:pointer;transition:all 0.2s ease;box-shadow:0 2px 4px rgba(0,0,0,0.1);">0</button>
        <button id="submit-pin" style="aspect-ratio:1;font-size:1.2rem;border:none;background:#e8f5e8;color:#2e7d32;border-radius:12px;cursor:pointer;transition:all 0.2s ease;box-shadow:0 2px 4px rgba(0,0,0,0.1);">✓</button>
      </div>
      
      <div style="text-align:center; margin-top:16px; padding-top:16px; border-top:1px solid rgba(255,255,255,0.2);">
        <p style="font-size:0.8rem; opacity:0.8; margin:0;">Default PIN: 1234</p>
      </div>
    </div>

    <div style="display:flex;gap:8px;margin-top:20px;">
      <button class="btn btn-outline" style="flex:1;" onclick="location.hash='home'">
        🏠 Back to Home
      </button>
    </div>

    <style>
      @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
      }
      
      .numpad-btn:hover, #clear-pin:hover, #submit-pin:hover {
        transform: scale(1.05);
        filter: brightness(1.1);
      }
    </style>
  `;
}

function renderMainContent(currentProfile: any, profiles: any[], currentProfileId: string, selectedTheme: string, data: any): string {
    return `
    <div style="text-align:center;padding-top:16px; position:relative;">
      <span style="font-size:3rem; animation: float 4s ease-in-out infinite;">⚙️</span>
      <h1 style="margin:8px 0 4px;">Settings</h1>
      <p style="color:var(--text-secondary);font-size:0.9rem;">Customize your experience</p>
    </div>

    <div class="card" style="padding:20px; margin:16px 0; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white;">
      <div style="display:flex;align-items:center;gap:16px;">
        <div style="font-size:3rem; position:relative;">
          ${currentProfile.avatar}
        </div>
        <div style="flex:1;">
          ${isEditingName ? `
            <div style="display:flex;gap:8px;align-items:center;">
              <input type="text" id="edit-name-input" value="${currentProfile.name}" maxlength="20" 
                style="padding:8px 12px;border-radius:8px;border:none;font-size:1.2rem;font-weight:bold;width:150px;"
              />
              <button id="save-name-btn" style="padding:6px 12px;background:#27ae60;color:white;border:none;border-radius:6px;cursor:pointer;">✓</button>
              <button id="cancel-edit-btn" style="padding:6px 12px;background:#e74c3c;color:white;border:none;border-radius:6px;cursor:pointer;">✕</button>
            </div>
          ` : `
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="font-size:1.3rem;font-weight:bold;">${currentProfile.name}</span>
              <button id="edit-name-btn" style="background:rgba(255,255,255,0.2);border:none;border-radius:4px;padding:4px 8px;cursor:pointer;color:white;font-size:0.8rem;">
                ✏️ Edit
              </button>
            </div>
          `}
          <div style="font-size:0.9rem;opacity:0.9;margin-top:4px;">${profiles.length} Profile${profiles.length > 1 ? 's' : ''}</div>
        </div>
        <button id="sign-out-btn" style="background:rgba(255,255,255,0.2);border:none;border-radius:8px;padding:8px 12px;cursor:pointer;color:white;font-size:0.8rem;">
          🚪 Sign Out
        </button>
      </div>
    </div>

    ${profiles.length > 1 ? renderProfileSwitcher(profiles, currentProfileId) : renderAddProfileButton()}

    <div class="section-header"><h3>🎭 Choose Avatar</h3></div>
    <div id="avatar-grid" style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:12px;">
      ${avatars.map(avatar => `
        <div class="avatar-option ${currentProfile.avatar === avatar.emoji ? 'selected' : ''}" data-avatar="${avatar.emoji}" 
          style="aspect-ratio:1;display:flex;flex-direction:column;align-items:center;justify-content:center;background:white;border:2px solid ${currentProfile.avatar === avatar.emoji ? 'var(--primary)' : '#ddd'};border-radius:12px;cursor:pointer;transition:all 0.3s ease;padding:8px;${currentProfile.avatar === avatar.emoji ? 'background:#e8f5e8;box-shadow:0 0 0 3px rgba(39,174,96,0.2);' : ''}">
          <span style="font-size:2rem;margin-bottom:4px;">${avatar.emoji}</span>
          <span style="font-size:0.7rem;color:#666;text-align:center;">${avatar.name}</span>
        </div>
      `).join('')}
    </div>

    <div class="section-header"><h3>🎨 Theme Colors</h3></div>
    <div id="theme-list" style="margin-top:12px;">
      ${themes.map(theme => `
        <div class="theme-option ${selectedTheme === theme.id ? 'selected' : ''}" data-theme="${theme.id}" 
          style="display:flex;align-items:center;gap:12px;padding:12px;background:white;border:2px solid ${selectedTheme === theme.id ? 'var(--primary)' : '#ddd'};border-radius:12px;cursor:pointer;margin-bottom:8px;transition:all 0.3s ease;${selectedTheme === theme.id ? 'background:#e8f5e8;' : ''}">
          <div style="width:40px;height:40px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:1.5rem;background:${theme.background};">${theme.preview}</div>
          <div style="flex:1;">
            <div style="font-weight:600;font-size:0.9rem;">${theme.name}</div>
            <div style="display:flex;gap:4px;margin-top:4px;">
              <span style="width:16px;height:16px;border-radius:50%;border:1px solid rgba(0,0,0,0.1);background:${theme.primary};"></span>
              <span style="width:16px;height:16px;border-radius:50%;border:1px solid rgba(0,0,0,0.1);background:${theme.secondary};"></span>
            </div>
          </div>
        </div>
      `).join('')}
    </div>

    <div class="section-header"><h3>🔐 Security</h3></div>
    <div class="card" style="padding:16px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <div>
          <div style="font-weight:600;">PIN Protection</div>
          <div style="font-size:0.8rem;color:#666;">Require PIN to access settings</div>
        </div>
        <label style="position:relative;display:inline-block;width:50px;height:26px;cursor:pointer;">
          <input type="checkbox" id="pin-toggle" ${data.pinEnabled !== false ? 'checked' : ''} style="opacity:0;width:0;height:0;">
          <span id="pin-toggle-slider" style="position:absolute;top:0;left:0;right:0;bottom:0;background:${data.pinEnabled !== false ? '#27ae60' : '#ccc'};border-radius:26px;transition:.4s;">
            <span style="position:absolute;height:20px;width:20px;left:3px;bottom:3px;background:white;border-radius:50%;transition:.4s;transform:${data.pinEnabled !== false ? 'translateX(24px)' : 'translateX(0)'};"></span>
          </span>
        </label>
      </div>
      <button id="change-pin-btn" class="btn btn-outline" style="width:100%;">
        🔄 Change PIN
      </button>
    </div>

    <div style="display:flex;gap:8px;margin-top:20px;">
      <button class="btn btn-outline" style="flex:1;" onclick="location.hash='home'">
        🏠 Home
      </button>
    </div>

    <style>
      @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
      }
      
      .profile-card:hover {
        transform: scale(1.05);
      }
      
      .profile-card.active {
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      }
      
      .avatar-option:hover {
        transform: scale(1.05);
        border-color: var(--primary) !important;
      }
      
      .theme-option:hover {
        border-color: var(--primary) !important;
      }
    </style>
  `;
}

function renderProfileSwitcher(profiles: any[], currentProfileId: string): string {
    return `
    <div class="section-header"><h3>👥 Switch Profile</h3></div>
    <div style="display:flex;gap:12px;overflow-x:auto;padding:4px;margin-bottom:16px;">
      ${profiles.map((profile: any) => `
        <div class="profile-card ${profile.id === currentProfileId ? 'active' : ''}" data-profile-id="${profile.id}" 
          style="min-width:100px;padding:12px;background:${profile.id === currentProfileId ? 'var(--primary)' : 'white'};border-radius:12px;cursor:pointer;text-align:center;transition:all 0.3s ease;${profile.id === currentProfileId ? 'color:white;' : 'color:#333;'}${profile.id !== currentProfileId ? 'border:2px solid #ddd;' : ''}">
          <div style="font-size:2.5rem;">${profile.avatar}</div>
          <div style="font-weight:600;font-size:0.9rem;">${profile.name}</div>
          <div style="font-size:0.7rem;opacity:0.8;">Age ${profile.age}</div>
        </div>
      `).join('')}
      <div id="add-profile-btn" style="min-width:100px;padding:12px;background:#f8f9fa;border:2px dashed #ccc;border-radius:12px;cursor:pointer;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center;">
        <div style="font-size:2rem;color:#999;">➕</div>
        <div style="font-size:0.8rem;color:#666;">Add New</div>
      </div>
    </div>
    `;
}

function renderAddProfileButton(): string {
    return `
    <div style="text-align:center;margin-bottom:16px;">
      <button id="add-profile-btn" class="btn btn-outline" style="font-size:0.9rem;">
        ➕ Add Another Profile
      </button>
    </div>
    `;
}

function setupEventListeners(profiles: any[], currentProfileId: string, correctPin: string) {
    const data = getData();

    // PIN entry via numpad
    if (!data.isSignedIn) {
        document.querySelectorAll('.numpad-btn[data-num]').forEach(btn => {
            btn.addEventListener('click', () => {
                if (enteredPin.length < 4) {
                    enteredPin += (btn as HTMLElement).getAttribute('data-num');
                    updatePinDisplay();
                    
                    // Auto-submit when 4 digits entered
                    if (enteredPin.length === 4) {
                        setTimeout(() => checkPin(correctPin), 200);
                    }
                }
            });
        });

        document.getElementById('clear-pin')?.addEventListener('click', () => {
            enteredPin = enteredPin.slice(0, -1);
            updatePinDisplay();
        });

        document.getElementById('submit-pin')?.addEventListener('click', () => {
            checkPin(correctPin);
        });

        // Keyboard support
        document.addEventListener('keydown', (e) => {
            if (data.isSignedIn) return;
            
            if (e.key >= '0' && e.key <= '9' && enteredPin.length < 4) {
                enteredPin += e.key;
                updatePinDisplay();
                if (enteredPin.length === 4) {
                    setTimeout(() => checkPin(correctPin), 200);
                }
            } else if (e.key === 'Backspace') {
                enteredPin = enteredPin.slice(0, -1);
                updatePinDisplay();
            } else if (e.key === 'Enter') {
                checkPin(correctPin);
            }
        });
    }

    // Profile switching
    document.querySelectorAll('.profile-card').forEach(card => {
        card.addEventListener('click', () => {
            const profileId = (card as HTMLElement).getAttribute('data-profile-id');
            if (profileId && profileId !== currentProfileId) {
                setData({ currentProfileId: profileId });
                location.reload();
            }
        });
    });

    // Add new profile
    document.getElementById('add-profile-btn')?.addEventListener('click', () => {
        const newProfile = {
            id: Date.now().toString(),
            name: 'New Profile',
            avatar: '🦚',
            age: 5,
            language: 'hi'
        };
        const updatedProfiles = [...profiles, newProfile];
        setData({ profiles: updatedProfiles, currentProfileId: newProfile.id });
        location.reload();
    });

    // Avatar selection
    document.querySelectorAll('.avatar-option').forEach(option => {
        option.addEventListener('click', () => {
            const avatar = (option as HTMLElement).getAttribute('data-avatar');
            if (avatar) {
                const updatedProfiles = profiles.map((p: any) => 
                    p.id === currentProfileId ? { ...p, avatar } : p
                );
                setData({ profiles: updatedProfiles });
                location.reload();
            }
        });
    });

    // Name editing
    document.getElementById('edit-name-btn')?.addEventListener('click', () => {
        isEditingName = true;
        location.reload();
    });

    document.getElementById('cancel-edit-btn')?.addEventListener('click', () => {
        isEditingName = false;
        location.reload();
    });

    document.getElementById('save-name-btn')?.addEventListener('click', () => {
        const input = document.getElementById('edit-name-input') as HTMLInputElement;
        const newName = input.value.trim() || 'Profile';
        const updatedProfiles = profiles.map((p: any) => 
            p.id === currentProfileId ? { ...p, name: newName } : p
        );
        setData({ profiles: updatedProfiles });
        isEditingName = false;
        location.reload();
    });

    // Theme selection
    document.querySelectorAll('.theme-option').forEach(option => {
        option.addEventListener('click', () => {
            const theme = (option as HTMLElement).getAttribute('data-theme');
            if (theme) {
                setData({ theme });
                applyTheme(theme);
                location.reload();
            }
        });
    });

    // PIN toggle
    document.getElementById('pin-toggle')?.addEventListener('change', (e) => {
        const enabled = (e.target as HTMLInputElement).checked;
        setData({ pinEnabled: enabled });
        const slider = document.getElementById('pin-toggle-slider');
        if (slider) {
            slider.style.background = enabled ? '#27ae60' : '#ccc';
            (slider.querySelector('span') as HTMLElement).style.transform = enabled ? 'translateX(24px)' : 'translateX(0)';
        }
    });

    // Change PIN
    document.getElementById('change-pin-btn')?.addEventListener('click', () => {
        const newPin = prompt('Enter new 4-digit PIN:');
        if (newPin && /^\d{4}$/.test(newPin)) {
            setData({ pin: newPin });
            alert('PIN changed successfully!');
        } else if (newPin) {
            alert('Please enter exactly 4 digits.');
        }
    });

    // Sign out
    document.getElementById('sign-out-btn')?.addEventListener('click', () => {
        setData({ isSignedIn: false });
        enteredPin = '';
        location.reload();
    });
}

function updatePinDisplay() {
    for (let i = 0; i < 4; i++) {
        const digit = document.getElementById(`pin-${i + 1}`);
        if (digit) {
            digit.textContent = enteredPin[i] ? '●' : '';
            digit.style.borderColor = enteredPin[i] ? '#fff' : 'rgba(255,255,255,0.3)';
        }
    }
}

function checkPin(correctPin: string) {
    if (enteredPin === correctPin) {
        setData({ isSignedIn: true });
        location.reload();
    } else {
        const error = document.getElementById('pin-error');
        if (error) {
            error.style.display = 'block';
        }
        enteredPin = '';
        updatePinDisplay();
        setTimeout(() => {
            const error = document.getElementById('pin-error');
            if (error) error.style.display = 'none';
        }, 2000);
    }
}

function applyTheme(themeId: string) {
    const theme = themes.find(t => t.id === themeId);
    if (theme) {
        document.documentElement.style.setProperty('--primary', theme.primary);
        document.documentElement.style.setProperty('--secondary', theme.secondary);
    }
}
