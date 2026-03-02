import { navigate } from '../utils/router';

export function renderHome(): string {
  setTimeout(() => {
    document.querySelectorAll('.feature-card').forEach(card => {
      card.addEventListener('click', () => {
        const route = card.getAttribute('data-route');
        if (route) navigate(route);
      });
    });
  }, 200);

  return `
    <div class="home-hero" style="position:relative;">
      <div class="floating-scripts">
        <span class="floating-char" style="top:10%;left:10%;animation-delay:0s;">अ</span>
        <span class="floating-char" style="top:20%;right:15%;animation-delay:1s;">த</span>
        <span class="floating-char" style="top:5%;left:60%;animation-delay:2s;">క</span>
        <span class="floating-char" style="top:30%;left:5%;animation-delay:0.5s;">অ</span>
        <span class="floating-char" style="top:15%;right:5%;animation-delay:1.5s;">అ</span>
        <span class="floating-char" style="top:35%;right:25%;animation-delay:2.5s;">ಅ</span>
      </div>
      <span class="mascot" style="position:relative;z-index:1;">🌱</span>
      <h1 style="position:relative;z-index:1;">Little Sprouts</h1>
      <p class="tagline">Learn to Read, Play to Grow 🌱</p>
      <button class="btn btn-primary anim-pulse" onclick="location.hash='lesson'" style="font-size:1.2rem;padding:16px 40px;">
        ▶️ Start Learning
      </button>
    </div>

    <div class="home-stats">
      <div class="home-stat">
        <div class="num">9</div>
        <div class="lbl">Languages</div>
      </div>
      <div class="home-stat">
        <div class="num">100+</div>
        <div class="lbl">Lessons</div>
      </div>
      <div class="home-stat">
        <div class="num">100+</div>
        <div class="lbl">Stories</div>
      </div>
      <div class="home-stat">
        <div class="num">∞</div>
        <div class="lbl">Offline</div>
      </div>
    </div>

    <div class="section-header">
      <h3>✨ Features</h3>
    </div>
    <div class="home-features">
      <div class="feature-card" data-route="lesson">
        <span class="feature-icon">🔤</span>
        <div class="feature-title">Phonics</div>
        <div class="feature-desc">Letter sounds & words</div>
      </div>
      <div class="feature-card" data-route="story">
        <span class="feature-icon">📖</span>
        <div class="feature-title">Stories</div>
        <div class="feature-desc">Read & listen</div>
      </div>
      <div class="feature-card" data-route="play-to-learn" style="background: linear-gradient(135deg, #9b59b6, #8e44ad); border:none;">
        <span class="feature-icon anim-bounce" style="display:inline-block;">⭐</span>
        <div class="feature-title">Play to Learn</div>
        <div class="feature-desc">Three educational games!</div>
      </div>
      <div class="feature-card" data-route="chat" style="background: linear-gradient(135deg, #fceabb, #f8b500); border:none;">
        <span class="feature-icon anim-bounce" style="display:inline-block;">🌱</span>
        <div class="feature-title">Sprout AI</div>
        <div class="feature-desc">Your smart tutor friend!</div>
      </div>
      <div class="feature-card" data-route="badges">
        <span class="feature-icon">🏆</span>
        <div class="feature-title">Rewards</div>
        <div class="feature-desc">Badges & streaks</div>
      </div>
      <div class="feature-card" data-route="parent">
        <span class="feature-icon">�</span>
        <div class="feature-title">Reports</div>
        <div class="feature-desc">Track progress</div>
      </div>
    </div>

    <div class="section-header" style="cursor:pointer;" onclick="location.hash='language'">
      <h3 style="display:flex;justify-content:space-between;align-items:center;width:100%;">
        <span>🌍 Languages Supported</span>
        <span style="font-size:0.8rem;color:var(--primary);">Change →</span>
      </h3>
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px;cursor:pointer;" onclick="location.hash='language'">
      <span class="badge badge-purple">🇬🇧 English</span>
      <span class="badge badge-green">🇮🇳 Hindi</span>
      <span class="badge badge-blue">🇮🇳 Tamil</span>
      <span class="badge badge-purple">🇮🇳 Telugu</span>
      <span class="badge badge-orange">🇮🇳 Bengali</span>
      <span class="badge badge-green">🇮🇳 Kannada</span>
      <span class="badge badge-blue">🇮🇳 Marathi</span>
      <span class="badge badge-purple">🇮🇳 Gujarati</span>
      <span class="badge badge-orange">🇮🇳 Malayalam</span>
    </div>

    <div class="card-gradient text-center" style="margin-bottom:20px; position:relative; overflow:hidden;">
      <h3 style="margin-bottom:8px; font-size: 1.4rem;">Our Mission</h3>
      <p style="font-size:0.9rem;opacity:0.95;line-height:1.6; font-weight: 500;">
        Empowering every child with <span style="color:#ffeaa7; font-weight:800;">Offline Mother Tongue</span> access!
        Play gamified mini-games and learn anywhere, anytime, without internet.
      </p>
      
      <div style="display:flex;justify-content:center;gap:12px;margin-top:20px;flex-wrap:wrap;">
        <span class="badge" style="background:rgba(255,255,255,0.25);color:white; font-size: 0.8rem; padding: 6px 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">📱 100% Offline</span>
        <span class="badge" style="background:rgba(255,255,255,0.25);color:white; font-size: 0.8rem; padding: 6px 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">🏡 Mother Tongue</span>
      </div>


    </div>

    <div class="card" style="text-align:center;margin-bottom:20px;">
      <h3 style="margin-bottom:8px;">📈 Impact Goals</h3>
      <div class="grid-3">
        <div>
          <div style="font-family:var(--font-heading);font-size:1.3rem;font-weight:800;color:var(--primary);">1M</div>
          <div style="font-size:0.65rem;color:var(--text-secondary);font-weight:600;">DAU by Y3</div>
        </div>
        <div>
          <div style="font-family:var(--font-heading);font-size:1.3rem;font-weight:800;color:var(--secondary);">30%</div>
          <div style="font-size:0.65rem;color:var(--text-secondary);font-weight:600;">Fluency Gain</div>
        </div>
        <div>
          <div style="font-family:var(--font-heading);font-size:1.3rem;font-weight:800;color:var(--accent-purple);">22</div>
          <div style="font-size:0.65rem;color:var(--text-secondary);font-weight:600;">Languages</div>
        </div>
      </div>
    </div>
  `;
}
