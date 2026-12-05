/* ==========================================================================
   StayCut — Creator Tools: Script Studio, Thumbnail Studio,
   Content Repurposing & Content Calendar
   ========================================================================== */

window.StayCutViews = window.StayCutViews || {};

/* ==========================================================================
   1. Script Studio
   ========================================================================== */
window.StayCutViews['script-studio'] = function () {
  const UI = window.StayCutUI;
  const store = window.StayCutStore;
  const API = window.StayCutAPI;
  const root = document.getElementById('app-content');

  const SECTIONS = [
    { key: 'hook', label: '1. Hook' },
    { key: 'introduction', label: '2. Introduction' },
    { key: 'mainStory', label: '3. Main Story' },
    { key: 'examples', label: '4. Examples' },
    { key: 'transitions', label: '5. Transitions' },
    { key: 'conclusion', label: '6. Conclusion' },
    { key: 'cta', label: '7. CTA' }
  ];

  function calcMetrics(sections) {
    const text = Object.values(sections || {}).join(' ').trim();
    const words = text ? text.split(/\s+/).length : 0;
    const mins = Math.max(0.5, Math.round((words / 130) * 10) / 10);
    return { words, mins };
  }

  function render() {
    const proj = store.getActiveProject();
    if (!proj.package) {
      root.innerHTML = `
        <div class="page-header"><div><h2 class="page-title">Script Studio</h2><p class="page-subtitle">Structured regional script editor.</p></div></div>
        <div class="empty-state">
          <div class="fw-600 mb-2">No script generated for "${UI.escapeHtml(proj.idea.topic || 'this project')}" yet</div>
          <p class="text-sm text-secondary mb-4">Run the Creation Engine first so your script stays connected to your title and direction.</p>
          <button class="btn btn-primary btn-sm" onclick="window.StayCutNav.navigate('create')">Go to Create Content</button>
        </div>
      `;
      return;
    }

    const sections = proj.package.scriptSections || {};
    const stats = calcMetrics(sections);

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h2 class="page-title">Script Studio</h2>
          <p class="page-subtitle">Editing: <strong>${UI.escapeHtml(proj.selectedTitle || proj.idea.topic)}</strong> · ${UI.escapeHtml(proj.idea.language)}</p>
        </div>
        <div class="page-actions">
          <span class="badge badge-neutral tnum" id="ss-metrics">${stats.words} words · ~${stats.mins} min read</span>
          <button class="btn btn-secondary btn-sm" id="ss-save-ver"><i data-lucide="history"></i> Save Version</button>
          <button class="btn btn-secondary btn-sm" id="ss-copy"><i data-lucide="copy"></i> Copy All</button>
          <button class="btn btn-primary btn-sm" id="ss-export"><i data-lucide="download"></i> Export .txt</button>
        </div>
      </div>

      ${UI.engineBanner('Section improvements align automatically with your Creator Voice and selected language.')}

      <div class="flex-col gap-3">
        ${SECTIONS.map((s) => `
          <div class="card">
            <div class="card-header" style="margin-bottom:8px;">
              <span class="fw-600 text-sm">${s.label}</span>
              <div class="flex gap-2">
                <button class="btn btn-ghost btn-xs ss-improve" data-key="${s.key}" data-goal="clarity"><i data-lucide="sparkles"></i> Improve Clarity</button>
                <button class="btn btn-secondary btn-xs ss-improve" data-key="${s.key}" data-goal="hook"><i data-lucide="refresh-cw"></i> Regenerate</button>
              </div>
            </div>
            <textarea class="textarea ss-input" data-key="${s.key}" rows="3">${UI.escapeHtml(sections[s.key] || '')}</textarea>
          </div>
        `).join('')}
      </div>
    `;
    UI.renderIcons();

    root.querySelectorAll('.ss-input').forEach((ta) => {
      ta.addEventListener('input', () => {
        store.updateActiveProject((p) => { p.package.scriptSections[ta.dataset.key] = ta.value; });
        const m = calcMetrics(store.getActiveProject().package.scriptSections);
        document.getElementById('ss-metrics').textContent = `${m.words} words · ~${m.mins} min read`;
      });
    });

    root.querySelectorAll('.ss-improve').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const key = btn.dataset.key;
        const currText = store.getActiveProject().package.scriptSections[key] || '';
        try {
          const res = await API.improveSection({
            creatorVoice: store.get().creatorVoice,
            language: proj.idea.language,
            sectionName: key,
            text: currText,
            goal: btn.dataset.goal
          });
          store.updateActiveProject((p) => { p.package.scriptSections[key] = res.data.improvedText; });
          UI.toast(res.data.note || 'Updated script section', 'success');
          render();
        } catch (e) {
          UI.toast(e.message, 'warning');
        }
      });
    });

    document.getElementById('ss-save-ver')?.addEventListener('click', () => {
      store.updateActiveProject((p) => {
        p.versions = p.versions || [];
        p.versions.unshift({
          id: 'ver-' + Date.now(),
          label: `v${p.versions.length + 1} · Script Edit`,
          timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
          title: p.selectedTitle
        });
      });
      UI.toast('Saved script version snapshot', 'success');
    });

    document.getElementById('ss-copy')?.addEventListener('click', () => {
      const full = SECTIONS.map((s) => `[${s.label}]\n${sections[s.key] || ''}`).join('\n\n');
      UI.copyText(full);
    });

    document.getElementById('ss-export')?.addEventListener('click', () => {
      const full = `${proj.selectedTitle}\nLanguage: ${proj.idea.language}\n\n` + SECTIONS.map((s) => `## ${s.label}\n${sections[s.key] || ''}`).join('\n\n');
      const blob = new Blob([full], { type: 'text/plain;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'staycut-script.txt';
      a.click();
      UI.toast('Exported staycut-script.txt', 'success');
    });
  }

  render();
};

