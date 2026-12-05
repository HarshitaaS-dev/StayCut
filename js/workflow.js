/* ==========================================================================
   StayCut — Guided Video Project Builder (Sequential Tool Flow)
   1. Rough Idea -> 2. Titles -> 3. Script -> 4. Desc & Shorts ->
   5. Thumbnail -> 6. Languages -> 7. Complete Video Project
   ========================================================================== */

window.StayCutViews = window.StayCutViews || {};

window.StayCutViews.create = function () {
  const UI = window.StayCutUI;
  const store = window.StayCutStore;
  const API = window.StayCutAPI;
  const root = document.getElementById('app-content');

  const STEPS = [
    { n: 1, label: '1. Rough Idea' },
    { n: 2, label: '2. Titles' },
    { n: 3, label: '3. Script' },
    { n: 4, label: '4. Desc & Shorts' },
    { n: 5, label: '5. Thumbnail' },
    { n: 6, label: '6. Languages' },
    { n: 7, label: '7. Save Project' }
  ];

  let loadingMsg = '';
  let adaptTargetLang = 'Hindi';
  let thumbBg = 'linear-gradient(135deg, #271052 0%, #172554 100%)';

  function getDirection(proj) {
    return (proj.directions || []).find((d) => d.id === proj.selectedDirectionId) || proj.directions?.[0] || { angle: proj.idea.topic };
  }

  function hasStale(proj) {
    return Boolean(proj.package && proj.generatedForTitle && proj.selectedTitle && proj.generatedForTitle !== proj.selectedTitle);
  }

  async function runAction(fn) {
    try {
      await fn();
    } catch (err) {
      loadingMsg = '';
      UI.toast('Error: ' + err.message, 'warning');
      render();
    }
  }

  function setStage(n) {
    store.updateActiveProject((p) => { p.stage = n; });
    render();
  }

  function render() {
    const st = store.get();
    const proj = store.getActiveProject();
    const voice = st.creatorVoice;
    const step = Math.min(7, Math.max(1, proj.stage || 1));
    const stale = hasStale(proj);

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h2 class="page-title">Create <span class="hl">Video Project</span></h2>
          <p class="page-subtitle">Language: <span class="hl-pill">${UI.escapeHtml(proj.idea.language)}</span> · Voice: ${UI.escapeHtml(voice.name)}</p>
        </div>
        <div class="page-actions">
          <button class="btn btn-secondary btn-sm" id="wf-new-btn"><i data-lucide="plus"></i> New Idea</button>
        </div>
      </div>

      <!-- 7-Tool Sequential Pipeline -->
      <div class="pipeline-rail">
        ${STEPS.map((s, i) => `
          <button class="pipe-node ${step === s.n ? 'active' : step > s.n ? 'approved' : ''}" data-step="${s.n}">
            <span class="pipe-num">${step > s.n ? '✓' : s.n}</span>
            <span>${s.label.replace(/^\d+\.\s*/, '')}</span>
          </button>
          ${i < STEPS.length - 1 ? '<span class="pipe-arrow">→</span>' : ''}
        `).join('')}
      </div>

      ${stale ? `
        <div class="stale-alert">
          <div class="flex items-center gap-2">
            <i data-lucide="alert-triangle" style="width:16px;height:16px;color:var(--warning);flex-shrink:0;"></i>
            <span>Title changed to <strong>"${UI.escapeHtml(proj.selectedTitle)}"</strong>. Sync your script, description &amp; thumbnail so the project stays connected.</span>
          </div>
          <button class="btn btn-primary btn-xs" id="wf-sync-btn"><i data-lucide="refresh-cw"></i> Sync All Tools</button>
        </div>
      ` : ''}

      ${loadingMsg ? `
        <div class="card mb-4 flex items-center gap-3">
          <i data-lucide="loader-2" style="width:18px;height:18px;color:var(--accent-violet);"></i>
          <span class="text-sm fw-600">${UI.escapeHtml(loadingMsg)}</span>
        </div>
      ` : ''}

      <div id="wf-body"></div>
    `;

    const body = document.getElementById('wf-body');

    /* ----- STEP 1: ROUGH IDEA / ROUGH TITLE ----- */
    if (step === 1) {
      body.innerHTML = `
        <div class="card">
          <div class="card-title mb-1">Step 1 · Enter Your Rough Title or Idea</div>
          <p class="text-xs text-secondary mb-4">Start with a rough thought. Next, StayCut generates real regional titles for you to pick from.</p>
          <div class="grid grid-2 mb-3">
            <div class="field">
              <label class="field-label">Rough Title / Topic</label>
              <input id="s1-topic" class="input" value="${UI.escapeHtml(proj.idea.topic)}" placeholder="e.g. How AI will change education in India" />
            </div>
            <div class="field">
              <label class="field-label">Target Language</label>
              <select id="s1-lang" class="select">
                <option value="Marathi" ${proj.idea.language === 'Marathi' ? 'selected' : ''}>Marathi (मराठी)</option>
                <option value="Hindi" ${proj.idea.language === 'Hindi' ? 'selected' : ''}>Hindi (हिन्दी)</option>
                <option value="English" ${proj.idea.language === 'English' ? 'selected' : ''}>English</option>
              </select>
            </div>
          </div>
          <div class="field mb-3">
            <label class="field-label">Notes / Angle (Optional)</label>
            <textarea id="s1-rough" class="textarea" rows="2" placeholder="What should viewers take away?">${UI.escapeHtml(proj.idea.roughIdea)}</textarea>
          </div>
          <div class="flex wrap gap-2 mb-4">
            <button class="btn btn-secondary btn-xs s1-preset" data-topic="How to make an app using AI" data-rough="Step-by-step Marathi walkthrough showing how anyone can build an app with AI in 15 minutes.">Use: How to make an app using AI</button>
            <button class="btn btn-secondary btn-xs s1-preset" data-topic="How AI will change education in India" data-rough="Honest Marathi explainer for students and parents.">Use: AI in Indian Education</button>
          </div>
          <div class="flex justify-between items-center">
            <span class="text-xs text-muted">Step 1 of 7</span>
            <button class="btn btn-primary" id="s1-next">Generate Actual Titles →</button>
          </div>
        </div>
      `;
    }

    /* ----- STEP 2: PICK ACTUAL TITLE ----- */
    else if (step === 2) {
      body.innerHTML = `
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Step 2 · Pick Your Final Title (${UI.escapeHtml(proj.idea.language)})</div>
              <div class="card-subtitle">Rough idea: "${UI.escapeHtml(proj.idea.topic)}". Pick one title to drive your script, thumbnail &amp; Shorts.</div>
            </div>
            <button class="btn btn-secondary btn-sm" id="s2-regen"><i data-lucide="refresh-cw"></i> More Titles</button>
          </div>

          <div class="grid grid-2 mb-4">
            ${(proj.titles || []).map((t) => {
              const sel = proj.selectedTitle === t.title;
              return `
                <button class="card s2-title-card" data-title="${UI.escapeHtml(t.title)}" style="text-align:left;border-color:${sel ? 'var(--accent-primary)' : 'var(--border-subtle)'};background:${sel ? 'var(--bg-active)' : 'var(--bg-surface-2)'};">
                  <div class="flex justify-between items-center mb-1">
                    <span class="badge ${sel ? 'badge-accent' : 'badge-neutral'}">${UI.escapeHtml(t.category)}</span>
                    ${sel ? '<span class="badge badge-success">Selected</span>' : ''}
                  </div>
                  <div class="fw-600" style="font-size:15px;line-height:1.4;">${UI.escapeHtml(t.title)}</div>
                </button>
              `;
            }).join('')}
          </div>

          <div class="field mb-4">
            <label class="field-label">Selected Title (Editable)</label>
            <input id="s2-custom" class="input" value="${UI.escapeHtml(proj.selectedTitle)}" />
          </div>

          <div class="flex justify-between">
            <button class="btn btn-secondary btn-sm" id="s2-back">← Rough Idea</button>
            <button class="btn btn-primary" id="s2-next">Next: Build Script →</button>
          </div>
        </div>
      `;
    }

    /* ----- STEP 3: SCRIPT TOOL ----- */
    else if (step === 3) {
      const secs = proj.package?.scriptSections || {};
      const allText = Object.values(secs).join('\n\n');
      const words = allText.trim() ? allText.trim().split(/\s+/).length : 0;
      body.innerHTML = `
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Step 3 · Script &amp; Hook (${UI.escapeHtml(proj.idea.language)})</div>
              <div class="card-subtitle">Written for: <strong>${UI.escapeHtml(proj.selectedTitle)}</strong></div>
            </div>
            <div class="flex gap-2 items-center">
              <span class="badge badge-neutral tnum">${words} words</span>
              <button class="btn btn-secondary btn-xs" id="s3-improve"><i data-lucide="sparkles"></i> Polish Hook</button>
            </div>
          </div>

          <div class="field mb-3">
            <label class="field-label">Opening Hook (First 10 seconds)</label>
            <textarea id="s3-hook" class="textarea" rows="2">${UI.escapeHtml(secs.hook || '')}</textarea>
          </div>

          <div class="field mb-4">
            <label class="field-label">Main Script Body (Intro → Story → Examples → Conclusion → CTA)</label>
            <textarea id="s3-body" class="textarea" rows="10">${UI.escapeHtml([secs.introduction, secs.mainStory, secs.examples, secs.transitions, secs.conclusion, secs.cta].filter(Boolean).join('\n\n'))}</textarea>
          </div>

          <div class="flex justify-between">
            <button class="btn btn-secondary btn-sm" id="s3-back">← Titles</button>
            <button class="btn btn-primary" id="s3-next">Next: Description &amp; Shorts →</button>
          </div>
        </div>
      `;
    }

    /* ----- STEP 4: DESCRIPTION, TAGS & SHORTS TOOL ----- */
    else if (step === 4) {
      const pkg = proj.package || {};
      body.innerHTML = `
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Step 4 · Description, Tags &amp; Shorts</div>
              <div class="card-subtitle">Synced with your title and script.</div>
            </div>
          </div>

          <div class="grid grid-2 mb-4">
            <div class="field">
              <label class="field-label">YouTube Description &amp; Chapters</label>
              <textarea id="s4-desc" class="textarea" rows="9">${UI.escapeHtml(pkg.description || '')}</textarea>
              <div class="flex wrap gap-2 mt-2">
                ${(pkg.tags || []).map((t) => `<span class="badge badge-neutral">${UI.escapeHtml(t)}</span>`).join('')}
              </div>
            </div>
            <div>
              <label class="field-label mb-2" style="display:block;">Shorts / Reels Cutdowns</label>
              <div class="flex-col gap-2 mb-3">
                ${(pkg.shorts || []).map((sh) => `
                  <div style="padding:10px 12px;background:var(--bg-surface-2);border-radius:var(--radius-sm);">
                    <div class="fw-600 text-xs mb-1">${UI.escapeHtml(sh.title)}</div>
                    <div class="text-xs text-secondary">${UI.escapeHtml(sh.script)}</div>
                  </div>
                `).join('')}
              </div>
              <div class="field">
                <label class="field-label">Community Post</label>
                <textarea id="s4-comm" class="textarea" rows="2">${UI.escapeHtml(pkg.communityPost || '')}</textarea>
              </div>
            </div>
          </div>

          <div class="flex justify-between">
            <button class="btn btn-secondary btn-sm" id="s4-back">← Script</button>
            <button class="btn btn-primary" id="s4-next">Next: Thumbnail →</button>
          </div>
        </div>
      `;
    }

    /* ----- STEP 5: THUMBNAIL TOOL ----- */
    else if (step === 5) {
      const tc = proj.package?.thumbnailConcept || { headline: 'शिक्षण बदलणार?', badge: 'AI vs वर्ग', visual: '' };
      body.innerHTML = `
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Step 5 · Thumbnail Pairing</div>
              <div class="card-subtitle">Paired with: <strong>${UI.escapeHtml(proj.selectedTitle)}</strong></div>
            </div>
          </div>

          <div class="grid grid-2-1 mb-4">
            <div>
              <div class="thumb-canvas mb-2" style="background:${thumbBg};">
                <div class="thumb-canvas-overlay">
                  <div class="thumb-canvas-badge" style="background:var(--accent-primary);color:#fff;">${UI.escapeHtml(tc.badge)}</div>
                  <div class="thumb-canvas-text" style="color:#fff;font-size:34px;">${UI.escapeHtml(tc.headline)}</div>
                </div>
              </div>
              <div class="text-xs text-secondary">${UI.escapeHtml(tc.visual || '')}</div>
            </div>
            <div class="flex-col gap-3">
              <div class="field"><label class="field-label">Thumbnail Text (2–3 words)</label><input id="s5-head" class="input" value="${UI.escapeHtml(tc.headline)}" /></div>
              <div class="field"><label class="field-label">Badge Label</label><input id="s5-badge" class="input" value="${UI.escapeHtml(tc.badge)}" /></div>
              <div class="field">
                <label class="field-label">Backdrop Style</label>
                <div class="flex gap-2">
                  ${[
                    'linear-gradient(135deg, #271052 0%, #172554 100%)',
                    'linear-gradient(135deg, #111827 0%, #312e81 100%)',
                    'linear-gradient(135deg, #09090b 0%, #3b0764 100%)'
                  ].map((bg, i) => `<button class="btn btn-secondary btn-xs s5-bg" data-bg="${bg}">Style ${i + 1}</button>`).join('')}
                </div>
              </div>
            </div>
          </div>

          <div class="flex justify-between">
            <button class="btn btn-secondary btn-sm" id="s5-back">← Desc &amp; Shorts</button>
            <button class="btn btn-primary" id="s5-next">Next: Adapt Languages →</button>
          </div>
        </div>
      `;
    }

    /* ----- STEP 6: LANGUAGE ADAPTATION TOOL ----- */
    else if (step === 6) {
      const available = ['Hindi', 'English', 'Marathi'].filter((l) => l !== proj.idea.language);
      if (!available.includes(adaptTargetLang)) adaptTargetLang = available[0];
      const adapted = proj.adaptations?.[adaptTargetLang];
      const srcScript = Object.values(proj.package?.scriptSections || {}).join('\n\n') || proj.idea.topic;

      body.innerHTML = `
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Step 6 · Adapt to Other Languages</div>
              <div class="card-subtitle">Natural cultural adaptation from <strong>${UI.escapeHtml(proj.idea.language)}</strong> — not literal translation.</div>
            </div>
            <div class="flex wrap gap-2">
              <div class="tabs">
                ${available.map((l) => `<button class="tab-btn ${adaptTargetLang === l ? 'active' : ''}" data-alang="${l}">${l}</button>`).join('')}
              </div>
              <button class="btn btn-secondary btn-sm" id="s6-adapt"><i data-lucide="languages"></i> Adapt to ${adaptTargetLang}</button>
            </div>
          </div>

          <div class="grid grid-2 mb-4">
            <div class="field">
              <label class="field-label">Original (${UI.escapeHtml(proj.idea.language)})</label>
              <textarea class="textarea" rows="8" readonly>${UI.escapeHtml(srcScript)}</textarea>
            </div>
            <div class="field">
              <label class="field-label">Adapted (${UI.escapeHtml(adaptTargetLang)})</label>
              <textarea id="s6-adapt-ta" class="textarea" rows="8" placeholder="Click 'Adapt to ${adaptTargetLang}' to generate...">${UI.escapeHtml(adapted?.adaptedText || '')}</textarea>
            </div>
          </div>

          <div class="flex justify-between">
            <button class="btn btn-secondary btn-sm" id="s6-back">← Thumbnail</button>
            <button class="btn btn-primary" id="s6-next">Next: Review &amp; Save Project →</button>
          </div>
        </div>
      `;
    }

    /* ----- STEP 7: COMPLETE VIDEO PROJECT ----- */
    else {
      const pkg = proj.package || {};
      const langs = [proj.idea.language, ...Object.keys(proj.adaptations || {})];
      body.innerHTML = `
        <div class="card">
          <div class="card-header">
            <div>
              <span class="badge badge-success mb-2">Complete Video Project Ready</span>
              <div class="card-title" style="font-size:18px;">${UI.escapeHtml(proj.selectedTitle)}</div>
              <div class="card-subtitle">Languages included: ${langs.join(' · ')}</div>
            </div>
            <div class="flex gap-2">
              <button class="btn btn-secondary btn-sm" id="s7-export"><i data-lucide="download"></i> Export .md</button>
              <button class="btn btn-primary btn-sm" id="s7-save"><i data-lucide="check"></i> Save to My Projects</button>
            </div>
          </div>

          <div class="grid grid-3 mb-4">
            <div style="padding:12px;background:var(--bg-surface-2);border-radius:var(--radius-sm);">
              <div class="text-xs text-muted fw-600 mb-1">1. TITLE &amp; HOOK</div>
              <div class="text-xs">${UI.escapeHtml(pkg.scriptSections?.hook || '')}</div>
            </div>
            <div style="padding:12px;background:var(--bg-surface-2);border-radius:var(--radius-sm);">
              <div class="text-xs text-muted fw-600 mb-1">2. THUMBNAIL &amp; SHORTS</div>
              <div class="text-xs"><strong>${UI.escapeHtml(pkg.thumbnailConcept?.headline || '')}</strong> · ${(pkg.shorts || []).length} Shorts ready</div>
            </div>
            <div style="padding:12px;background:var(--bg-surface-2);border-radius:var(--radius-sm);">
              <div class="text-xs text-muted fw-600 mb-1">3. ADAPTED VERSIONS</div>
              <div class="text-xs">${Object.keys(proj.adaptations || {}).join(', ') || 'Primary language ready'}</div>
            </div>
          </div>

          <div class="flex justify-between">
            <button class="btn btn-secondary btn-sm" id="s7-back">← Languages</button>
            <button class="btn btn-ghost btn-sm" id="s7-copy"><i data-lucide="copy"></i> Copy Full Package</button>
          </div>
        </div>
      `;
    }

    UI.renderIcons();

    /* ----- WIRE EVENTS ----- */
    root.querySelectorAll('.pipe-node').forEach((b) => {
      b.addEventListener('click', () => setStage(Number(b.dataset.step)));
    });
    document.getElementById('wf-new-btn')?.addEventListener('click', () => {
      store.createNewProject({
        topic: 'How to make an app using AI',
        roughIdea: 'Step-by-step Marathi walkthrough showing how anyone can build an app with AI in 15 minutes.',
        language: 'Marathi'
      });
      setStage(1);
    });

    root.querySelectorAll('.s1-preset').forEach((b) => {
      b.addEventListener('click', () => {
        document.getElementById('s1-topic').value = b.dataset.topic;
        document.getElementById('s1-rough').value = b.dataset.rough;
      });
    });

    const syncAllTools = () => {
      const curr = store.getActiveProject();
      runAction(async () => {
        loadingMsg = `Generating connected ${curr.idea.language} script, description, Shorts & thumbnail...`;
        render();
        const res = await API.generatePackage({
          creatorVoice: store.get().creatorVoice,
          idea: curr.idea,
          selectedDirection: getDirection(curr),
          selectedTitle: curr.selectedTitle
        });
        loadingMsg = '';
        store.updateActiveProject((p) => {
          p.package = res.data;
          p.generatedForTitle = p.selectedTitle;
          p.stage = 3;
        });
        render();
      });
    };

    document.getElementById('wf-sync-btn')?.addEventListener('click', syncAllTools);

    // Step 1 -> Step 2 (Generate Titles)
    document.getElementById('s1-next')?.addEventListener('click', () => {
      const topic = document.getElementById('s1-topic').value.trim();
      const language = document.getElementById('s1-lang').value;
      const roughIdea = document.getElementById('s1-rough').value.trim();
      if (!topic) return UI.toast('Enter a rough title or topic first', 'warning');

      store.updateActiveProject((p) => {
        p.idea.topic = topic;
        p.idea.language = language;
        p.idea.roughIdea = roughIdea;
      });
      const curr = store.getActiveProject();
      runAction(async () => {
        loadingMsg = `Generating ${language} titles from "${topic}"...`;
        render();
        const dRes = await API.directions({ creatorVoice: store.get().creatorVoice, idea: curr.idea });
        const dir = dRes.data[0];
        const tRes = await API.titles({ creatorVoice: store.get().creatorVoice, idea: curr.idea, selectedDirection: dir });
        loadingMsg = '';
        store.updateActiveProject((p) => {
          p.directions = dRes.data;
          p.selectedDirectionId = dir.id;
          p.titles = tRes.data;
          p.selectedTitle = tRes.data[0]?.title || topic;
          p.stage = 2;
        });
        render();
      });
    });

    // Step 2 -> Step 3 (Build Script & Package)
    root.querySelectorAll('.s2-title-card').forEach((b) => {
      b.addEventListener('click', () => {
        store.updateActiveProject((p) => { p.selectedTitle = b.dataset.title; });
        render();
      });
    });
    document.getElementById('s2-custom')?.addEventListener('input', (e) => {
      store.updateActiveProject((p) => { p.selectedTitle = e.target.value; });
    });
    document.getElementById('s2-back')?.addEventListener('click', () => setStage(1));
    document.getElementById('s2-regen')?.addEventListener('click', () => {
      runAction(async () => {
        loadingMsg = 'Generating more titles...';
        render();
        const tRes = await API.titles({ creatorVoice: store.get().creatorVoice, idea: proj.idea, selectedDirection: getDirection(proj) });
        loadingMsg = '';
        store.updateActiveProject((p) => { p.titles = tRes.data; p.selectedTitle = tRes.data[0]?.title || p.selectedTitle; });
        render();
      });
    });
    document.getElementById('s2-next')?.addEventListener('click', () => {
      const curr = store.getActiveProject();
      if (!curr.selectedTitle.trim()) return UI.toast('Select or type a title first', 'warning');
      if (curr.package && curr.generatedForTitle === curr.selectedTitle) {
        setStage(3);
      } else {
        syncAllTools();
      }
    });

    // Step 3 -> Step 4
    document.getElementById('s3-hook')?.addEventListener('input', (e) => {
      store.updateActiveProject((p) => { if (p.package?.scriptSections) p.package.scriptSections.hook = e.target.value; });
    });
    document.getElementById('s3-body')?.addEventListener('input', (e) => {
      store.updateActiveProject((p) => {
        if (p.package?.scriptSections) {
          p.package.scriptSections.mainStory = e.target.value;
          p.package.scriptSections.introduction = '';
          p.package.scriptSections.examples = '';
          p.package.scriptSections.transitions = '';
          p.package.scriptSections.conclusion = '';
          p.package.scriptSections.cta = '';
        }
      });
    });
    document.getElementById('s3-improve')?.addEventListener('click', () => {
      const hookTxt = store.getActiveProject().package?.scriptSections?.hook || '';
      runAction(async () => {
        const res = await API.improveSection({ creatorVoice: store.get().creatorVoice, language: proj.idea.language, sectionName: 'hook', text: hookTxt, goal: 'hook' });
        store.updateActiveProject((p) => { p.package.scriptSections.hook = res.data.improvedText; });
        UI.toast('Polished opening hook', 'success');
        render();
      });
    });
    document.getElementById('s3-back')?.addEventListener('click', () => setStage(2));
    document.getElementById('s3-next')?.addEventListener('click', () => setStage(4));

    // Step 4 -> Step 5
    document.getElementById('s4-desc')?.addEventListener('input', (e) => {
      store.updateActiveProject((p) => { if (p.package) p.package.description = e.target.value; });
    });
    document.getElementById('s4-comm')?.addEventListener('input', (e) => {
      store.updateActiveProject((p) => { if (p.package) p.package.communityPost = e.target.value; });
    });
    document.getElementById('s4-back')?.addEventListener('click', () => setStage(3));
    document.getElementById('s4-next')?.addEventListener('click', () => setStage(5));

    // Step 5 -> Step 6
    document.getElementById('s5-head')?.addEventListener('input', (e) => {
      store.updateActiveProject((p) => { if (p.package?.thumbnailConcept) p.package.thumbnailConcept.headline = e.target.value; });
      const el = root.querySelector('.thumb-canvas-text');
      if (el) el.textContent = e.target.value;
    });
    document.getElementById('s5-badge')?.addEventListener('input', (e) => {
      store.updateActiveProject((p) => { if (p.package?.thumbnailConcept) p.package.thumbnailConcept.badge = e.target.value; });
      const el = root.querySelector('.thumb-canvas-badge');
      if (el) el.textContent = e.target.value;
    });
    root.querySelectorAll('.s5-bg').forEach((b) => {
      b.addEventListener('click', () => { thumbBg = b.dataset.bg; render(); });
    });
    document.getElementById('s5-back')?.addEventListener('click', () => setStage(4));
    document.getElementById('s5-next')?.addEventListener('click', () => setStage(6));

    // Step 6 -> Step 7
    root.querySelectorAll('[data-alang]').forEach((b) => {
      b.addEventListener('click', () => { adaptTargetLang = b.dataset.alang; render(); });
    });
    document.getElementById('s6-adapt')?.addEventListener('click', () => {
      const srcScript = Object.values(proj.package?.scriptSections || {}).join('\n\n') || proj.idea.topic;
      runAction(async () => {
        loadingMsg = `Adapting naturally into ${adaptTargetLang}...`;
        render();
        const res = await API.adapt({ creatorVoice: store.get().creatorVoice, sourceLanguage: proj.idea.language, targetLanguage: adaptTargetLang, content: srcScript });
        loadingMsg = '';
        store.updateActiveProject((p) => {
          p.adaptations = p.adaptations || {};
          p.adaptations[adaptTargetLang] = res.data;
        });
        UI.toast(`Adapted to ${adaptTargetLang}`, 'success');
        render();
      });
    });
    document.getElementById('s6-adapt-ta')?.addEventListener('input', (e) => {
      store.updateActiveProject((p) => {
        p.adaptations = p.adaptations || {};
        p.adaptations[adaptTargetLang] = p.adaptations[adaptTargetLang] || { culturalNotes: [] };
        p.adaptations[adaptTargetLang].adaptedText = e.target.value;
      });
    });
    document.getElementById('s6-back')?.addEventListener('click', () => setStage(5));
    document.getElementById('s6-next')?.addEventListener('click', () => setStage(7));

    // Step 7 -> Save Project
    document.getElementById('s7-back')?.addEventListener('click', () => setStage(6));
    document.getElementById('s7-copy')?.addEventListener('click', () => {
      const pkg = proj.package || {};
      UI.copyText(`# ${proj.selectedTitle}\n\n${Object.values(pkg.scriptSections || {}).join('\n\n')}\n\n${pkg.description || ''}`);
    });
    document.getElementById('s7-export')?.addEventListener('click', () => {
      const pkg = proj.package || {};
      const out = `# ${proj.selectedTitle}\n\n${Object.values(pkg.scriptSections || {}).join('\n\n')}\n\n---\n${pkg.description || ''}`;
      const blob = new Blob([out], { type: 'text/markdown;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'staycut-video-project.md';
      a.click();
      UI.toast('Exported staycut-video-project.md', 'success');
    });
    document.getElementById('s7-save')?.addEventListener('click', () => {
      store.updateActiveProject((p) => {
        p.status = 'Approved';
        p.versions = p.versions || [];
        p.versions.unshift({
          id: 'ver-' + Date.now(),
          label: `v${p.versions.length + 1} · ${p.idea.language} Project`,
          timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
          title: p.selectedTitle
        });
      });
      store.update((s) => {
        const exists = s.calendar.some((c) => c.title === proj.selectedTitle);
        if (!exists) {
          s.calendar.push({
            id: 'cal-' + Date.now(),
            date: new Date().toISOString().slice(0, 10),
            title: proj.selectedTitle,
            language: proj.idea.language,
            status: 'Ready'
          });
        }
      });
      UI.toast('Video project saved to My Projects & Calendar!', 'success');
      window.StayCutNav.navigate('projects');
    });
  }

  render();
};
