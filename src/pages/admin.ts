const students = [
  { name: 'Priya', avatar: '🦚', score: 88 },
  { name: 'Arjun', avatar: '🐯', score: 75 },
  { name: 'Meera', avatar: '🦋', score: 92 },
  { name: 'Ravi', avatar: '🐘', score: 45 },
  { name: 'Anita', avatar: '🦜', score: 68 },
  { name: 'Suresh', avatar: '🐬', score: 82 },
  { name: 'Kavya', avatar: '🦚', score: 55 },
  { name: 'Arun', avatar: '🐯', score: 71 },
  { name: 'Divya', avatar: '🦋', score: 90 },
  { name: 'Kiran', avatar: '🐘', score: 63 },
  { name: 'Lakshmi', avatar: '🦜', score: 77 },
  { name: 'Mohan', avatar: '🐬', score: 40 },
  { name: 'Nisha', avatar: '🦚', score: 85 },
  { name: 'Prem', avatar: '🐯', score: 58 },
  { name: 'Rekha', avatar: '🦋', score: 94 },
  { name: 'Sanjay', avatar: '🐘', score: 72 },
  { name: 'Tara', avatar: '🦜', score: 66 },
  { name: 'Uma', avatar: '🐬', score: 81 },
  { name: 'Vijay', avatar: '🦚', score: 49 },
  { name: 'Yamini', avatar: '🐯', score: 87 },
];

function getScoreClass(s: number): string {
  if (s >= 75) return 'high';
  if (s >= 50) return 'mid';
  return 'low';
}

