/* ==========================================================================
   StayCut — Demo Login & Creator Onboarding
   ========================================================================== */

window.StayCutAuth = (function () {
  function renderLogin(onEnterApp, onBackLanding) {
    const root = document.getElementById('auth-shell');
    const UI = window.StayCutUI;
    const store = window.StayCutStore;

    root.innerHTML = `
      <div class="auth-card">
        <div class="flex items-center justify-between mb-4">
          <div class="brand-lockup">
            <div class="brand-mark"><svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M4 6.5C4 5.12 5.12 4 6.5 4H12.5C13.88 4 15 5.12 15 6.5V10.5L20 7.5V16.5L15 13.5V17.5C15 18.88 13.88 20 12.5 20H6.5C5.12 20 4 18.88 4 17.5V6.5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8.5 9.5L12 12L8.5 14.5V9.5Z" fill="currentColor"/></svg></div>
            <span class="brand-name">StayCut</span>
          </div>
          <button class="btn btn-ghost btn-xs" id="auth-back">← Back</button>
        </div>

        <h2 class="page-title" style="font-size:21px;">Start creating in your language</h2>
        <p class="page-subtitle mb-4">Enter immediately with our preloaded Marathi creator demo or sign in with your creator email.</p>

        <div style="padding:14px;border-radius:var(--radius-md);background:var(--bg-surface-2);border:1px solid rgba(124,92,255,0.3);margin-bottom:16px;">
          <div class="flex items-center justify-between mb-1">
            <span class="fw-600 text-sm">Aarav Creates (Demo Creator)</span>
            <span class="badge badge-accent">मराठी · Preloaded</span>
          </div>
          <p class="text-xs text-secondary mb-3">Technology &amp; AI · Marathi primary, Hindi &amp; English targets · Includes "How AI will change education in India" workflow.</p>
          <button class="btn btn-primary" style="width:100%;" id="auth-demo-btn"><i data-lucide="sparkles"></i> Continue with Demo Account</button>
        </div>

        <div class="divider"></div>

        <div class="flex-col gap-3 mt-3">
          <div class="field">
            <label class="field-label">Email Address (Demo Sign-In)</label>
            <input id="auth-email" type="email" class="input" placeholder="creator@example.com" value="aarav@staycut.demo" />
          </div>
          <div class="field">
            <label class="field-label">Creator / Channel Name</label>
            <input id="auth-name" class="input" placeholder="Aarav Creates" value="Aarav Creates" />
          </div>
          <button class="btn btn-secondary" id="auth-email-btn">Continue to Setup →</button>
        </div>
      </div>
    `;
    UI.renderIcons();

    document.getElementById('auth-back').onclick = onBackLanding;

    document.getElementById('auth-demo-btn').onclick = () => {
      store.set({ isDemoLoggedIn: true });
      renderOnboarding(onEnterApp);
    };

    document.getElementById('auth-email-btn').onclick = () => {
      const email = document.getElementById('auth-email').value.trim() || 'creator@staycut.demo';
      const name = document.getElementById('auth-name').value.trim() || 'Aarav Creates';
      store.update((s) => {
        s.isDemoLoggedIn = true;
        s.creatorProfile.email = email;
        s.creatorProfile.name = name;
      });
      renderOnboarding(onEnterApp);
    };
  }

  function renderOnboarding(onEnterApp) {
    const root = document.getElementById('auth-shell');
    const UI = window.StayCutUI;
    const store = window.StayCutStore;
    const p = store.get().creatorProfile;

    root.innerHTML = `
      <div class="auth-card" style="max-width:600px;">
        <div class="flex items-center justify-between mb-3">
          <span class="badge badge-accent">Creator Onboarding</span>
          <button class="btn btn-ghost btn-xs" id="ob-skip">Skip &amp; Enter Demo →</button>
        </div>
        <h2 class="page-title" style="font-size:21px;">Configure your Creator Profile</h2>
        <p class="page-subtitle mb-4">Preloaded with a Marathi tech creator setup. Customize anything or launch right away.</p>

        <div class="grid grid-2 mb-3">
          <div class="field">
            <label class="field-label">Channel / Creator Name</label>
            <input id="ob-name" class="input" value="${UI.escapeHtml(p.name)}" />
          </div>
          <div class="field">
            <label class="field-label">Primary Niche</label>
            <input id="ob-niche" class="input" value="${UI.escapeHtml(p.niche)}" />
          </div>
        </div>

        <div class="grid grid-2 mb-3">
          <div class="field">
            <label class="field-label">Primary Language</label>
            <select id="ob-prim-lang" class="select">
              <option value="Marathi" ${p.primaryLanguage === 'Marathi' ? 'selected' : ''}>Marathi (मराठी)</option>
              <option value="Hindi" ${p.primaryLanguage === 'Hindi' ? 'selected' : ''}>Hindi (हिन्दी)</option>
              <option value="English" ${p.primaryLanguage === 'English' ? 'selected' : ''}>English</option>
            </select>
          </div>
          <div class="field">
            <label class="field-label">Preferred Content Format</label>
            <input id="ob-format" class="input" value="${UI.escapeHtml(p.format)}" />
          </div>
        </div>

        <div class="field mb-3">
          <label class="field-label">Target Languages for Adaptation</label>
          <div class="flex wrap gap-2">
            ${['Marathi', 'Hindi', 'English'].map((l) => `
              <label class="lang-chip" style="padding:7px 12px;cursor:pointer;">
                <input type="checkbox" class="ob-tlang" value="${l}" ${p.targetLanguages.includes(l) ? 'checked' : ''} />
                <span class="text-sm">${l}</span>
              </label>
            `).join('')}
          </div>
        </div>

        <div class="grid grid-2 mb-4">
          <div class="field">
            <label class="field-label">Preferred Content Tone</label>
            <input id="ob-tone" class="input" value="${UI.escapeHtml(p.tone)}" />
          </div>
          <div class="field">
            <label class="field-label">Target Audience</label>
            <input id="ob-aud" class="input" value="${UI.escapeHtml(p.audience)}" />
          </div>
        </div>

        <button class="btn btn-primary btn-lg" style="width:100%;" id="ob-finish">Enter StayCut Studio →</button>
      </div>
    `;
    UI.renderIcons();

    document.getElementById('ob-skip').onclick = () => onEnterApp();

    document.getElementById('ob-finish').onclick = () => {
      const targets = [...root.querySelectorAll('.ob-tlang:checked')].map((el) => el.value);
      const primLang = document.getElementById('ob-prim-lang').value;
      store.update((s) => {
        s.creatorProfile.name = document.getElementById('ob-name').value.trim() || 'Aarav Creates';
        s.creatorProfile.niche = document.getElementById('ob-niche').value.trim() || 'Technology & AI';
        s.creatorProfile.primaryLanguage = primLang;
        s.creatorProfile.format = document.getElementById('ob-format').value.trim() || 'Explainer & Storytelling';
        s.creatorProfile.targetLanguages = targets.length ? targets : [primLang];
        s.creatorProfile.tone = document.getElementById('ob-tone').value.trim();
        s.creatorProfile.audience = document.getElementById('ob-aud').value.trim();
        s.creatorVoice.preferredLanguage = primLang;
        s.creatorVoice.audience = s.creatorProfile.audience;
      });
      onEnterApp();
    };
  }

  return { renderLogin, renderOnboarding };
})();