/* ==========================================================================
   2. Thumbnail Studio
   ========================================================================== */
window.StayCutViews['thumbnail-studio'] = function () {
  const UI = window.StayCutUI;
  const store = window.StayCutStore;
  const root = document.getElementById('app-content');
  const proj = store.getActiveProject();
  const tc = proj.package?.thumbnailConcept || {};

  let state = {
    headline: tc.headline || 'शिक्षण बदलणार?',
    badge: tc.badge || 'AI vs वर्ग',
    pairedTitle: proj.selectedTitle || 'AI मुळे शिक्षण पूर्णपणे बदलणार का?',
    bg: 'linear-gradient(135deg, #271052 0%, #172554 100%)',
    fontSize: 36,
    uploadedImg: ''
  };

  function render() {
    root.innerHTML = `
      <div class="page-header">
        <div>
          <h2 class="page-title">Thumbnail Studio</h2>
          <p class="page-subtitle">Pair visual concepts directly with your selected regional title.</p>
        </div>
        <div class="page-actions">
          <button class="btn btn-primary btn-sm" id="th-save-lib"><i data-lucide="bookmark"></i> Save Concept to Library</button>
        </div>
      </div>

      ${UI.engineBanner('Editable mock canvas & concept pairing. AI image generation is reserved as a future integration.')}

      <div class="grid grid-2-1 mb-4">
        <div class="card">
          <div class="card-header">
            <div class="card-title">16:9 Canvas Preview</div>
            <span class="badge badge-neutral">1280 × 720</span>
          </div>
          <div class="thumb-canvas" style="background:${state.bg};">
            ${state.uploadedImg ? `<img src="${state.uploadedImg}" class="thumb-canvas-bg-img" alt="Background" />` : ''}
            <div class="thumb-canvas-overlay">
              ${state.badge ? `<div class="thumb-canvas-badge" style="background:var(--accent-primary);color:#fff;">${UI.escapeHtml(state.badge)}</div>` : ''}
              <div class="thumb-canvas-text" style="color:#fff;font-size:${state.fontSize}px;">${UI.escapeHtml(state.headline)}</div>
            </div>
          </div>
          <div class="mt-3" style="padding:10px 12px;background:var(--bg-surface-2);border-radius:var(--radius-sm);">
            <div class="text-xs text-muted">PAIRED YOUTUBE TITLE</div>
            <div class="fw-600 text-sm mt-1">${UI.escapeHtml(state.pairedTitle)}</div>
          </div>
        </div>

        <div class="card flex-col gap-3">
          <div class="card-title">Concept Controls</div>
          <div class="field"><label class="field-label">Overlay Text (2–3 punchy words)</label><input id="th-head" class="input" value="${UI.escapeHtml(state.headline)}" /></div>
          <div class="field"><label class="field-label">Accent Badge</label><input id="th-badge" class="input" value="${UI.escapeHtml(state.badge)}" /></div>
          <div class="field"><label class="field-label">Text Size (${state.fontSize}px)</label><input id="th-size" type="range" min="24" max="52" value="${state.fontSize}" /></div>
          <div class="field">
            <label class="field-label">Background Theme</label>
            <div class="flex wrap gap-2">
              ${[
                'linear-gradient(135deg, #271052 0%, #172554 100%)',
                'linear-gradient(135deg, #111827 0%, #312e81 100%)',
                'linear-gradient(135deg, #09090b 0%, #3b0764 100%)'
              ].map((bg, i) => `<button class="btn btn-secondary btn-xs th-bg" data-bg="${bg}">Style ${i + 1}</button>`).join('')}
            </div>
          </div>
          <div class="field"><label class="field-label">Upload Reference Image</label><input id="th-file" type="file" accept="image/*" class="input" style="padding:5px;" /></div>
        </div>
      </div>

      <div class="grid grid-2">
        <div class="card">
          <span class="badge badge-accent mb-2">Concept A (Primary)</span>
          <div class="fw-600 text-sm mb-1">${UI.escapeHtml(state.headline)} + ${UI.escapeHtml(state.badge)}</div>
          <p class="text-xs text-secondary">${UI.escapeHtml(tc.visual || 'High contrast regional headline paired with expressive subject framing.')}</p>
        </div>
        <div class="card">
          <span class="badge badge-blue mb-2">Concept B (Comparison)</span>
          <div class="fw-600 text-sm mb-1">AI ट्यूटर vs क्लासरूम</div>
          <p class="text-xs text-secondary">Split visual contrast — works well when title asks an either/or question.</p>
        </div>
      </div>
    `;
    UI.renderIcons();

    document.getElementById('th-head')?.addEventListener('input', (e) => { state.headline = e.target.value; render(); });
    document.getElementById('th-badge')?.addEventListener('input', (e) => { state.badge = e.target.value; render(); });
    document.getElementById('th-size')?.addEventListener('input', (e) => { state.fontSize = Number(e.target.value); render(); });
    root.querySelectorAll('.th-bg').forEach((b) => b.addEventListener('click', () => { state.bg = b.dataset.bg; render(); }));
    document.getElementById('th-file')?.addEventListener('change', (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => { state.uploadedImg = r.result; render(); };
      r.readAsDataURL(f);
    });
    document.getElementById('th-save-lib')?.addEventListener('click', () => {
      store.addToLibrary({ type: 'Thumbnail', language: proj.idea.language, title: `${state.headline} — Thumbnail`, content: `Paired Title: ${state.pairedTitle}\nBadge: ${state.badge}` });
      UI.toast('Saved thumbnail concept to Content Library', 'success');
    });
  }
  render();
};

