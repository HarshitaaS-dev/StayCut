/* ==========================================================================
   StayCut — Integrations & Settings
   ========================================================================== */

window.StayCutViews = window.StayCutViews || {};

(function () {
  const UI = () => window.StayCutUI;
  const store = () => window.StayCutStore;

  /* ========================================================================
     Integrations
     ======================================================================== */
  window.StayCutViews.integrations = function () {
    const ui = UI();
    const root = document.getElementById('app-content');

    function statusBadge(st) {
      if (st.includes('Connected')) return `<span class="badge badge-success">${ui.escapeHtml(st)}</span>`;
      if (st.includes('Configuration')) return `<span class="badge badge-warning">${ui.escapeHtml(st)}</span>`;
      return `<span class="badge badge-neutral">${ui.escapeHtml(st)}</span>`;
    }

    function openConfigModal(item) {
      ui.openModal({
        title: `Configure ${item.name}`,
        body: `
          <div class="demo-banner" style="margin-bottom:4px;">
            <div class="demo-banner-left"><i data-lucide="info"></i><span>Frontend simulation only — no live API credentials are transmitted or stored.</span></div>
          </div>
          <div class="field">
            <label class="field-label">Simulated Connection State</label>
            <select id="int-state" class="select">
              <option value="Connected (Simulated)" ${item.status === 'Connected (Simulated)' ? 'selected' : ''}>Connected (Simulated)</option>
              <option value="Configuration required" ${item.status === 'Configuration required' ? 'selected' : ''}>Configuration required</option>
              <option value="Not connected" ${item.status === 'Not connected' ? 'selected' : ''}>Not connected</option>
            </select>
          </div>
          <div class="field">
            <label class="field-label">Account / Engine Label</label>
            <input id="int-acc" class="input" value="${ui.escapeHtml(item.account)}" />
          </div>
        `,
        footer: `
          <button class="btn btn-secondary btn-sm" id="int-cancel">Cancel</button>
          <button class="btn btn-primary btn-sm" id="int-save">Update State</button>
        `,
        onMount(modal) {
          modal.querySelector('#int-cancel').onclick = ui.closeModal;
          modal.querySelector('#int-save').onclick = () => {
            const nextStatus = modal.querySelector('#int-state').value;
            const nextAcc = modal.querySelector('#int-acc').value.trim() || item.account;
            store().update((s) => {
              const target = s.integrations.find((x) => x.id === item.id);
              if (target) {
                target.status = nextStatus;
                target.account = nextAcc;
              }
            });
            ui.closeModal();
            ui.toast(`Updated ${item.name} (simulated)`, 'success');
            render();
          };
        }
      });
    }

    function render() {
      const list = store().get().integrations;
      root.innerHTML = `
        <div class="page-header">
          <div>
            <h2 class="page-title">Integrations</h2>
            <p class="page-subtitle">Manage channel, AI model, and cloud storage connections.</p>
          </div>
        </div>

        ${ui.demoBanner('All integration statuses and configuration dialogs are simulated frontend interactions. No real OAuth or API connection is active.')}

        <div class="grid grid-3">
          ${list.map((item) => `
            <div class="card card-hover flex-col justify-between">
              <div>
                <div class="flex items-center justify-between gap-2 mb-3">
                  <span class="fw-600" style="font-size:15px;">${ui.escapeHtml(item.name)}</span>
                  ${statusBadge(item.status)}
                </div>
                <p class="text-sm text-secondary mb-3">${ui.escapeHtml(item.description)}</p>
                <div class="text-xs text-muted mb-2"><strong>Account:</strong> ${ui.escapeHtml(item.account)}</div>
                <div class="flex wrap gap-2 mb-3">
                  ${item.scopes.map((sc) => `<span class="badge badge-neutral mono">${ui.escapeHtml(sc)}</span>`).join('')}
                </div>
              </div>
              <button class="btn btn-secondary btn-sm int-cfg-btn" data-id="${item.id}"><i data-lucide="sliders-horizontal"></i> Configure</button>
            </div>
          `).join('')}
        </div>
      `;
      ui.renderIcons();

      root.querySelectorAll('.int-cfg-btn').forEach((b) => {
        b.addEventListener('click', () => {
          const item = store().get().integrations.find((x) => x.id === b.dataset.id);
          if (item) openConfigModal(item);
        });
      });
    }
    render();
  };

  /* ========================================================================
     Settings
     ======================================================================== */
  window.StayCutViews.settings = function () {
    const ui = UI();
    const root = document.getElementById('app-content');

    function render() {
      const st = store().get();
      const s = st.settings;
      root.innerHTML = `
        <div class="page-header">
          <div>
            <h2 class="page-title">Settings</h2>
            <p class="page-subtitle">Profile, workspace preferences, appearance, notifications, and local data controls.</p>
          </div>
          <div class="page-actions">
            <button class="btn btn-secondary btn-sm" id="set-export-btn"><i data-lucide="download"></i> Export Workspace JSON</button>
            <button class="btn btn-primary btn-sm" id="set-save-btn"><i data-lucide="check"></i> Save Settings</button>
          </div>
        </div>

        <div class="grid grid-2">
          <div class="card flex-col gap-3">
            <div class="card-title">Profile &amp; Workspace</div>
            <div class="field"><label class="field-label">Creator Name</label><input id="set-name" class="input" value="${ui.escapeHtml(s.fullName)}" /></div>
            <div class="field"><label class="field-label">Channel Handle</label><input id="set-handle" class="input" value="${ui.escapeHtml(s.handle)}" /></div>
            <div class="field"><label class="field-label">Email (Demo)</label><input id="set-email" class="input" value="${ui.escapeHtml(s.email)}" /></div>
            <div class="grid grid-2">
              <div class="field">
                <label class="field-label">Default Generation Language</label>
                <select id="set-lang" class="select">
                  <option ${st.language === 'English' ? 'selected' : ''}>English</option>
                  <option ${st.language === 'Hindi' ? 'selected' : ''}>Hindi</option>
                  <option ${st.language === 'Marathi' ? 'selected' : ''}>Marathi</option>
                </select>
              </div>
              <div class="field">
                <label class="field-label">Timezone</label>
                <input id="set-tz" class="input" value="${ui.escapeHtml(s.timezone)}" />
              </div>
            </div>
          </div>

          <div class="card flex-col gap-3">
            <div class="card-title">Appearance &amp; Notifications</div>
            <div class="field">
              <label class="field-label">Theme</label>
              <div class="tabs">
                <button class="tab-btn ${st.theme === 'dark' ? 'active' : ''}" id="set-theme-dark">Dark (Default)</button>
                <button class="tab-btn ${st.theme === 'light' ? 'active' : ''}" id="set-theme-light">Light</button>
              </div>
            </div>
            <label class="flex items-center justify-between text-sm" style="padding:8px 0;">
              <span>Notify when a video becomes an outlier</span>
              <input type="checkbox" id="set-n1" ${s.notifyOutliers ? 'checked' : ''} />
            </label>
            <label class="flex items-center justify-between text-sm" style="padding:8px 0;">
              <span>Notify on upcoming production deadlines</span>
              <input type="checkbox" id="set-n2" ${s.notifyDeadlines ? 'checked' : ''} />
            </label>
            <label class="flex items-center justify-between text-sm" style="padding:8px 0;">
              <span>Weekly channel intelligence digest (simulated)</span>
              <input type="checkbox" id="set-n3" ${s.notifyWeeklyDigest ? 'checked' : ''} />
            </label>

            <div class="divider"></div>
            <div class="card-title">Data &amp; Privacy</div>
            <p class="text-xs text-secondary">All drafts, Kanban cards, calendar items, and preferences are stored locally in your browser's localStorage.</p>
            <div class="flex gap-2 mt-1">
              <button class="btn btn-danger btn-sm" id="set-reset-btn"><i data-lucide="rotate-ccw"></i> Reset Demo Workspace</button>
            </div>
          </div>
        </div>
      `;
      ui.renderIcons();

      document.getElementById('set-theme-dark')?.addEventListener('click', () => {
        document.documentElement.classList.remove('light');
        document.documentElement.classList.add('dark');
        store().set({ theme: 'dark' });
        render();
      });

      document.getElementById('set-theme-light')?.addEventListener('click', () => {
        document.documentElement.classList.remove('dark');
        document.documentElement.classList.add('light');
        store().set({ theme: 'light' });
        render();
      });

      document.getElementById('set-save-btn')?.addEventListener('click', () => {
        const lang = document.getElementById('set-lang').value;
        store().update((draft) => {
          draft.language = lang;
          draft.settings.fullName = document.getElementById('set-name').value.trim() || 'Aarav Sharma';
          draft.settings.handle = document.getElementById('set-handle').value.trim() || '@aaravcreates';
          draft.settings.email = document.getElementById('set-email').value.trim();
          draft.settings.timezone = document.getElementById('set-tz').value.trim();
          draft.settings.notifyOutliers = document.getElementById('set-n1').checked;
          draft.settings.notifyDeadlines = document.getElementById('set-n2').checked;
          draft.settings.notifyWeeklyDigest = document.getElementById('set-n3').checked;
        });
        const topLang = document.getElementById('global-lang-select');
        if (topLang) topLang.value = lang;
        ui.toast('Settings saved', 'success');
      });

      document.getElementById('set-export-btn')?.addEventListener('click', () => {
        const blob = new Blob([JSON.stringify(store().get(), null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'staycut-workspace-export.json';
        a.click();
        ui.toast('Exported workspace JSON', 'success');
      });

      document.getElementById('set-reset-btn')?.addEventListener('click', () => {
        ui.confirmDialog({
          title: 'Reset Demo Workspace',
          message: 'This will restore all demo videos, Kanban cards, calendar events, and library items to their initial state.',
          confirmText: 'Reset Demo',
          danger: true,
          onConfirm() {
            store().resetDemo();
            ui.toast('Demo workspace restored', 'info');
            window.StayCutNav.navigate('overview');
          }
        });
      });
    }
    render();
  };
})();
