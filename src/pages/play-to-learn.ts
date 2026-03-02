import { playClick, playCorrect, playWrong } from '../utils/audio';

export function renderPlayToLearn(): string {
    setTimeout(() => {
        setupEventListeners();
    }, 200);

    return `
    <div style="text-align:center;padding-top:16px;">
      <span style="font-size:3rem;">🎮</span>
      <h1 style="margin:8px 0 4px;">Play to Learn</h1>
      <p style="color:var(--text-secondary);font-size:0.9rem;">Fun games that build real skills!</p>
    </div>

    <div class="card" style="margin:16px 0;padding:20px;background:linear-gradient(135deg,#f8f9fa,#e9ecef);">
      <h3 style="color:var(--primary);margin-bottom:12px;">🧠 Healthy Gaming</h3>
      <p style="font-size:0.9rem;line-height:1.6;color:#555;">
        Our games are designed with <strong>Digital Nutrition</strong> in mind - no addictive loops, 
        no flashing animations, just meaningful play that builds cognitive skills and problem-solving abilities.
      </p>
    </div>

    <div class="home-features" style="margin:20px 0;">
      <div class="feature-card" data-route="color-game" style="background: linear-gradient(135deg, #ff6b6b, #ee5a24); border:none;">
        <span class="feature-icon" style="display:inline-block; animation: float 3s ease-in-out infinite;">🎨</span>
        <div class="feature-title">Color Exchange</div>
        <div class="feature-desc">Solve tube puzzles with 50 levels!</div>
      </div>
      
      <div class="feature-card" data-route="educational-game" style="background: linear-gradient(135deg, #4ecdc4, #44a08d); border:none;">
        <span class="feature-icon" style="display:inline-block; animation: float 3s ease-in-out infinite 0.5s;">🧩</span>
        <div class="feature-title">Digital Nutrition</div>
        <div class="feature-desc">Pattern puzzles for deep thinking!</div>
      </div>
      
      <div class="feature-card" data-route="voice-game" style="background: linear-gradient(135deg, #74b9ff, #0984e3); border:none;">
        <span class="feature-icon" style="display:inline-block; animation: float 3s ease-in-out infinite 1s;">🎤</span>
        <div class="feature-title">Voice Challenge</div>
        <div class="feature-desc">Speak and learn with voice!</div>
      </div>
    </div>

    <div class="card" style="background:#f8f9fa;border:1px solid #e9ecef;margin-top:20px;">
      <h4 style="color:var(--text-secondary);margin-bottom:12px;">🎯 Game Benefits</h4>
      <div class="grid-3">
        <div style="text-align:center;">
          <span style="font-size:2rem;display:block;margin-bottom:4px;">🧠</span>
          <div style="font-size:0.8rem;color:var(--text-secondary);font-weight:600;">Problem Solving</div>
        </div>
        <div style="text-align:center;">
          <span style="font-size:2rem;display:block;margin-bottom:4px;">🎯</span>
          <div style="font-size:0.8rem;color:var(--text-secondary);font-weight:600;">Focus & Attention</div>
        </div>
        <div style="text-align:center;">
          <span style="font-size:2rem;display:block;margin-bottom:4px;">📈</span>
          <div style="font-size:0.8rem;color:var(--text-secondary);font-weight:600;">Skill Building</div>
        </div>
      </div>
    </div>

    <div style="display:flex;gap:8px;margin-top:20px;">
      <button class="btn btn-outline" style="flex:1;" onclick="location.hash='home'">
        🏠 Home
      </button>
      <button class="btn btn-outline" style="flex:1;" onclick="location.hash='lesson'">
        🔤 Lessons
      </button>
    </div>

    <style>
      @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
      }
    </style>
  `;
}

function setupEventListeners() {
    document.querySelectorAll('.feature-card').forEach(card => {
        card.addEventListener('click', () => {
            const route = card.getAttribute('data-route');
            if (route) {
                playClick();
                location.hash = route;
            }
        });
    });
}
