import { getData } from '../utils/storage';
import { createIcon } from '../utils/icons';

interface ChildProfile {
    id: string;
    name: string;
    avatar: string;
    age: number;
    lang: string;
    lessonsCompleted: number;
    wordsLearned: number;
    storiesRead: number;
    streak: number;
    weeklyProgress: number[];
    fluencyWPM: number;
    lastActive: string;
    badges: string[];
}

const children: ChildProfile[] = [
    { 
        id: 'child1',
        name: 'Priya', 
        avatar: '🦚', 
        age: 5, 
        lang: 'Hindi',
        lessonsCompleted: 23,
        wordsLearned: 145,
        storiesRead: 8,
        streak: 5,
        weeklyProgress: [65, 80, 75, 90, 85, 70, 88],
        fluencyWPM: 42,
        lastActive: '2024-02-28',
        badges: ['first_word', 'five_streak', 'ten_lessons', 'story_lover', 'peacock', 'butterfly']
    },
    { 
        id: 'child2',
        name: 'Arjun', 
        avatar: '🐯', 
        age: 8, 
        lang: 'Tamil',
        lessonsCompleted: 31,
        wordsLearned: 203,
        storiesRead: 12,
        streak: 3,
        weeklyProgress: [75, 85, 80, 88, 92, 78, 90],
        fluencyWPM: 55,
        lastActive: '2024-02-28',
        badges: ['first_word', 'ten_lessons', 'speed_reader', 'tiger', 'elephant']
    },
];

const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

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

function renderChildBadges(childIndex: number): string {
    const child = children[childIndex];
    const earnedBadges = allBadges.filter(b => child.badges.includes(b.id));
    
    if (earnedBadges.length === 0) {
        return '<div style="text-align:center;color:#999;font-size:0.9rem;padding:20px;">No badges earned yet. Keep learning!</div>';
    }
    
    return earnedBadges.map(b => `
        <div style="display:flex;flex-direction:column;align-items:center;padding:8px;background:#f8f9fa;border-radius:8px;text-align:center;">
            <span style="font-size:1.8rem;margin-bottom:4px;">${b.emoji}</span>
            <span style="font-size:0.65rem;color:#666;font-weight:600;">${b.name}</span>
        </div>
    `).join('');
}