export function renderAdmin(): string {
  const avgScore = Math.round(students.reduce((a, s) => a + s.score, 0) / students.length);
  const highPerformers = students.filter(s => s.score >= 75).length;
  const atRisk = students.filter(s => s.score < 50).length;

  setTimeout(() => {
    // Phone number validation for complaint
    const phoneInput = document.getElementById('parent-mobile-complaint') as HTMLInputElement;
    phoneInput?.addEventListener('input', (e) => {
      const value = (e.target as HTMLInputElement).value.replace(/\D/g, '');
      if (value.length <= 10) {
        (e.target as HTMLInputElement).value = value;
      }
    });

    // Teacher complaint functionality
    let complaints = [
      {
        student: 'Priya',
        type: 'Attendance',
        details: 'Student absent for 3 consecutive days',
        method: 'SMS',
        status: 'Resolved',
        date: 'Today'
      },
      {
        student: 'Arjun',
        type: 'Behavior',
        details: 'Disruptive behavior in classroom',
        method: 'Call',
        status: 'Pending',
        date: 'Yesterday'
      }
    ];

    document.getElementById('send-sms-complaint')?.addEventListener('click', () => {
      const studentSelect = document.getElementById('student-select') as HTMLSelectElement;
      const mobileInput = document.getElementById('parent-mobile-complaint') as HTMLInputElement;
      const typeSelect = document.getElementById('complaint-type') as HTMLSelectElement;
      const detailsInput = document.getElementById('complaint-details') as HTMLTextAreaElement;
      const statusEl = document.getElementById('complaint-status');
      
      const student = studentSelect?.value;
      const mobile = mobileInput?.value;
      const type = typeSelect?.value;
      const details = detailsInput?.value;
      
      if (!student || !mobile || mobile.length !== 10 || !details) {
        if (statusEl) {
          statusEl.style.display = 'block';
          statusEl.style.background = '#ffebee';
          statusEl.style.color = '#c62828';
          statusEl.innerHTML = '❌ Please fill all fields and enter a valid 10-digit mobile number';
        }
        return;
      }
      
      // Add complaint to list
      const newComplaint = {
        student: student,
        type: type.charAt(0).toUpperCase() + type.slice(1),
        details: details,
        method: 'SMS',
        status: 'Pending',
        date: 'Just Now'
      };
      complaints.unshift(newComplaint);
      
      // Update complaints list
      updateComplaintsList();
      
      if (statusEl) {
        statusEl.style.display = 'block';
        statusEl.style.background = '#e8f5e8';
        statusEl.style.color = '#2e7d32';
        statusEl.innerHTML = `✅ SMS complaint sent to parent of ${student} at +91-${mobile}. Reference: #${Date.now()}`;
      }
      
      // Clear form
      if (studentSelect) studentSelect.value = '';
      if (mobileInput) mobileInput.value = '';
      if (detailsInput) detailsInput.value = '';
      
      console.log('[OFFLINE] SMS complaint would be sent to:', mobile, 'for student:', student);
    });

    document.getElementById('call-parent-complaint')?.addEventListener('click', () => {
      const studentSelect = document.getElementById('student-select') as HTMLSelectElement;
      const mobileInput = document.getElementById('parent-mobile-complaint') as HTMLInputElement;
      const typeSelect = document.getElementById('complaint-type') as HTMLSelectElement;
      const detailsInput = document.getElementById('complaint-details') as HTMLTextAreaElement;
      const statusEl = document.getElementById('complaint-status');
      
      const student = studentSelect?.value;
      const mobile = mobileInput?.value;
      const type = typeSelect?.value;
      const details = detailsInput?.value;
      
      if (!student || !mobile || mobile.length !== 10 || !details) {
        if (statusEl) {
          statusEl.style.display = 'block';
          statusEl.style.background = '#ffebee';
          statusEl.style.color = '#c62828';
          statusEl.innerHTML = '❌ Please fill all fields and enter a valid 10-digit mobile number';
        }
        return;
      }
      
      // Add complaint to list
      const newComplaint = {
        student: student,
        type: type.charAt(0).toUpperCase() + type.slice(1),
        details: details,
        method: 'Call',
        status: 'Pending',
        date: 'Just Now'
      };
      complaints.unshift(newComplaint);
      
      // Update complaints list
      updateComplaintsList();
      
      if (statusEl) {
        statusEl.style.display = 'block';
        statusEl.style.background = '#e3f2fd';
        statusEl.style.color = '#1976d2';
        statusEl.innerHTML = `📞 Call initiated to parent of ${student} at +91-${mobile}. Please discuss: ${type}`;
      }
      
      // Clear form
      if (studentSelect) studentSelect.value = '';
      if (mobileInput) mobileInput.value = '';
      if (detailsInput) detailsInput.value = '';
      
      console.log('[OFFLINE] Call would be made to:', mobile, 'for student:', student);
    });

    function updateComplaintsList() {
      const complaintsList = document.getElementById('complaints-list');
      if (!complaintsList) return;
      
      complaintsList.innerHTML = complaints.map(complaint => {
        const studentObj = students.find(s => s.name === complaint.student);
        const avatar = studentObj ? studentObj.avatar : '👤';
        const statusColor = complaint.status === 'Resolved' ? '#e8f5e8' : '#fff3e0';
        const statusTextColor = complaint.status === 'Resolved' ? '#2e7d32' : '#f57c00';
        const methodColor = complaint.method === 'SMS' ? '#e3f2fd' : '#fff3e0';
        const methodTextColor = complaint.method === 'SMS' ? '#1976d2' : '#f57c00';
        
        return `
          <div style="padding:12px;background:white;border-radius:6px;margin-bottom:8px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
              <span style="font-weight:600;">${avatar} ${complaint.student} - ${complaint.type}</span>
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
  }, 200);

  return `
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:16px;">
      <span style="font-size:2rem;">👩‍🏫</span>
      <div>
        <h2 style="margin:0;">Admin Dashboard</h2>
        <p style="color:var(--text-secondary);font-size:0.8rem;">Meena Ma'am — Class 2A</p>
      </div>
    </div>

    <div class="admin-toolbar">
      <button class="btn btn-primary" style="font-size:0.75rem;padding:8px 14px;">📱 QR Enroll</button>
      <button class="btn btn-outline" style="font-size:0.75rem;padding:8px 14px;">📊 Export CSV</button>
      <button class="btn btn-outline" style="font-size:0.75rem;padding:8px 14px;">📄 PDF Report</button>
    </div>

    <div class="metric-cards">
      <div class="stat-card">
        <div class="stat-value">${students.length}</div>
        <div class="stat-label">Students</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${avgScore}%</div>
        <div class="stat-label">Avg Score</div>
      </div>
      <div class="stat-card">
        <div class="stat-value" style="color:var(--primary);">${highPerformers}</div>
        <div class="stat-label">On Track</div>
      </div>
      <div class="stat-card">
        <div class="stat-value" style="color:var(--accent-red);">${atRisk}</div>
        <div class="stat-label">At Risk</div>
      </div>
    </div>

    <div class="section-header">
      <h3>👥 Student Overview</h3>
      <span class="badge badge-green">${students.length} enrolled</span>
    </div>
    <div class="student-grid">
      ${students.map(s => `
        <div class="student-dot" title="${s.name}: ${s.score}%">
          <span class="dot-avatar">${s.avatar}</span>
          <span class="dot-name">${s.name}</span>
          <span class="dot-score ${getScoreClass(s.score)}">${s.score}%</span>
        </div>
      `).join('')}
    </div>

    <div class="section-header"><h3>📊 Class Performance</h3></div>
    <div class="card" style="padding:16px;">
      <div style="margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <span style="font-size:0.8rem;font-weight:600;">Reading Fluency</span>
          <span style="font-size:0.8rem;font-weight:700;color:var(--primary);">72%</span>
        </div>
        <div class="progress-bar"><div class="progress-fill" style="width:72%;"></div></div>
      </div>
      <div style="margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <span style="font-size:0.8rem;font-weight:600;">Comprehension</span>
          <span style="font-size:0.8rem;font-weight:700;color:var(--secondary);">65%</span>
        </div>
        <div class="progress-bar"><div class="progress-fill" style="width:65%;background:linear-gradient(90deg,var(--secondary),#e67e22);"></div></div>
      </div>
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <span style="font-size:0.8rem;font-weight:600;">Letter Recognition</span>
          <span style="font-size:0.8rem;font-weight:700;color:var(--accent-purple);">85%</span>
        </div>
        <div class="progress-bar"><div class="progress-fill" style="width:85%;background:linear-gradient(90deg,var(--accent-purple),#6c5ce7);"></div></div>
      </div>
    </div>

    <div class="section-header"><h3>🔗 Integrations</h3></div>
    <div class="integration-status">
      <span class="status-dot active"></span>
      <span class="status-name">DIKSHA</span>
      <span class="badge badge-green status-badge">Connected</span>
    </div>
    <div class="integration-status">
      <span class="status-dot active"></span>
      <span class="status-name">Firebase Sync</span>
      <span class="badge badge-green status-badge">Active</span>
    </div>
    <div class="integration-status">
      <span class="status-dot active"></span>
      <span class="status-name">NIPUN Bharat</span>
      <span class="badge badge-green status-badge">Connected</span>
    </div>

    <div class="card-gradient mt-16 text-center" style="margin-bottom:20px;">
      <div style="font-size:2rem;margin-bottom:8px;">📋</div>
      <h3>DPDP Compliant</h3>
      <p style="font-size:0.8rem;opacity:0.9;margin-top:4px;">All student data anonymized. No PII stored without verified parental consent.</p>
    </div>

    <div class="section-header"><h3>� File Complaint (Teacher)</h3></div>
    <div class="card" style="padding:20px;">
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:16px;">
        <span style="font-size:1.5rem;">👨‍🏫</span>
        <h4 style="margin:0;color:var(--primary);">Teacher Complaint System</h4>
      </div>
      <p style="font-size:0.85rem;color:#666;margin-bottom:16px;">
        File complaints about students via offline mobile contact or SMS
      </p>
      
      <div class="form-group">
        <label>👤 Select Student</label>
        <select id="student-select" style="width:100%;padding:10px;border:1px solid #ddd;border-radius:6px;">
          <option value="">Choose a student...</option>
          ${students.map(s => `<option value="${s.name}">${s.avatar} ${s.name}</option>`).join('')}
        </select>
      </div>

      <div class="form-group">
        <label>� Parent Mobile Number</label>
        <input type="tel" id="parent-mobile-complaint" placeholder="Enter parent's 10-digit mobile number" maxlength="10" style="width:100%;padding:10px;border:1px solid #ddd;border-radius:6px;" />
      </div>

      <div class="form-group">
        <label>� Complaint Type</label>
        <select id="complaint-type" style="width:100%;padding:10px;border:1px solid #ddd;border-radius:6px;">
          <option value="behavior">Behavior Issue</option>
          <option value="attendance">Attendance Problem</option>
          <option value="academic">Academic Performance</option>
          <option value="health">Health Concern</option>
          <option value="other">Other Issue</option>
        </select>
      </div>

      <div class="form-group">
        <label>� Complaint Details</label>
        <textarea id="complaint-details" placeholder="Describe the issue in detail..." style="width:100%;padding:10px;border:1px solid #ddd;border-radius:6px;min-height:100px;resize:vertical;"></textarea>
      </div>

      <div style="display:flex;gap:8px;margin-bottom:16px;">
        <button class="btn btn-primary" id="send-sms-complaint" style="flex:1;">
          📱 Send via SMS
        </button>
        <button class="btn btn-success" id="call-parent-complaint" style="flex:1;">
          📞 Call Parent
        </button>
      </div>

      <div id="complaint-status" style="margin-top:12px;padding:8px;border-radius:6px;display:none;">
        <!-- Status message will appear here -->
      </div>
    </div>

    <div class="card" style="background:#f8f9fa;border:1px solid #e9ecef;margin-top:16px;">
      <h4 style="color:var(--text-secondary);margin-bottom:12px;">📊 Recent Complaints</h4>
      <div id="complaints-list">
        <div style="padding:12px;background:white;border-radius:6px;margin-bottom:8px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
            <span style="font-weight:600;">🦚 Priya - Attendance</span>
            <span class="badge badge-blue" style="font-size:0.7rem;">Today</span>
          </div>
          <p style="font-size:0.8rem;color:#666;margin:0;">Student absent for 3 consecutive days</p>
          <div style="display:flex;gap:8px;margin-top:8px;">
            <span class="badge" style="background:#e3f2fd;color:#1976d2;font-size:0.7rem;">📱 SMS Sent</span>
            <span class="badge" style="background:#e8f5e8;color:#2e7d32;font-size:0.7rem;">✅ Resolved</span>
          </div>
        </div>
        <div style="padding:12px;background:white;border-radius:6px;margin-bottom:8px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
            <span style="font-weight:600;">🐯 Arjun - Behavior</span>
            <span class="badge badge-blue" style="font-size:0.7rem;">Yesterday</span>
          </div>
          <p style="font-size:0.8rem;color:#666;margin:0;">Disruptive behavior in classroom</p>
          <div style="display:flex;gap:8px;margin-top:8px;">
            <span class="badge" style="background:#fff3e0;color:#f57c00;font-size:0.7rem;">📞 Call Made</span>
            <span class="badge badge-orange" style="font-size:0.7rem;">🔄 Pending</span>
          </div>
        </div>
      </div>
    </div>
  `;
}
