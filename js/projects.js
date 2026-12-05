/* ==========================================================================
   StayCut — Home, My Projects, Library, Secondary Channel Analysis,
   Creator Voice, Integrations & Preferences
   ========================================================================== */

window.StayCutViews = window.StayCutViews || {};

/* ==========================================================================
   1. Home (Creation-First Workspace Home)
   ========================================================================== */
window.StayCutViews.home = function () {
  const UI = window.StayCutUI;
  const store = window.StayCutStore;
  const st = store.get();
  const activeProj = store.getActiveProject();
  const root = document.getElementById('app-content');

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h2 class="page-title">Hi ${UI.escapeHtml(st.creatorProfile.name)}</h2>
        <p class="page-subtitle">One idea → <span class="hl">complete video</span> in <span class="hl-pill">${UI.escapeHtml(st.creatorProfile.primaryLanguage)}</span>, Hindi &amp; English.</p>
      </div>
      <div class="page-actions">
        <button class="btn btn-secondary btn-sm" onclick="window.StayCutNav.navigate('language-studio')"><i data-lucide="languages"></i> Languages</button>
        <button class="btn btn-primary btn-sm" onclick="window.StayCutNav.navigate('create')"><i data-lucide="sparkles"></i> Create Video</button>
      </div>
    </div>

    <!-- Start New Video -->
    <div class="card mb-4" style="border-color:rgba(99,68,245,0.28);">
      <div class="flex items-center justify-between wrap gap-2 mb-3">
        <div class="card-title">Start a <span class="hl">new video</span></div>
        <span class="badge badge-accent">Idea → Title → Script → Thumbnail → Languages</span>
      </div>
      <div class="flex wrap gap-2">
        <input id="hm-new-topic" class="input" style="flex:1;min-width:220px;" placeholder="Enter rough idea (e.g. AI in Indian Schools)..." />
        <select id="hm-new-lang" class="select" style="width:auto;">
          <option value="Marathi" ${st.creatorProfile.primaryLanguage === 'Marathi' ? 'selected' : ''}>Marathi (मराठी)</option>
          <option value="Hindi" ${st.creatorProfile.primaryLanguage === 'Hindi' ? 'selected' : ''}>Hindi (हिन्दी)</option>
          <option value="English" ${st.creatorProfile.primaryLanguage === 'English' ? 'selected' : ''}>English</option>
        </select>
        <button class="btn btn-primary btn-sm" id="hm-start-btn">Start →</button>
      </div>
    </div>

    <!-- Visual Step Progress on Active Project -->
    <div class="grid grid-2">
      <!-- Active Project -->
      <div class="card card-hover flex-col justify-between">
        <div>
          <div class="flex items-center justify-between mb-2">
            <span class="badge badge-accent">Active · Step ${activeProj.stage}/7</span>
            <span class="badge badge-neutral">${UI.escapeHtml(activeProj.idea.language)}</span>
          </div>
          <h3 class="fw-600 mb-2" style="font-size:16px;">${UI.escapeHtml(activeProj.selectedTitle || activeProj.idea.topic)}</h3>
          <div style="height:6px;background:var(--bg-surface-2);border-radius:99px;overflow:hidden;margin-bottom:10px;">
            <div style="height:100%;width:${Math.round((activeProj.stage / 7) * 100)}%;background:var(--accent-primary);border-radius:99px;"></div>
          </div>
          <div class="flex wrap gap-2 mb-3">
            <span class="badge badge-neutral"><i data-lucide="type" style="width:11px;height:11px;"></i> Title</span>
            <span class="badge badge-neutral"><i data-lucide="file-text" style="width:11px;height:11px;"></i> Script</span>
            <span class="badge badge-neutral"><i data-lucide="image" style="width:11px;height:11px;"></i> Thumbnail</span>
            <span class="badge badge-neutral"><i data-lucide="languages" style="width:11px;height:11px;"></i> 3 Languages</span>
          </div>
        </div>
        <div class="flex gap-2">
          <button class="btn btn-primary btn-sm" onclick="window.StayCutNav.navigate('create')">Continue →</button>
          <button class="btn btn-secondary btn-sm" onclick="window.StayCutNav.navigate('projects')">Projects (${st.projects.length})</button>
        </div>
      </div>

      <!-- Visual Quick Tools -->
      <div class="card flex-col justify-between">
        <div>
          <div class="flex items-center justify-between mb-3">
            <span class="card-title">Creator <span class="hl">Voice &amp; Tools</span></span>
            <button class="btn btn-ghost btn-xs" onclick="window.StayCutNav.navigate('creator-voice')">Edit Voice</button>
          </div>
          <div class="grid grid-2" style="gap:10px;">
            <button class="card card-hover" style="padding:12px;text-align:left;background:var(--bg-surface-2);" onclick="window.StayCutNav.navigate('language-studio')">
              <i data-lucide="languages" style="width:18px;height:18px;color:var(--accent-primary);"></i>
              <div class="fw-600 text-xs mt-2">Language Studio</div>
            </button>
            <button class="card card-hover" style="padding:12px;text-align:left;background:var(--bg-surface-2);" onclick="window.StayCutNav.navigate('script-studio')">
              <i data-lucide="file-text" style="width:18px;height:18px;color:var(--accent-blue);"></i>
              <div class="fw-600 text-xs mt-2">Script Editor</div>
            </button>
            <button class="card card-hover" style="padding:12px;text-align:left;background:var(--bg-surface-2);" onclick="window.StayCutNav.navigate('thumbnail-studio')">
              <i data-lucide="image" style="width:18px;height:18px;color:var(--accent-primary);"></i>
              <div class="fw-600 text-xs mt-2">Thumbnails</div>
            </button>
            <button class="card card-hover" style="padding:12px;text-align:left;background:var(--bg-surface-2);" onclick="window.StayCutNav.navigate('channel-analysis')">
              <i data-lucide="bar-chart-2" style="width:18px;height:18px;color:var(--text-secondary);"></i>
              <div class="fw-600 text-xs mt-2">Insights</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
  UI.renderIcons();

  document.getElementById('hm-start-btn')?.addEventListener('click', () => {
    const topic = document.getElementById('hm-new-topic').value.trim();
    const language = document.getElementById('hm-new-lang').value;
    store.createNewProject({ topic: topic || 'How AI will change education in India', language });
    window.StayCutNav.navigate('create');
  });
};