export function renderParent(): string {
    let activeChildIndex = 0;
    
    setTimeout(() => {
        // Child tabs functionality
        document.querySelectorAll('.child-tab').forEach((tab, index) => {
            tab.addEventListener('click', () => {
                document.querySelectorAll('.child-tab').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                activeChildIndex = index;
                updateDashboardDisplay(activeChildIndex);
            });
        });

        // Add profile functionality
        document.getElementById('add-profile')?.addEventListener('click', () => {
            const newChild: ChildProfile = {
                id: `child${children.length + 1}`,
                name: 'New Child',
                avatar: '🌟',
                age: 6,
                lang: 'English',
                lessonsCompleted: 0,
                wordsLearned: 0,
                storiesRead: 0,
                streak: 0,
                weeklyProgress: [0, 0, 0, 0, 0, 0, 0],
                fluencyWPM: 0,
                lastActive: new Date().toISOString().split('T')[0],
                badges: []
            };
            children.push(newChild);
            // Re-render the dashboard
            location.reload();
        });

        // Voice report with child-specific data
        document.getElementById('voice-report')?.addEventListener('click', () => {
            const activeChild = children[activeChildIndex];
            const btn = document.getElementById('voice-report');
            if (btn) {
                btn.innerHTML = `${createIcon('volume2', 20)} Progress Report: ${activeChild.name} has completed ${activeChild.lessonsCompleted} lessons, learned ${activeChild.wordsLearned} words, and read ${activeChild.storiesRead} stories. Current fluency: ${activeChild.fluencyWPM} WPM with ${activeChild.streak} day streak!`;
                btn.style.background = 'linear-gradient(135deg, #27ae60, #2ecc71)';
            }
        });

        // Parent complaint functionality
        let parentComplaints = [
            {
                child: 'Priya',
                type: 'Teacher Issue',
                details: 'Concern about homework assignments',
                method: 'SMS',
                status: 'Resolved',
                date: '2 days ago'
            },
            {
                child: 'Arjun',
                type: 'Facility',
                details: 'Playground equipment needs repair',
                method: 'Call',
                status: 'Pending',
                date: '1 week ago'
            }
        ];

        // Phone number validation for parent complaint
        const schoolPhoneInput = document.getElementById('school-mobile-complaint') as HTMLInputElement;
        schoolPhoneInput?.addEventListener('input', (e) => {
            const value = (e.target as HTMLInputElement).value.replace(/\D/g, '');
            if (value.length <= 10) {
                (e.target as HTMLInputElement).value = value;
            }
        });

        document.getElementById('send-sms-parent-complaint')?.addEventListener('click', () => {
            const childSelect = document.getElementById('child-select-complaint') as HTMLSelectElement;
            const teacherInput = document.getElementById('teacher-name') as HTMLInputElement;
            const schoolMobileInput = document.getElementById('school-mobile-complaint') as HTMLInputElement;
            const typeSelect = document.getElementById('parent-complaint-type') as HTMLSelectElement;
            const detailsInput = document.getElementById('parent-complaint-details') as HTMLTextAreaElement;
            const statusEl = document.getElementById('parent-complaint-status');
            
            const childId = childSelect?.value;
            const teacher = teacherInput?.value;
            const schoolMobile = schoolMobileInput?.value;
            const type = typeSelect?.value;
            const details = detailsInput?.value;
            
            if (!childId || !teacher || !schoolMobile || schoolMobile.length !== 10 || !details) {
                if (statusEl) {
                    statusEl.style.display = 'block';
                    statusEl.style.background = '#ffebee';
                    statusEl.style.color = '#c62828';
                    statusEl.innerHTML = '❌ Please fill all fields and enter a valid 10-digit mobile number';
                }
                return;
            }
            
            const child = children.find(c => c.id === childId);
            const childName = child ? child.name : 'Child';
            
            // Add complaint to list
            const newComplaint = {
                child: childName,
                type: type.charAt(0).toUpperCase() + type.slice(1),
                details: details,
                method: 'SMS',
                status: 'Pending',
                date: 'Just Now'
            };
            parentComplaints.unshift(newComplaint);
            
            // Update complaints list
            updateParentComplaintsList();
            
            if (statusEl) {
                statusEl.style.display = 'block';
                statusEl.style.background = '#e8f5e8';
                statusEl.style.color = '#2e7d32';
                statusEl.innerHTML = `✅ SMS complaint sent to school regarding ${childName}. Teacher: ${teacher}. Reference: #${Date.now()}`;
            }
            
            // Clear form
            if (childSelect) childSelect.value = '';
            if (teacherInput) teacherInput.value = '';
            if (schoolMobileInput) schoolMobileInput.value = '';
            if (detailsInput) detailsInput.value = '';
            
            console.log('[OFFLINE] SMS complaint would be sent to school:', schoolMobile, 'for child:', childName);
        });

        document.getElementById('call-school-complaint')?.addEventListener('click', () => {
            const childSelect = document.getElementById('child-select-complaint') as HTMLSelectElement;
            const teacherInput = document.getElementById('teacher-name') as HTMLInputElement;
            const schoolMobileInput = document.getElementById('school-mobile-complaint') as HTMLInputElement;
            const typeSelect = document.getElementById('parent-complaint-type') as HTMLSelectElement;
            const detailsInput = document.getElementById('parent-complaint-details') as HTMLTextAreaElement;
            const statusEl = document.getElementById('parent-complaint-status');
            
            const childId = childSelect?.value;
            const teacher = teacherInput?.value;
            const schoolMobile = schoolMobileInput?.value;
            const type = typeSelect?.value;
            const details = detailsInput?.value;
            
            if (!childId || !teacher || !schoolMobile || schoolMobile.length !== 10 || !details) {
                if (statusEl) {
                    statusEl.style.display = 'block';
                    statusEl.style.background = '#ffebee';
                    statusEl.style.color = '#c62828';
                    statusEl.innerHTML = '❌ Please fill all fields and enter a valid 10-digit mobile number';
                }
                return;
            }
            
            const child = children.find(c => c.id === childId);
            const childName = child ? child.name : 'Child';
            
            // Add complaint to list
            const newComplaint = {
                child: childName,
                type: type.charAt(0).toUpperCase() + type.slice(1),
                details: details,
                method: 'Call',
                status: 'Pending',
                date: 'Just Now'
            };
            parentComplaints.unshift(newComplaint);
            
            // Update complaints list
            updateParentComplaintsList();
            
            if (statusEl) {
                statusEl.style.display = 'block';
                statusEl.style.background = '#e3f2fd';
                statusEl.style.color = '#1976d2';
                statusEl.innerHTML = `📞 Call initiated to school regarding ${childName}. Teacher: ${teacher}. Issue: ${type}`;
            }
            
            // Clear form
            if (childSelect) childSelect.value = '';
            if (teacherInput) teacherInput.value = '';
            if (schoolMobileInput) schoolMobileInput.value = '';
            if (detailsInput) detailsInput.value = '';
            
            console.log('[OFFLINE] Call would be made to school:', schoolMobile, 'for child:', childName);
        });

        function updateParentComplaintsList() {
            const complaintsList = document.getElementById('parent-complaints-list');
            if (!complaintsList) return;
            
            complaintsList.innerHTML = parentComplaints.map(complaint => {
                const child = children.find(c => c.name === complaint.child);
                const avatar = child ? child.avatar : '👤';
                const statusColor = complaint.status === 'Resolved' ? '#e8f5e8' : '#fff3e0';
                const statusTextColor = complaint.status === 'Resolved' ? '#2e7d32' : '#f57c00';
                const methodColor = complaint.method === 'SMS' ? '#e3f2fd' : '#fff3e0';
                const methodTextColor = complaint.method === 'SMS' ? '#1976d2' : '#f57c00';
                
                return `
                  <div style="padding:12px;background:white;border-radius:6px;margin-bottom:8px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
                      <span style="font-weight:600;">${avatar} ${complaint.child} - ${complaint.type}</span>
                      <span class="badge badge-blue" style="font-size:0.7rem;">${complaint.date}</span>
                    </div>
                    <p style="font-size:0.8rem;color:#666;margin:0;">${complaint.details}</p>
                    <div style="display:flex;gap:8px;margin-top:8px;">
                      <span class="badge" style="background:${methodColor};color:${methodTextColor};font-size:0.7rem;">
                        ${complaint.method === 'SMS' ? '📱 SMS Sent' : '📞 Call Made'}
                      </span>
                      <span class="badge" style="background:${statusColor};color:${statusTextColor};font-size:0.7rem;">
                        ${complaint.status === 'Resolved' ? '✅ Resolved' : '🔄 Pending'}
                      </span>
                    </div>
                  </div>
                `;
            }).join('');
        }

        // Initialize dashboard display
        updateDashboardDisplay(0);
    }, 200);

    function updateDashboardDisplay(childIndex: number) {
        const child = children[childIndex];
        const progress = child.weeklyProgress;
        const maxVal = Math.max(...progress, 1);

        // Update stats
        const statsElements = {
            lessons: document.getElementById('stat-lessons'),
            words: document.getElementById('stat-words'),
            stories: document.getElementById('stat-stories'),
            streak: document.getElementById('stat-streak')
        };

        if (statsElements.lessons) statsElements.lessons.textContent = child.lessonsCompleted.toString();
        if (statsElements.words) statsElements.words.textContent = child.wordsLearned.toString();
        if (statsElements.stories) statsElements.stories.textContent = child.storiesRead.toString();
        if (statsElements.streak) statsElements.streak.textContent = `${child.streak}🔥`;

        // Update fluency
        const fluencyElement = document.getElementById('fluency-wpm');
        const fluencyProgress = document.getElementById('fluency-progress');
        if (fluencyElement) fluencyElement.textContent = `${child.fluencyWPM} WPM`;
        if (fluencyProgress) {
            const percentage = Math.min((child.fluencyWPM / 60) * 100, 100);
            fluencyProgress.style.width = `${percentage}%`;
        }

        // Update bars
        document.querySelectorAll('.bar').forEach((bar, i) => {
            setTimeout(() => {
                (bar as HTMLElement).style.height = `${(progress[i] / maxVal) * 140}px`;
            }, i * 100 + 300);
        });

        // Update badge collection
        const badgeCollection = document.getElementById('badge-collection');
        if (badgeCollection) {
            badgeCollection.innerHTML = renderChildBadges(childIndex);
        }
    }

    return `
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:16px;justify-content:space-between;">
      <div style="display:flex;align-items:center;gap:8px;">
        <span style="display:inline-flex;align-items:center;justify-content:center;">${createIcon('award', 36)}</span>
        <div>
          <h2 style="margin:0;">Your Achievements</h2>
          <p style="color:var(--text-secondary);font-size:0.8rem;">Track learning progress</p>
        </div>
      </div>
      <button id="add-profile" class="btn btn-icon" style="font-size:1.2rem;" title="Add Profile">
        ${createIcon('plus', 20)}
      </button>
    </div>

    <div class="child-tabs">
      ${children.map((c, i) => `
        <div class="child-tab ${i === 0 ? 'active' : ''}" data-child="${i}">
          <span>${c.avatar}</span>
          <span>${c.name}</span>
          <span class="badge badge-green" style="font-size:0.6rem;">${c.lang}</span>
          <span class="badge badge-blue" style="font-size:0.6rem;">Age ${c.age}</span>
        </div>
      `).join('')}
    </div>

    <div class="grid-2 mt-16">
      <div class="stat-card">
        <div class="stat-value" id="stat-lessons">0</div>
        <div class="stat-label">Lessons Done</div>
      </div>
      <div class="stat-card">
        <div class="stat-value" id="stat-words">0</div>
        <div class="stat-label">Words Learned</div>
      </div>
      <div class="stat-card">
        <div class="stat-value" id="stat-stories">0</div>
        <div class="stat-label">Stories Read</div>
      </div>
      <div class="stat-card">
        <div class="stat-value" id="stat-streak">0🔥</div>
        <div class="stat-label">Day Streak</div>
      </div>
    </div>

    <div class="section-header"><h3>📊 Weekly Activity</h3></div>
    <div class="chart-container">
      <div class="bar-chart">
        ${weekDays.map((d, i) => `
          <div class="bar-wrapper">
            <div class="bar-value" id="bar-value-${i}">0%</div>
            <div class="bar" style="height:4px;" data-day="${i}"></div>
            <div class="bar-label">${d}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="section-header"><h3>📈 Fluency Trend</h3></div>
    <div class="card" style="padding:16px;">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
        <span style="font-size:2rem;">📈</span>
        <div>
          <div style="font-family:var(--font-heading);font-size:1.5rem;font-weight:800;color:var(--primary);" id="fluency-wpm">0 WPM</div>
          <div style="font-size:0.75rem;color:var(--text-secondary);">Reading fluency current</div>
        </div>
      </div>
      <div class="progress-bar">
        <div class="progress-fill" id="fluency-progress" style="width:0%;"></div>
      </div>
      <div style="display:flex;justify-content:space-between;margin-top:6px;">
        <span style="font-size:0.65rem;color:var(--text-secondary);">Target: 60 WPM</span>
        <span style="font-size:0.65rem;color:var(--primary);font-weight:700;">Progress tracked</span>
      </div>
    </div>

    <div class="section-header"><h3>🏆 Badge Collection</h3></div>
    <div class="card" style="padding:16px;">
      <div id="badge-collection" style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;">
        ${renderChildBadges(0)}
      </div>
    </div>

    <button id="voice-report" class="voice-report-btn mt-16">
      ${createIcon('volume2', 20)} Hear Progress Report
    </button>

    <div style="display:flex;gap:8px;margin-top:12px;">
      <button class="btn btn-outline" style="flex:1;font-size:0.8rem;">${createIcon('share2', 16)} Share Progress</button>
      <button class="btn btn-outline" style="flex:1;font-size:0.8rem;">${createIcon('download', 16)} Download PDF</button>
    </div>
  `;
}