/* ==========================================================================
   3. Content Repurposing
   ========================================================================== */
window.StayCutViews.repurposing = function () {
  const UI = window.StayCutUI;
  const store = window.StayCutStore;
  const proj = store.getActiveProject();
  const pkg = proj.package || {};
  const root = document.getElementById('app-content');

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h2 class="page-title">Content Repurposing</h2>
        <p class="page-subtitle">Derived from your active script: <strong>${UI.escapeHtml(proj.selectedTitle || proj.idea.topic)}</strong> (${UI.escapeHtml(proj.idea.language)})</p>
      </div>
      <div class="page-actions">
        <button class="btn btn-secondary btn-sm" onclick="window.StayCutNav.navigate('create')">Back to Workflow</button>
      </div>
    </div>

    ${UI.engineBanner('Repurposed formats preserve your Creator Voice and regional language directly from your approved script.')}

    <div class="grid grid-2 mb-4">
      <div class="card">
        <div class="card-header">
          <div class="card-title">YouTube Shorts &amp; Reels Scripts</div>
          <button class="btn btn-ghost btn-xs" id="rp-copy-shorts"><i data-lucide="copy"></i> Copy</button>
        </div>
        ${(pkg.shorts || [{ title: 'Short Cutdown', script: 'Generate a package in Create Content first.' }]).map((s) => `
          <div style="padding:12px;background:var(--bg-surface-2);border-radius:var(--radius-sm);margin-bottom:10px;">
            <div class="fw-600 text-sm mb-1">${UI.escapeHtml(s.title)}</div>
            <div class="text-xs text-secondary" style="line-height:1.6;">${UI.escapeHtml(s.script)}</div>
          </div>
        `).join('')}
      </div>

      <div class="card">
        <div class="card-header">
          <div class="card-title">Community Post &amp; Social Captions</div>
          <button class="btn btn-ghost btn-xs" id="rp-copy-soc"><i data-lucide="copy"></i> Copy</button>
        </div>
        <div class="field mb-3">
          <label class="field-label">YouTube Community Post</label>
          <textarea class="textarea" rows="3">${UI.escapeHtml(pkg.communityPost || '')}</textarea>
        </div>
        <div class="field">
          <label class="field-label">Instagram / X Social Caption</label>
          <textarea class="textarea" rows="3">${UI.escapeHtml(pkg.socialCaptions || '')}</textarea>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <div class="card-title">Description, Chapters &amp; Short-Form Hooks</div>
        <button class="btn btn-secondary btn-xs" id="rp-save-all">Save Bundle to Library</button>
      </div>
      <div class="grid grid-2">
        <textarea class="textarea" rows="6">${UI.escapeHtml(pkg.description || '')}</textarea>
        <textarea class="textarea" rows="6">${UI.escapeHtml((pkg.hooks || []).join('\n\n'))}</textarea>
      </div>
    </div>
  `;
  UI.renderIcons();

  document.getElementById('rp-copy-shorts')?.addEventListener('click', () => {
    UI.copyText((pkg.shorts || []).map((s) => `${s.title}\n${s.script}`).join('\n\n'));
  });
  document.getElementById('rp-copy-soc')?.addEventListener('click', () => {
    UI.copyText(`${pkg.communityPost || ''}\n\n${pkg.socialCaptions || ''}`);
  });
  document.getElementById('rp-save-all')?.addEventListener('click', () => {
    store.addToLibrary({
      type: 'Repurposed',
      language: proj.idea.language,
      title: `Repurposed Bundle: ${proj.selectedTitle}`,
      content: `${(pkg.shorts || []).map((s) => s.title + ': ' + s.script).join('\n')}\n\nCommunity: ${pkg.communityPost || ''}`
    });
    UI.toast('Saved repurposed bundle to Content Library', 'success');
  });
};

/* ==========================================================================
   4. Content Calendar
   ========================================================================== */
window.StayCutViews.calendar = function () {
  const UI = window.StayCutUI;
  const store = window.StayCutStore;
  const root = document.getElementById('app-content');
  let year = 2026;
  let month = 11;

  function openAddModal(defaultDate = '2026-12-12') {
    UI.openModal({
      title: 'Schedule Release',
      body: `
        <div class="field"><label class="field-label">Video Title</label><input id="c-title" class="input" placeholder="e.g. AI मुळे शिक्षण पूर्णपणे बदलणार का?" /></div>
        <div class="grid grid-2">
          <div class="field"><label class="field-label">Date</label><input id="c-date" type="date" class="input" value="${defaultDate}" /></div>
          <div class="field"><label class="field-label">Language</label><select id="c-lang" class="select"><option>Marathi</option><option>Hindi</option><option>English</option></select></div>
        </div>
      `,
      footer: `<button class="btn btn-secondary btn-sm" id="c-cancel">Cancel</button><button class="btn btn-primary btn-sm" id="c-save">Schedule</button>`,
      onMount(m) {
        m.querySelector('#c-cancel').onclick = UI.closeModal;
        m.querySelector('#c-save').onclick = () => {
          const title = m.querySelector('#c-title').value.trim();
          if (!title) return UI.toast('Enter a title', 'warning');
          store.update((s) => s.calendar.push({
            id: 'cal-' + Date.now(),
            title,
            date: m.querySelector('#c-date').value,
            language: m.querySelector('#c-lang').value,
            status: 'Scheduled'
          }));
          UI.closeModal();
          render();
        };
      }
    });
  }

  function render() {
    const events = store.get().calendar;
    const monthName = new Date(year, month, 1).toLocaleString('en-US', { month: 'long', year: 'numeric' });
    const firstDow = new Date(year, month, 1).getDay();
    const days = new Date(year, month + 1, 0).getDate();
    const cells = [];
    for (let i = 0; i < firstDow; i++) cells.push({ day: '', dateStr: '', other: true });
    for (let d = 1; d <= days; d++) {
      const mm = String(month + 1).padStart(2, '0');
      const dd = String(d).padStart(2, '0');
      cells.push({ day: d, dateStr: `${year}-${mm}-${dd}`, other: false });
    }
    while (cells.length % 7 !== 0) cells.push({ day: '', dateStr: '', other: true });

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h2 class="page-title">Content Calendar</h2>
          <p class="page-subtitle">Schedule your regional releases across Marathi, Hindi, and English.</p>
        </div>
        <div class="page-actions">
          <button class="btn btn-secondary btn-sm" id="cal-prev"><i data-lucide="chevron-left"></i></button>
          <span class="fw-600 text-sm">${monthName}</span>
          <button class="btn btn-secondary btn-sm" id="cal-next"><i data-lucide="chevron-right"></i></button>
          <button class="btn btn-primary btn-sm" id="cal-add"><i data-lucide="plus"></i> Add Release</button>
        </div>
      </div>

      <div class="calendar-grid">
        ${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => `<div class="calendar-dow">${d}</div>`).join('')}
        ${cells.map((c) => {
          const evs = c.dateStr ? events.filter((e) => e.date === c.dateStr) : [];
          return `
            <div class="calendar-cell ${c.other ? 'other-month' : ''}">
              <div class="text-xs fw-600 text-muted">${c.day}</div>
              ${evs.map((e) => `<div class="calendar-event" title="${UI.escapeHtml(e.title)} (${e.language})">[${e.language.slice(0, 2).toUpperCase()}] ${UI.escapeHtml(e.title)}</div>`).join('')}
            </div>
          `;
        }).join('')}
      </div>
    `;
    UI.renderIcons();
    document.getElementById('cal-prev').onclick = () => { month--; if (month < 0) { month = 11; year--; } render(); };
    document.getElementById('cal-next').onclick = () => { month++; if (month > 11) { month = 0; year++; } render(); };
    document.getElementById('cal-add').onclick = () => openAddModal();
  }
  render();
};