/* ==========================================================================
   2. My Projects
   ========================================================================== */
window.StayCutViews.projects = function () {
  const UI = window.StayCutUI;
  const store = window.StayCutStore;
  const root = document.getElementById('app-content');

  function render() {
    const st = store.get();
    root.innerHTML = `
      <div class="page-header">
        <div>
          <h2 class="page-title">My Projects</h2>
          <p class="page-subtitle">Connected content packages — ideas, titles, scripts, Shorts, and adapted language versions.</p>
        </div>
        <div class="page-actions">
          <button class="btn btn-primary btn-sm" id="pr-new-btn"><i data-lucide="plus"></i> New Project</button>
        </div>
      </div>

      <div class="grid grid-2">
        ${st.projects.map((p) => {
          const isCurr = p.id === st.activeProjectId;
          const adaptedCount = Object.keys(p.adaptations || {}).length;
          return `
            <div class="card card-hover flex-col justify-between" style="${isCurr ? 'border-color:var(--accent-primary);' : ''}">
              <div>
                <div class="flex items-center justify-between gap-2 mb-2">
                  <div class="flex gap-2">
                    <span class="badge ${p.status === 'Approved' || p.status === 'Published' ? 'badge-success' : 'badge-accent'}">${UI.escapeHtml(p.status)}</span>
                    <span class="badge badge-neutral">${UI.escapeHtml(p.idea.language)}</span>
                    ${isCurr ? '<span class="badge badge-blue">Active</span>' : ''}
                  </div>
                  <span class="text-xs text-muted tnum">${UI.escapeHtml(p.updatedAt)}</span>
                </div>
                <h3 class="fw-600 mb-1" style="font-size:15.5px;">${UI.escapeHtml(p.selectedTitle || p.idea.topic || 'Untitled Idea')}</h3>
                <p class="text-xs text-secondary mb-3">Original idea: ${UI.escapeHtml(p.idea.topic || '—')}</p>
                <div class="text-xs text-muted mb-3">
                  Stage ${p.stage}/7 · ${(p.versions || []).length} version(s) · ${adaptedCount} adapted language(s)
                </div>
              </div>
              <div class="flex wrap gap-2" style="border-top:1px solid var(--border-subtle);padding-top:12px;">
                <button class="btn btn-primary btn-xs pr-open" data-id="${p.id}">Open Workflow</button>
                <button class="btn btn-secondary btn-xs pr-dup" data-id="${p.id}">Duplicate</button>
                ${st.projects.length > 1 ? `<button class="btn btn-danger btn-xs pr-del" data-id="${p.id}">Delete</button>` : ''}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
    UI.renderIcons();

    document.getElementById('pr-new-btn')?.addEventListener('click', () => {
      store.createNewProject({ topic: '' });
      window.StayCutNav.navigate('create');
    });

    root.querySelectorAll('.pr-open').forEach((b) => {
      b.addEventListener('click', () => {
        store.set({ activeProjectId: b.dataset.id });
        window.StayCutNav.navigate('create');
      });
    });

    root.querySelectorAll('.pr-dup').forEach((b) => {
      b.addEventListener('click', () => {
        const orig = store.get().projects.find((x) => x.id === b.dataset.id);
        if (!orig) return;
        const copy = structuredClone(orig);
        copy.id = 'proj-' + Date.now();
        copy.status = 'Draft';
        copy.selectedTitle = (copy.selectedTitle || copy.idea.topic) + ' (Copy)';
        store.update((s) => s.projects.unshift(copy));
        UI.toast('Duplicated project', 'success');
        render();
      });
    });

    root.querySelectorAll('.pr-del').forEach((b) => {
      b.addEventListener('click', () => {
        UI.confirmDialog({
          title: 'Delete Project',
          message: 'Remove this project and its saved package?',
          confirmText: 'Delete',
          danger: true,
          onConfirm() {
            store.update((s) => {
              s.projects = s.projects.filter((x) => x.id !== b.dataset.id);
              if (s.activeProjectId === b.dataset.id && s.projects[0]) {
                s.activeProjectId = s.projects[0].id;
              }
            });
            UI.toast('Project deleted', 'info');
            render();
          }
        });
      });
    });
  }

  render();
};

