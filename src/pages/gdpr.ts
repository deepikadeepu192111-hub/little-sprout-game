import { navigate } from '../utils/router';
import { getData, setData } from '../utils/storage';
import { playClick } from '../utils/audio';

interface GDPRConsent {
    phoneConsent: boolean;
    smsConsent: boolean;
    emailConsent: boolean;
    dataProcessing: boolean;
    marketing: boolean;
    phoneNumber?: string;
}

export function renderGDPR(): string {
    setTimeout(() => {
        // Phone number input validation
        const phoneInput = document.getElementById('phone-number') as HTMLInputElement;
        const consentCheckboxes = {
            phone: document.getElementById('consent-phone') as HTMLInputElement,
            sms: document.getElementById('consent-sms') as HTMLInputElement,
            email: document.getElementById('consent-email') as HTMLInputElement,
            data: document.getElementById('consent-data') as HTMLInputElement,
            marketing: document.getElementById('consent-marketing') as HTMLInputElement
        };

        // Phone number formatting
        phoneInput?.addEventListener('input', (e) => {
            const value = (e.target as HTMLInputElement).value.replace(/\D/g, '');
            if (value.length <= 10) {
                (e.target as HTMLInputElement).value = value;
            }
        });

        // Consent checkbox interactions
        Object.values(consentCheckboxes).forEach(checkbox => {
            checkbox?.addEventListener('change', () => {
                playClick();
                validateForm();
            });
        });

        function validateForm() {
            const saveBtn = document.getElementById('save-gdpr') as HTMLButtonElement;
            const isDataConsentGiven = consentCheckboxes.data?.checked;
            const isPhoneValid = phoneInput?.value.length >= 10;
            
            if (saveBtn) {
                saveBtn.disabled = !isDataConsentGiven;
                saveBtn.style.opacity = isDataConsentGiven ? '1' : '0.5';
            }

            // Enable/disable phone-related consents based on phone number
            const hasPhone = isPhoneValid;
            if (consentCheckboxes.phone) consentCheckboxes.phone.disabled = !hasPhone;
            if (consentCheckboxes.sms) consentCheckboxes.sms.disabled = !hasPhone;
        }

        // Save GDPR preferences
        document.getElementById('save-gdpr')?.addEventListener('click', () => {
            const consent: GDPRConsent = {
                phoneConsent: consentCheckboxes.phone?.checked || false,
                smsConsent: consentCheckboxes.sms?.checked || false,
                emailConsent: consentCheckboxes.email?.checked || false,
                dataProcessing: consentCheckboxes.data?.checked || false,
                marketing: consentCheckboxes.marketing?.checked || false,
                phoneNumber: phoneInput?.value || undefined
            };

            const data = getData();
            setData({
                ...data,
                gdpr: consent
            });

            navigate('home');
        });

        // Initialize validation
        validateForm();
    }, 200);

    return `
    <div style="text-align:center;padding-top:16px;">
      <span style="font-size:3rem;">🛡️</span>
      <h1 style="margin:8px 0 4px;">Privacy & Safety</h1>
      <p style="color:var(--text-secondary);font-size:0.9rem;">Protect your child's data</p>
    </div>

    <div class="card" style="margin:16px 0;padding:20px;">
      <h3 style="color:var(--primary);margin-bottom:12px;">📱 Contact Information</h3>
      <div class="form-group">
        <label>📞 Parent's Phone Number</label>
        <input type="tel" id="phone-number" placeholder="Enter 10-digit number" maxlength="10" />
        <small style="color:var(--text-secondary);">Used for important updates and emergency contact</small>
      </div>
    </div>

    <div class="card" style="margin:16px 0;padding:20px;">
      <h3 style="color:var(--primary);margin-bottom:16px;">🔐 Privacy Consent</h3>
      
      <div class="consent-item">
        <label class="checkbox-label">
          <input type="checkbox" id="consent-data" required />
          <span class="checkmark"></span>
          <div>
            <strong>Data Processing (Required)</strong>
            <p style="font-size:0.8rem;color:var(--text-secondary);margin:4px 0;">
              I consent to processing my child's learning data for educational purposes
            </p>
          </div>
        </label>
      </div>

      <div class="consent-item">
        <label class="checkbox-label">
          <input type="checkbox" id="consent-phone" />
          <span class="checkmark"></span>
          <div>
            <strong>Phone Calls</strong>
            <p style="font-size:0.8rem;color:var(--text-secondary);margin:4px 0;">
              I consent to receiving important updates via phone calls
            </p>
          </div>
        </label>
      </div>

      <div class="consent-item">
        <label class="checkbox-label">
          <input type="checkbox" id="consent-sms" />
          <span class="checkmark"></span>
          <div>
            <strong>Text Messages (SMS)</strong>
            <p style="font-size:0.8rem;color:var(--text-secondary);margin:4px 0;">
              I consent to receiving learning progress updates via SMS
            </p>
          </div>
        </label>
      </div>

      <div class="consent-item">
        <label class="checkbox-label">
          <input type="checkbox" id="consent-email" />
          <span class="checkmark"></span>
          <div>
            <strong>Email Communications</strong>
            <p style="font-size:0.8rem;color:var(--text-secondary);margin:4px 0;">
              I consent to receiving progress reports via email
            </p>
          </div>
        </label>
      </div>

      <div class="consent-item">
        <label class="checkbox-label">
          <input type="checkbox" id="consent-marketing" />
          <span class="checkmark"></span>
          <div>
            <strong>Marketing (Optional)</strong>
            <p style="font-size:0.8rem;color:var(--text-secondary);margin:4px 0;">
              I consent to receiving information about new features and offers
            </p>
          </div>
        </label>
      </div>
    </div>

    <div class="card" style="background:#f8f9fa;border:1px solid #e9ecef;">
      <h4 style="color:var(--text-secondary);margin-bottom:8px;">📋 Your Rights</h4>
      <ul style="font-size:0.8rem;color:var(--text-secondary);padding-left:20px;">
        <li>Access to your child's data anytime</li>
        <li>Request data deletion</li>
        <li>Modify consent preferences</li>
        <li>Data portability</li>
      </ul>
    </div>

    <button id="save-gdpr" class="btn btn-primary w-full" style="margin-top:16px;">
      ✅ Save Privacy Settings
    </button>

    <div style="text-align:center;margin-top:12px;">
      <button class="btn btn-outline" onclick="location.hash='profile'">← Back to Profile</button>
    </div>

    <style>
      .consent-item {
        margin-bottom: 16px;
        padding: 12px;
        border: 1px solid #e9ecef;
        border-radius: 8px;
        background: white;
      }
      
      .checkbox-label {
        display: flex;
        align-items: flex-start;
        gap: 12px;
        cursor: pointer;
        margin: 0;
      }
      
      .checkbox-label input[type="checkbox"] {
        display: none;
      }
      
      .checkmark {
        width: 20px;
        height: 20px;
        border: 2px solid var(--primary);
        border-radius: 4px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        margin-top: 2px;
      }
      
      .checkbox-label input[type="checkbox"]:checked + .checkmark {
        background: var(--primary);
      }
      
      .checkbox-label input[type="checkbox"]:checked + .checkmark::after {
        content: '✓';
        color: white;
        font-size: 12px;
        font-weight: bold;
      }
      
      .checkbox-label input[type="checkbox"]:disabled + .checkmark {
        opacity: 0.5;
        cursor: not-allowed;
      }
    </style>
  `;
}
