import { getData } from '../utils/storage';
import { createIcon } from '../utils/icons';

const allBadges = [
    { id: 'first_word', emoji: '🌱', name: 'First Word' },
    { id: 'five_streak', emoji: '🔥', name: '5-Day Streak' },
    { id: 'ten_lessons', emoji: '📚', name: '10 Lessons' },
    { id: 'story_lover', emoji: '📖', name: 'Story Lover' },
    { id: 'speed_reader', emoji: '⚡', name: 'Speed Reader' },
    { id: 'peacock', emoji: '🦚', name: 'Peacock' },
    { id: 'tiger', emoji: '🐯', name: 'Tiger' },
    { id: 'elephant', emoji: '🐘', name: 'Elephant' },
    { id: 'parrot', emoji: '🦜', name: 'Parrot' },
    { id: 'dolphin', emoji: '🐬', name: 'Dolphin' },
    { id: 'butterfly', emoji: '🦋', name: 'Butterfly' },
    { id: 'master', emoji: '👑', name: 'Master' },
];

const leaderboard = [
    { name: 'Priya', avatar: '🦚', score: 850 },
    { name: 'Arjun', avatar: '🐯', score: 720 },
    { name: 'Meera', avatar: '🦋', score: 680 },
    { name: 'Ravi', avatar: '🐘', score: 560 },
    { name: 'Anita', avatar: '🦜', score: 490 },
];

export function renderBadges(): string {
    const data = getData();
    const xpPct = Math.min((data.xp % 1000) / 10, 100);

    return `
    <div class="badges-header">
      <div class="xp-ring" style="--xp-pct:${xpPct}%;">
        <div class="xp-ring-inner">
          <div class="xp-level">${data.level}</div>
          <div class="xp-label">Level</div>
        </div>
      </div>
      <h2 style="display:flex;align-items:center;gap:8px;">${createIcon('award', 28)} Your Achievements</h2>
      <p style="color:var(--text-secondary);font-size:0.85rem;">${data.xp} XP • ${data.stars} ⭐</p>
    </div>

    <div class="streak-bar">
      <span class="streak-fire">🔥</span>
      <span class="streak-text">${data.streak} Day Streak!</span>
      <span class="streak-fire">🔥</span>
    </div>

    <div class="grid-3 mt-16 mb-16">
      <div class="stat-card">
        <div class="stat-value">${data.lessonsCompleted}</div>
        <div class="stat-label">Lessons</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${data.storiesRead}</div>
        <div class="stat-label">Stories</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${data.wordsLearned}</div>
        <div class="stat-label">Words</div>
      </div>
    </div>

    <div class="section-header">
      <h3>🎖️ Badge Collection</h3>
      <span class="badge badge-green">${data.badges.length}/${allBadges.length}</span>
    </div>
    <div class="badge-grid">
      ${allBadges.map(b => {
        const earned = data.badges.includes(b.id);
        return `
          <div class="badge-item ${earned ? 'earned' : 'locked'}">
            <span class="badge-emoji">${b.emoji}</span>
            <span class="badge-name">${b.name}</span>
          </div>
        `;
      }).join('')}
    </div>

    <div class="section-header">
      <h3>👨‍👩‍👧 Family Leaderboard</h3>
      <span class="badge badge-blue">This Week</span>
    </div>
    <div class="leaderboard">
      ${leaderboard.map((user, index) => `
        <div class="leaderboard-item ${user.name === 'Priya' ? 'current-user' : ''}">
          <div class="rank">${index + 1}</div>
          <div class="user-info">
            <span class="avatar">${user.avatar}</span>
            <span class="name">${user.name}</span>
          </div>
          <div class="score">${user.score}</div>
        </div>
      `).join('')}
    </div>

    <div style="display:flex;gap:8px;margin-top:20px;">
      <button class="btn btn-outline" style="flex:1;" onclick="location.hash='home'">
        🏠 Home
      </button>
      <button class="btn btn-primary" style="flex:1;" onclick="location.hash='profile'">
        👤 Profile
      </button>
    </div>
  `;
}