/* ==========================================================================
   3. Content Library
   ========================================================================== */
window.StayCutViews.library = function () {
  const UI = window.StayCutUI;
  const store = window.StayCutStore;
  const root = document.getElementById('app-content');
  let q = '';
  let langFilter = 'All';

  function render() {
    let items = [...store.get().library];
    if (langFilter !== 'All') items = items.filter((i) => i.language === langFilter);
    if (q.trim()) {
      const s = q.trim().toLowerCase();
      items = items.filter((i) => i.title.toLowerCase().includes(s) || i.content.toLowerCase().includes(s));
    }

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h2 class="page-title">Content Library</h2>
          <p class="page-subtitle">Saved regional titles, hooks, adapted scripts, and thumbnail concepts.</p>
        </div>
      </div>

      <div class="card mb-4">
        <div class="flex wrap gap-3">
          <input id="lib-q" class="input" style="flex:1;min-width:200px;" placeholder="Search saved assets..." value="${UI.escapeHtml(q)}" />
          <select id="lib-lang" class="select" style="width:auto;">
            ${['All', 'Marathi', 'Hindi', 'English'].map((l) => `<option ${l === langFilter ? 'selected' : ''}>${l}</option>`).join('')}
          </select>
        </div>
      </div>

      <div class="grid grid-2">
        ${items.map((it) => `
          <div class="card card-hover flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-2">
                <div class="flex gap-2">
                  <span class="badge badge-accent">${UI.escapeHtml(it.type)}</span>
                  <span class="badge badge-neutral">${UI.escapeHtml(it.language)}</span>
                </div>
                <button class="icon-btn lib-fav" data-id="${it.id}"><i data-lucide="star" style="${it.favorite ? 'color:#fbbf24;fill:#fbbf24;' : ''}"></i></button>
              </div>
              <div class="fw-600 mb-2">${UI.escapeHtml(it.title)}</div>
              <p class="text-xs text-secondary" style="white-space:pre-line;">${UI.escapeHtml(it.content)}</p>
            </div>
            <div class="flex justify-between items-center mt-3" style="border-top:1px solid var(--border-subtle);padding-top:10px;">
              <span class="text-xs text-muted tnum">${UI.escapeHtml(it.createdAt)}</span>
              <div class="flex gap-2">
                <button class="btn btn-ghost btn-xs lib-copy" data-id="${it.id}">Copy</button>
                <button class="btn btn-danger btn-xs lib-del" data-id="${it.id}">Delete</button>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
    UI.renderIcons();

    document.getElementById('lib-q')?.addEventListener('input', (e) => { q = e.target.value; render(); });
    document.getElementById('lib-lang')?.addEventListener('change', (e) => { langFilter = e.target.value; render(); });
    root.querySelectorAll('.lib-fav').forEach((b) => b.addEventListener('click', () => {
      store.update((s) => { const x = s.library.find((i) => i.id === b.dataset.id); if (x) x.favorite = !x.favorite; });
      render();
    }));
    root.querySelectorAll('.lib-copy').forEach((b) => b.addEventListener('click', () => {
      const x = store.get().library.find((i) => i.id === b.dataset.id);
      if (x) UI.copyText(`${x.title}\n\n${x.content}`);
    }));
    root.querySelectorAll('.lib-del').forEach((b) => b.addEventListener('click', () => {
      store.update((s) => { s.library = s.library.filter((i) => i.id !== b.dataset.id); });
      render();
    }));
  }
  render();
};

/* ==========================================================================
   4. Channel Analysis (Secondary Supporting Intelligence)
   ========================================================================== */
window.StayCutViews['channel-analysis'] = function () {
  const UI = window.StayCutUI;
  const D = window.StayCutData.channelAnalysisDemo;
  const root = document.getElementById('app-content');

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h2 class="page-title">Channel Analysis</h2>
        <p class="page-subtitle">Supporting performance observations to guide what you create next.</p>
      </div>
      <div class="page-actions">
        <button class="btn btn-primary btn-sm" onclick="window.StayCutNav.navigate('create')">Create From Opportunity →</button>
      </div>
    </div>

    ${UI.engineBanner('Demo Analytics Data — YouTube Data API is not connected yet. Metrics below are realistic demo observations for Aarav Creates.')}

    <div class="grid grid-3 mb-4">
      <div class="card"><div class="text-xs text-muted">CHANNEL</div><div class="fw-600 mt-1" style="font-size:18px;">${UI.escapeHtml(D.channelName)}</div><div class="text-xs text-secondary mt-1">${UI.escapeHtml(D.primaryLanguage)}</div></div>
      <div class="card"><div class="text-xs text-muted">SUBSCRIBERS (DEMO)</div><div class="fw-600 mt-1 tnum" style="font-size:18px;">${UI.escapeHtml(D.subscribers)}</div><div class="text-xs text-secondary mt-1">Simulated baseline</div></div>
      <div class="card"><div class="text-xs text-muted">AVG VIEWS / VIDEO (DEMO)</div><div class="fw-600 mt-1 tnum" style="font-size:18px;">${UI.escapeHtml(D.avgViews)}</div><div class="text-xs text-secondary mt-1">No private Studio metrics claimed</div></div>
    </div>

    <div class="grid grid-2 mb-4">
      <div class="card">
        <div class="card-title mb-3">Content Patterns &amp; Title Observations</div>
        <ul class="text-sm text-secondary" style="padding-left:18px;line-height:1.75;">
          ${D.observations.map((o) => `<li>${UI.escapeHtml(o)}</li>`).join('')}
        </ul>
      </div>
      <div class="card">
        <div class="card-title mb-3">Suggested Future Topics</div>
        <div class="flex-col gap-2">
          ${D.opportunities.map((opp) => `
            <div class="flex items-center justify-between gap-2" style="padding:9px 12px;background:var(--bg-surface-2);border-radius:var(--radius-sm);">
              <span class="text-sm">${UI.escapeHtml(opp)}</span>
              <button class="btn btn-secondary btn-xs ca-start-topic" data-topic="${UI.escapeHtml(opp)}">Start →</button>
            </div>
          `).join('')}
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-title mb-3">Recent Video Performance (Demo)</div>
      <div class="table-wrap">
        <table class="table">
          <thead><tr><th>Video Title</th><th>Category</th><th>Views</th><th>Signal</th></tr></thead>
          <tbody>
            ${D.videos.map((v) => `
              <tr>
                <td class="fw-600">${UI.escapeHtml(v.title)}</td>
                <td><span class="badge badge-neutral">${UI.escapeHtml(v.category)}</span></td>
                <td class="tnum">${UI.escapeHtml(v.views)}</td>
                <td><span class="badge ${v.signal === 'Outlier' || v.signal === 'High Potential' ? 'badge-accent' : v.signal === 'Low' ? 'badge-danger' : 'badge-success'}">${UI.escapeHtml(v.signal)}</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
  UI.renderIcons();

  root.querySelectorAll('.ca-start-topic').forEach((b) => {
    b.addEventListener('click', () => {
      window.StayCutStore.createNewProject({ topic: b.dataset.topic, language: 'Marathi' });
      window.StayCutNav.navigate('create');
    });
  });
};

/* ==========================================================================
   5. Creator Voice
   ========================================================================== */
window.StayCutViews['creator-voice'] = function () {
  const UI = window.StayCutUI;
  const D = window.StayCutData;
  const store = window.StayCutStore;
  const root = document.getElementById('app-content');

  function render() {
    const cv = store.get().creatorVoice;
    root.innerHTML = `
      <div class="page-header">
        <div>
          <h2 class="page-title">Creator Voice</h2>
          <p class="page-subtitle">Passed directly into every stage of StayCut Creation Engine and Language Studio.</p>
        </div>
        <div class="page-actions">
          <button class="btn btn-primary btn-sm" id="cv-save"><i data-lucide="check"></i> Save Creator Voice</button>
        </div>
      </div>

      <div class="grid grid-3 mb-4">
        ${D.creatorPresets.map((p) => `
          <div class="card card-hover" style="${cv.name === p.name ? 'border-color:var(--accent-primary);' : ''}">
            <div class="flex justify-between items-center mb-1">
              <span class="fw-600 text-sm">${UI.escapeHtml(p.name)}</span>
              ${cv.name === p.name ? '<span class="badge badge-accent">Active</span>' : ''}
            </div>
            <div class="text-xs text-secondary mb-3">${UI.escapeHtml(p.preferredLanguage)} · ${UI.escapeHtml(p.personality)}</div>
            <button class="btn btn-secondary btn-xs cv-preset" data-id="${p.id}">Apply Preset</button>
          </div>
        `).join('')}
      </div>

      <div class="card grid grid-2">
        <div class="field"><label class="field-label">Voice Profile Name</label><input id="cv-name" class="input" value="${UI.escapeHtml(cv.name)}" /></div>
        <div class="field"><label class="field-label">Preferred Language</label><select id="cv-lang" class="select">${['Marathi', 'Hindi', 'English'].map((l) => `<option ${cv.preferredLanguage === l ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
        <div class="field"><label class="field-label">Writing Personality</label><input id="cv-pers" class="input" value="${UI.escapeHtml(cv.personality)}" /></div>
        <div class="field"><label class="field-label">Formality</label><input id="cv-form" class="input" value="${UI.escapeHtml(cv.formality)}" /></div>
        <div class="field"><label class="field-label">Humour Style</label><input id="cv-humour" class="input" value="${UI.escapeHtml(cv.humour)}" /></div>
        <div class="field"><label class="field-label">Storytelling Style</label><input id="cv-story" class="input" value="${UI.escapeHtml(cv.storytellingStyle)}" /></div>
        <div class="field"><label class="field-label">Vocabulary Preferences</label><input id="cv-vocab" class="input" value="${UI.escapeHtml(cv.vocabulary)}" /></div>
        <div class="field"><label class="field-label">Target Audience</label><input id="cv-aud" class="input" value="${UI.escapeHtml(cv.audience)}" /></div>
        <div class="field" style="grid-column:1/-1;"><label class="field-label">Words &amp; Phrases to Avoid</label><input id="cv-avoid" class="input" value="${UI.escapeHtml(cv.avoid)}" /></div>
      </div>
    `;
    UI.renderIcons();

    root.querySelectorAll('.cv-preset').forEach((b) => b.addEventListener('click', () => {
      const p = D.creatorPresets.find((x) => x.id === b.dataset.id);
      if (!p) return;
      store.set({ creatorVoice: structuredClone(p) });
      UI.toast(`Applied "${p.name}"`, 'success');
      render();
    }));

    document.getElementById('cv-save')?.addEventListener('click', () => {
      store.set({
        creatorVoice: {
          id: 'custom',
          name: document.getElementById('cv-name').value.trim(),
          preferredLanguage: document.getElementById('cv-lang').value,
          personality: document.getElementById('cv-pers').value.trim(),
          formality: document.getElementById('cv-form').value.trim(),
          humour: document.getElementById('cv-humour').value.trim(),
          storytellingStyle: document.getElementById('cv-story').value.trim(),
          vocabulary: document.getElementById('cv-vocab').value.trim(),
          audience: document.getElementById('cv-aud').value.trim(),
          avoid: document.getElementById('cv-avoid').value.trim()
        }
      });
      UI.toast('Creator Voice saved and active for all AI workflows', 'success');
      render();
    });
  }
  render();
};

/* ==========================================================================
   6. Integrations & Preferences
   ========================================================================== */
window.StayCutViews.integrations = function () {
  const UI = window.StayCutUI;
  const st = window.StayCutAPI.getStatus();
  const root = document.getElementById('app-content');

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h2 class="page-title">Integrations</h2>
        <p class="page-subtitle">Honest connection status for StayCut's backend orchestration and creator services.</p>
      </div>
    </div>

    <div class="grid grid-3">
      <div class="card">
        <div class="flex justify-between items-center mb-2">
          <span class="fw-600">Google Gemini (@google/genai)</span>
          <span class="badge ${st.geminiConfigured ? 'badge-success' : 'badge-warning'}">${st.geminiConfigured ? 'Live Connected' : 'Demo Mode'}</span>
        </div>
        <p class="text-xs text-secondary mb-3">Server-side workflow orchestrator. Set <code>GEMINI_API_KEY</code> in your server <code>.env</code> file to switch from Demo Mode to live Gemini generation.</p>
        <div class="text-xs text-muted">Active engine: ${UI.escapeHtml(st.model)}</div>
      </div>

      <div class="card">
        <div class="flex justify-between items-center mb-2">
          <span class="fw-600">YouTube Data API</span>
          <span class="badge badge-neutral">Demo / Not Connected</span>
        </div>
        <p class="text-xs text-secondary mb-3">Channel Analysis uses simulated demo data until YouTube OAuth is configured in production.</p>
      </div>

      <div class="card">
        <div class="flex justify-between items-center mb-2">
          <span class="fw-600">AI Thumbnail Generation</span>
          <span class="badge badge-neutral">Future Integration</span>
        </div>
        <p class="text-xs text-secondary mb-3">Thumbnail Studio currently provides concept planning, pairing, and an editable mock canvas.</p>
      </div>
    </div>
  `;
  UI.renderIcons();
};

window.StayCutViews.preferences = function () {
  const UI = window.StayCutUI;
  const store = window.StayCutStore;
  const st = store.get();
  const root = document.getElementById('app-content');

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h2 class="page-title">Preferences</h2>
        <p class="page-subtitle">Appearance, creator defaults, and local demo workspace controls.</p>
      </div>
      <div class="page-actions">
        <button class="btn btn-secondary btn-sm" id="pf-export"><i data-lucide="download"></i> Export Projects JSON</button>
        <button class="btn btn-primary btn-sm" id="pf-save"><i data-lucide="check"></i> Save</button>
      </div>
    </div>

    <div class="grid grid-2">
      <div class="card flex-col gap-3">
        <div class="card-title">Creator Defaults</div>
        <div class="field"><label class="field-label">Channel / Creator Name</label><input id="pf-name" class="input" value="${UI.escapeHtml(st.creatorProfile.name)}" /></div>
        <div class="field"><label class="field-label">Primary Niche</label><input id="pf-niche" class="input" value="${UI.escapeHtml(st.creatorProfile.niche)}" /></div>
        <div class="field">
          <label class="field-label">Primary Language</label>
          <select id="pf-lang" class="select">
            ${['Marathi', 'Hindi', 'English'].map((l) => `<option ${st.creatorProfile.primaryLanguage === l ? 'selected' : ''}>${l}</option>`).join('')}
          </select>
        </div>
      </div>

      <div class="card flex-col gap-3">
        <div class="card-title">Demo Workspace &amp; Tour</div>
        <p class="text-xs text-secondary">Reset the preloaded Marathi creator demo or revisit the StayCut product tour.</p>
        <div class="flex wrap gap-2">
          <button class="btn btn-secondary btn-sm" id="pf-landing">View Product Tour</button>
          <button class="btn btn-danger btn-sm" id="pf-reset">Reset Marathi Demo Data</button>
        </div>
      </div>
    </div>
  `;
  UI.renderIcons();

  document.getElementById('pf-landing')?.addEventListener('click', () => window.StayCutApp.showLanding());
  document.getElementById('pf-save')?.addEventListener('click', () => {
    store.update((s) => {
      s.creatorProfile.name = document.getElementById('pf-name').value.trim() || 'Aarav Creates';
      s.creatorProfile.niche = document.getElementById('pf-niche').value.trim();
      s.creatorProfile.primaryLanguage = document.getElementById('pf-lang').value;
    });
    document.getElementById('sb-creator-name').textContent = store.get().creatorProfile.name;
    document.getElementById('sb-creator-lang').textContent = `${store.get().creatorProfile.primaryLanguage} · Demo Account`;
    UI.toast('Preferences saved', 'success');
  });
  document.getElementById('pf-export')?.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(store.get().projects, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'staycut-projects.json';
    a.click();
    UI.toast('Exported staycut-projects.json', 'success');
  });
  document.getElementById('pf-reset')?.addEventListener('click', () => {
    UI.confirmDialog({
      title: 'Reset Demo Workspace',
      message: 'Restore the preloaded Marathi creator demo ("How AI will change education in India")?',
      confirmText: 'Reset Demo',
      danger: true,
      onConfirm() {
        store.resetDemo();
        UI.toast('Demo workspace restored', 'info');
        window.StayCutNav.navigate('create');
      }
    });
  });
};
