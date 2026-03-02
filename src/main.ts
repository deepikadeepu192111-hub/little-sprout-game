import './style.css';
import { registerRoute, initRouter } from './utils/router';
import { renderHome } from './pages/home';
import { renderLanguage } from './pages/language';
import { renderProfile } from './pages/profile';
import { renderLesson } from './pages/lesson';
import { renderStory } from './pages/story';
import { renderBadges } from './pages/badges';
import { renderParent } from './pages/parent';
import { renderSettings } from './pages/settings';
import { renderChat } from './pages/chat';
import { renderGDPR } from './pages/gdpr';
import { renderVoiceGame } from './pages/voice-game';
import { renderEducationalGame } from './pages/educational-game';
import { renderPlayToLearn } from './pages/play-to-learn';
import { renderColorGame } from './pages/color-game';
import { createIcon } from './utils/icons';

// Register all routes
registerRoute('home', renderHome);
registerRoute('language', renderLanguage);
registerRoute('profile', renderProfile);
registerRoute('lesson', renderLesson);
registerRoute('story', renderStory);
registerRoute('badges', renderBadges);
registerRoute('parent', renderParent);
registerRoute('settings', renderSettings);
registerRoute('chat', renderChat);
registerRoute('gdpr', renderGDPR);
registerRoute('voice-game', renderVoiceGame);
registerRoute('educational-game', renderEducationalGame);
registerRoute('play-to-learn', renderPlayToLearn);
registerRoute('color-game', renderColorGame);

// Add settings to nav dynamically
const nav = document.getElementById('bottom-nav');
if (nav) {
  const settingsBtn = document.createElement('button');
  settingsBtn.className = 'nav-btn';
  settingsBtn.setAttribute('data-route', 'settings');
  settingsBtn.setAttribute('aria-label', 'Settings');
  settingsBtn.innerHTML = `<span class="nav-icon">${createIcon('settings', 20)}</span><span class="nav-label">Settings</span>`;
  nav.appendChild(settingsBtn);
}

// Update existing navigation buttons with SVG icons
setTimeout(() => {
  const homeBtn = document.querySelector('[data-route="home"] .nav-icon');
  const learnBtn = document.querySelector('[data-route="lesson"] .nav-icon');
  const storyBtn = document.querySelector('[data-route="story"] .nav-icon');
  const parentBtn = document.querySelector('[data-route="parent"] .nav-icon');
  
  if (homeBtn) homeBtn.innerHTML = createIcon('home', 20);
  if (learnBtn) learnBtn.innerHTML = createIcon('sparkles', 20);
  if (storyBtn) storyBtn.innerHTML = createIcon('book', 20);
  if (parentBtn) parentBtn.innerHTML = createIcon('award', 20);
}, 100);

// Initialize router
initRouter('home');
