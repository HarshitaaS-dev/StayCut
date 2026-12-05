/* ==========================================================================
   StayCut — Creation Engine (7-Stage Connected Orchestration Pipeline)
   IDEA -> DIRECTION -> TITLE -> PACKAGE -> ADAPTATION -> REVIEW -> SAVE
   ========================================================================== */

window.StayCutViews = window.StayCutViews || {};

window.StayCutViews.create = function () {
  const UI = window.StayCutUI;
  const store = window.StayCutStore;
  const API = window.StayCutAPI;
  const root = document.getElementById('app-content');

  const STAGES = [
    { n: 1, label: 'Idea Input' },
    { n: 2, label: 'Creative Direction' },
    { n: 3, label: 'Title Selection' },
    { n: 4, label: 'Content Engine' },
    { n: 5, label: 'Language Adaptation' },
    { n: 6, label: 'Review' },
    { n: 7, label: 'Save Project' }
  ];

  let loadingMsg = '';
  let adaptTargetLang = 'Hindi';

  function getDirection(proj) {
    return (proj.directions || []).find((d) => d.id === proj.selectedDirectionId) || proj.directions?.[0] || null;
  }

  function hasStale(proj) {
    return Boolean(proj.package && proj.generatedForTitle && proj.selectedTitle && proj.generatedForTitle !== proj.selectedTitle);
  }

  function openVersionModal(proj) {
    UI.openModal({
      title: 'Project Version History',
      body: proj.versions?.length
        ? `<div class="flex-col gap-2">${proj.versions.map((v) => `
            <div style="padding:10px 12px;background:var(--bg-surface-2);border-radius:var(--radius-sm);">
              <div class="flex justify-between"><span class="fw-600 text-sm">${UI.escapeHtml(v.label)}</span><span class="text-xs text-muted tnum">${UI.escapeHtml(v.timestamp)}</span></div>
              <div class="text-xs text-secondary mt-1">Title: ${UI.escapeHtml(v.title)}</div>
            </div>
          `).join('')}</div>`
        : '<p class="text-sm text-secondary">No saved versions yet. Complete Stage 7 to snapshot a version.</p>'
    });
  }

  async function runStageAction(fn) {
    try {
      await fn();
    } catch (err) {
      loadingMsg = '';
      UI.toast('Workflow error: ' + err.message, 'warning');
      render();
    }
  }

  function render() {
    const st = store.get();
    const proj = store.getActiveProject();
    const voice = st.creatorVoice;
    const stale = hasStale(proj);
    const activeStage = proj.stage || 1;
    const dir = getDirection(proj);

    function stageStateClass(n) {
      if (n === activeStage) return 'active';
      if (n >= 4 && stale && proj.package) return 'stale';
      if (n === 1 && proj.idea.topic) return 'approved';
      if (n === 2 && proj.selectedDirectionId) return 'approved';
      if (n === 3 && proj.selectedTitle) return 'approved';
      if (n === 4 && proj.package) return 'approved';
      if (n === 5 && Object.keys(proj.adaptations || {}).length > 0) return 'approved';
      if (n === 6 && proj.status === 'Approved') return 'approved';
      if (n === 7 && proj.versions?.length > 0) return 'approved';
      return '';
    }

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h2 class="page-title">StayCut Creation Engine</h2>
          <p class="page-subtitle">One connected pipeline — every stage passes structured context forward.</p>
        </div>
        <div class="page-actions">
          <button class="btn btn-secondary btn-sm" id="wf-versions-btn"><i data-lucide="history"></i> Versions (${(proj.versions || []).length})</button>
          <button class="btn btn-secondary btn-sm" id="wf-new-proj-btn"><i data-lucide="plus"></i> Blank Idea</button>
        </div>
      </div>

      ${UI.engineBanner()}

      <!-- Connected Context Chain -->
      <div class="context-bar">
        <div class="flex wrap items-center gap-2">
          <span class="badge badge-accent">Voice: ${UI.escapeHtml(voice.name)}</span>
          <span class="text-muted">→</span>
          <span class="badge badge-neutral">Language: ${UI.escapeHtml(proj.idea.language)}</span>
          <span class="text-muted">→</span>
          <span class="text-xs"><strong>Idea:</strong> ${UI.escapeHtml(proj.idea.topic || 'Not set')}</span>
          ${proj.selectedTitle ? `<span class="text-muted">→</span><span class="text-xs"><strong>Title:</strong> ${UI.escapeHtml(proj.selectedTitle)}</span>` : ''}
        </div>
        <span class="badge ${proj.status === 'Approved' ? 'badge-success' : 'badge-blue'}">${UI.escapeHtml(proj.status)}</span>
      </div>

      <!-- 7-Stage Pipeline Rail -->
      <div class="pipeline-rail">
        ${STAGES.map((s, idx) => `
          <button class="pipe-node ${stageStateClass(s.n)}" data-stage="${s.n}">
            <span class="pipe-num">${stageStateClass(s.n) === 'approved' ? '✓' : s.n}</span>
            <span>${s.label}</span>
          </button>
          ${idx < STAGES.length - 1 ? '<span class="pipe-arrow">→</span>' : ''}
        `).join('')}
      </div>

      ${stale ? `
        <div class="stale-alert">
          <div class="flex items-center gap-2">
            <i data-lucide="alert-triangle" style="width:16px;height:16px;color:var(--warning);flex-shrink:0;"></i>
            <span><strong>Title changed:</strong> Downstream content was generated for "<em>${UI.escapeHtml(proj.generatedForTitle)}</em>". Sync unapproved outputs for your new title.</span>
          </div>
          <button class="btn btn-primary btn-xs" id="wf-sync-stale-btn"><i data-lucide="refresh-cw"></i> Sync Dependent Outputs</button>
        </div>
      ` : ''}

      ${loadingMsg ? `
        <div class="card mb-4 flex items-center gap-3">
          <i data-lucide="loader-2" class="spin" style="width:18px;height:18px;color:var(--accent-violet);"></i>
          <span class="text-sm fw-600">${UI.escapeHtml(loadingMsg)}</span>
        </div>
      ` : ''}

      <div id="wf-stage-body"></div>
    `;

    const body = document.getElementById('wf-stage-body');

    /* ----- STAGE 1: IDEA INPUT ----- */
    if (activeStage === 1) {
      body.innerHTML = `
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Stage 1 · Your Idea</div>
              <div class="card-subtitle">Describe the video idea and select your primary regional language.</div>
            </div>
            <button class="btn btn-ghost btn-xs" id="s1-load-edu">Load Marathi Education Example</button>
          </div>
          <div class="grid grid-2 mb-3">
            <div class="field">
              <label class="field-label">Topic</label>
              <input id="s1-topic" class="input" value="${UI.escapeHtml(proj.idea.topic)}" placeholder="e.g. How AI will change education in India" />
            </div>
            <div class="field">
              <label class="field-label">Desired Primary Language</label>
              <select id="s1-lang" class="select">
                <option value="Marathi" ${proj.idea.language === 'Marathi' ? 'selected' : ''}>Marathi (मराठी) — Featured</option>
                <option value="Hindi" ${proj.idea.language === 'Hindi' ? 'selected' : ''}>Hindi (हिन्दी)</option>
                <option value="English" ${proj.idea.language === 'English' ? 'selected' : ''}>English</option>
              </select>
            </div>
          </div>
          <div class="field mb-3">
            <label class="field-label">Rough Idea &amp; Key Thought</label>
            <textarea id="s1-rough" class="textarea" rows="3" placeholder="What point do you want viewers to remember?">${UI.escapeHtml(proj.idea.roughIdea)}</textarea>
          </div>
          <div class="grid grid-3 mb-4">
            <div class="field"><label class="field-label">Target Audience</label><input id="s1-aud" class="input" value="${UI.escapeHtml(proj.idea.audience)}" /></div>
            <div class="field"><label class="field-label">Platform</label><input id="s1-plat" class="input" value="${UI.escapeHtml(proj.idea.platform)}" /></div>
            <div class="field"><label class="field-label">Content Format</label><input id="s1-fmt" class="input" value="${UI.escapeHtml(proj.idea.format)}" /></div>
          </div>
          <div class="field mb-4">
            <label class="field-label">Reference Notes (Optional)</label>
            <input id="s1-ref" class="input" value="${UI.escapeHtml(proj.idea.reference)}" placeholder="Links, facts, or contrast examples..." />
          </div>
          <div class="flex justify-between items-center">
            <span class="text-xs text-muted">Next: StayCut develops creative angles in <strong>${UI.escapeHtml(proj.idea.language)}</strong>.</span>
            <button class="btn btn-primary" id="s1-next-btn">Generate Creative Directions →</button>
          </div>
        </div>
      `;
    }

    /* ----- STAGE 2: CREATIVE DIRECTION ----- */
    else if (activeStage === 2) {
      body.innerHTML = `
        <div class="card mb-4">
          <div class="card-header">
            <div>
              <div class="card-title">Stage 2 · Creative Direction (${UI.escapeHtml(proj.idea.language)})</div>
              <div class="card-subtitle">Choose the storytelling angle that anchors your titles and script.</div>
            </div>
            <button class="btn btn-secondary btn-sm" id="s2-regen-btn"><i data-lucide="refresh-cw"></i> Regenerate Directions</button>
          </div>
          ${proj.directions?.length ? `
            <div class="grid grid-3 mb-4">
              ${proj.directions.map((d) => {
                const selected = proj.selectedDirectionId === d.id;
                return `
                  <div class="card" style="cursor:pointer;border-color:${selected ? 'var(--accent-primary)' : 'var(--border-subtle)'};background:${selected ? 'var(--bg-active)' : 'var(--bg-surface-2)'};" data-dir-id="${d.id}">
                    <div class="flex justify-between items-center mb-2">
                      <span class="badge ${selected ? 'badge-accent' : 'badge-neutral'}">${selected ? 'Approved Direction' : 'Option'}</span>
                      <span class="text-xs text-muted">${UI.escapeHtml(d.approach)}</span>
                    </div>
                    <div class="fw-600 mb-2" style="font-size:15px;">${UI.escapeHtml(d.angle)}</div>
                    <p class="text-xs text-secondary mb-3">${UI.escapeHtml(d.concept)}</p>
                    <div class="text-xs" style="color:var(--accent-violet);"><strong>Hook idea:</strong> ${UI.escapeHtml(d.hook)}</div>
                  </div>
                `;
              }).join('')}
            </div>
          ` : `<p class="text-sm text-secondary mb-4">No directions generated yet for this idea.</p>`}
          <div class="flex justify-between">
            <button class="btn btn-secondary btn-sm" id="s2-back">← Idea Input</button>
            <button class="btn btn-primary" id="s2-next-btn">Generate ${UI.escapeHtml(proj.idea.language)} Titles →</button>
          </div>
        </div>
      `;
    }

    /* ----- STAGE 3: TITLE SELECTION ----- */
    else if (activeStage === 3) {
      body.innerHTML = `
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Stage 3 · Title Selection (${UI.escapeHtml(proj.idea.language)})</div>
              <div class="card-subtitle">Context: ${UI.escapeHtml(dir?.angle || proj.idea.topic)}. Selecting a title drives downstream script, description, and thumbnail.</div>
            </div>
            <button class="btn btn-secondary btn-sm" id="s3-regen-btn"><i data-lucide="refresh-cw"></i> Regenerate Titles</button>
          </div>

          <div class="grid grid-2 mb-4">
            ${(proj.titles || []).map((t) => {
              const selected = proj.selectedTitle === t.title;
              return `
                <button class="card s3-title-card" data-title="${UI.escapeHtml(t.title)}" style="text-align:left;border-color:${selected ? 'var(--accent-primary)' : 'var(--border-subtle)'};background:${selected ? 'var(--bg-active)' : 'var(--bg-surface-2)'};">
                  <div class="flex justify-between items-center mb-1">
                    <span class="badge ${selected ? 'badge-accent' : 'badge-neutral'}">${UI.escapeHtml(t.category)}</span>
                    ${selected ? '<span class="badge badge-success">Selected Title</span>' : ''}
                  </div>
                  <div class="fw-600" style="font-size:15.5px;line-height:1.4;">${UI.escapeHtml(t.title)}</div>
                </button>
              `;
            }).join('')}
          </div>

          <div class="field mb-4">
            <label class="field-label">Or Edit Selected Title Directly</label>
            <input id="s3-custom-title" class="input" value="${UI.escapeHtml(proj.selectedTitle)}" />
          </div>

          <div class="flex justify-between">
            <button class="btn btn-secondary btn-sm" id="s3-back">← Creative Direction</button>
            <button class="btn btn-primary" id="s3-next-btn">Generate Connected Content Package →</button>
          </div>
        </div>
      `;
    }

    /* ----- STAGE 4: CONNECTED CONTENT GENERATION ----- */
    else if (activeStage === 4) {
      const pkg = proj.package;
      if (!pkg) {
        body.innerHTML = `
          <div class="empty-state">
            <div class="fw-600 mb-2">Ready to generate your connected package</div>
            <p class="text-sm text-secondary mb-4">Selected Title: <strong>${UI.escapeHtml(proj.selectedTitle || proj.idea.topic)}</strong></p>
            <button class="btn btn-primary" id="s4-gen-all">Generate Content Package</button>
          </div>
        `;
      } else {
        const appr = proj.approvedFields || {};
        body.innerHTML = `
          <div class="flex justify-between items-center wrap gap-2 mb-3">
            <div class="text-sm text-secondary">All 11 outputs below are linked to <strong>"${UI.escapeHtml(proj.selectedTitle)}"</strong>. Edit inline, lock/approve, or regenerate any piece.</div>
            <button class="btn btn-secondary btn-sm" id="s4-regen-all"><i data-lucide="refresh-cw"></i> Regenerate Unapproved</button>
          </div>

          <div class="grid grid-2 mb-4">
            <!-- Full Script -->
            <div class="card">
              <div class="card-header">
                <div><div class="card-title">Full Video Script</div><div class="card-subtitle">Structured narration in ${UI.escapeHtml(proj.idea.language)}</div></div>
                <div class="flex gap-2">
                  <button class="btn ${appr.script ? 'btn-primary' : 'btn-secondary'} btn-xs s4-approve" data-field="script">${appr.script ? '✓ Approved' : 'Approve'}</button>
                  <button class="btn btn-ghost btn-xs s4-regen-one" data-field="script"><i data-lucide="refresh-cw"></i></button>
                </div>
              </div>
              <textarea id="s4-script" class="textarea" rows="9">${UI.escapeHtml(Object.values(pkg.scriptSections || {}).join('\n\n'))}</textarea>
              <button class="btn btn-ghost btn-xs mt-2" onclick="window.StayCutNav.navigate('script-studio')">Open in Script Studio →</button>
            </div>

            <!-- YouTube Description -->
            <div class="card">
              <div class="card-header">
                <div><div class="card-title">YouTube Description &amp; Chapters</div><div class="card-subtitle">SEO &amp; viewer summary</div></div>
                <div class="flex gap-2">
                  <button class="btn ${appr.description ? 'btn-primary' : 'btn-secondary'} btn-xs s4-approve" data-field="description">${appr.description ? '✓ Approved' : 'Approve'}</button>
                  <button class="btn btn-ghost btn-xs s4-regen-one" data-field="description"><i data-lucide="refresh-cw"></i></button>
                </div>
              </div>
              <textarea id="s4-desc" class="textarea" rows="9">${UI.escapeHtml(pkg.description)}</textarea>
            </div>
          </div>

          <div class="grid grid-3 mb-4">
            <!-- Hooks -->
            <div class="card">
              <div class="card-header">
                <div class="card-title">Opening Hooks</div>
                <button class="btn ${appr.hooks ? 'btn-primary' : 'btn-secondary'} btn-xs s4-approve" data-field="hooks">${appr.hooks ? '✓ Approved' : 'Approve'}</button>
              </div>
              <textarea id="s4-hooks" class="textarea" rows="5">${UI.escapeHtml((pkg.hooks || []).join('\n\n'))}</textarea>
            </div>

            <!-- Outline & Talking Points + CTA -->
            <div class="card">
              <div class="card-header"><div class="card-title">Outline, Talking Points &amp; CTA</div></div>
              <textarea id="s4-outline" class="textarea" rows="5">${UI.escapeHtml([...(pkg.outline || []), '', 'Talking Points:', ...(pkg.talkingPoints || []), '', 'CTA: ' + (pkg.cta || '')].join('\n'))}</textarea>
            </div>

            <!-- Thumbnail Concept & Tags -->
            <div class="card">
              <div class="card-header">
                <div class="card-title">Thumbnail Concept &amp; Tags</div>
                <button class="btn ${appr.thumbnailConcept ? 'btn-primary' : 'btn-secondary'} btn-xs s4-approve" data-field="thumbnailConcept">${appr.thumbnailConcept ? '✓ Approved' : 'Approve'}</button>
              </div>
              <div style="padding:10px;background:var(--bg-surface-2);border-radius:var(--radius-sm);font-size:12.5px;margin-bottom:8px;">
                <strong>Text:</strong> ${UI.escapeHtml(pkg.thumbnailConcept?.headline)} (${UI.escapeHtml(pkg.thumbnailConcept?.badge)})<br/>
                <span class="text-secondary">${UI.escapeHtml(pkg.thumbnailConcept?.visual)}</span>
              </div>
              <div class="text-xs text-muted"><strong>Tags:</strong> ${(pkg.tags || []).map((t) => `<span class="badge badge-neutral" style="margin:2px;">${UI.escapeHtml(t)}</span>`).join('')}</div>
              <button class="btn btn-ghost btn-xs mt-2" onclick="window.StayCutNav.navigate('thumbnail-studio')">Open Thumbnail Studio →</button>
            </div>
          </div>

          <div class="grid grid-3 mb-4">
            <div class="card">
              <div class="card-header">
                <div class="card-title">Shorts Ideas</div>
                <button class="btn ${appr.shorts ? 'btn-primary' : 'btn-secondary'} btn-xs s4-approve" data-field="shorts">${appr.shorts ? '✓ Approved' : 'Approve'}</button>
              </div>
              ${(pkg.shorts || []).map((sh) => `<div class="text-xs mb-2" style="padding:8px;background:var(--bg-surface-2);border-radius:var(--radius-xs);"><strong>${UI.escapeHtml(sh.title)}</strong><div class="text-secondary mt-1">${UI.escapeHtml(sh.script)}</div></div>`).join('')}
            </div>
            <div class="card">
              <div class="card-title mb-2">Community Post</div>
              <textarea id="s4-comm" class="textarea" rows="4">${UI.escapeHtml(pkg.communityPost)}</textarea>
            </div>
            <div class="card">
              <div class="card-title mb-2">Social Captions</div>
              <textarea id="s4-soc" class="textarea" rows="4">${UI.escapeHtml(pkg.socialCaptions)}</textarea>
            </div>
          </div>

          <div class="flex justify-between">
            <button class="btn btn-secondary btn-sm" id="s4-back">← Title Selection</button>
            <button class="btn btn-primary" id="s4-next-btn">Next: Adapt Across Languages →</button>
          </div>
        `;
      }
    }

    /* ----- STAGE 5: MULTILINGUAL ADAPTATION ----- */
    else if (activeStage === 5) {
      const sourceScript = Object.values(proj.package?.scriptSections || {}).join('\n\n') || proj.idea.topic;
      const adapted = proj.adaptations?.[adaptTargetLang];
      const availableTargets = ['Hindi', 'English', 'Marathi'].filter((l) => l !== proj.idea.language);
      if (!availableTargets.includes(adaptTargetLang)) adaptTargetLang = availableTargets[0];
      const currentAdapt = proj.adaptations?.[adaptTargetLang];

      body.innerHTML = `
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Stage 5 · Natural Multilingual Adaptation</div>
              <div class="card-subtitle">Adapt from <strong>${UI.escapeHtml(proj.idea.language)}</strong> while preserving idioms, warmth, humour, and Creator Voice.</div>
            </div>
            <div class="flex items-center gap-2">
              <div class="tabs">
                ${availableTargets.map((l) => `<button class="tab-btn ${adaptTargetLang === l ? 'active' : ''}" data-adapt-lang="${l}">${l === 'Hindi' ? 'हिन्दी (Hindi)' : l === 'Marathi' ? 'मराठी (Marathi)' : 'English'}</button>`).join('')}
              </div>
              <button class="btn btn-primary btn-sm" id="s5-run-adapt"><i data-lucide="languages"></i> Adapt to ${adaptTargetLang}</button>
            </div>
          </div>

          <div class="grid grid-2 mb-4">
            <div class="field">
              <label class="field-label">Source (${UI.escapeHtml(proj.idea.language)})</label>
              <textarea class="textarea" rows="10" readonly>${UI.escapeHtml(sourceScript)}</textarea>
            </div>
            <div class="field">
              <label class="field-label">Adapted (${UI.escapeHtml(adaptTargetLang)}) — Editable</label>
              <textarea id="s5-adapted-ta" class="textarea" rows="10" placeholder="Click 'Adapt to ${adaptTargetLang}' to generate natural cultural adaptation...">${UI.escapeHtml(currentAdapt?.adaptedText || '')}</textarea>
            </div>
          </div>

          ${currentAdapt?.culturalNotes?.length ? `
            <div style="padding:12px;background:var(--bg-surface-2);border-radius:var(--radius-sm);margin-bottom:16px;">
              <div class="text-xs fw-600 mb-1" style="color:var(--accent-violet);">CULTURAL ADAPTATION NOTES</div>
              <ul class="text-xs text-secondary" style="padding-left:16px;">
                ${currentAdapt.culturalNotes.map((n) => `<li>${UI.escapeHtml(n)}</li>`).join('')}
              </ul>
            </div>
          ` : ''}

          <div class="flex justify-between">
            <button class="btn btn-secondary btn-sm" id="s5-back">← Content Engine</button>
            <button class="btn btn-primary" id="s5-next-btn">Next: Final Review →</button>
          </div>
        </div>
      `;
    }

    /* ----- STAGE 6: REVIEW ----- */
    else if (activeStage === 6) {
      const pkg = proj.package || {};
      const adaptedLangs = Object.keys(proj.adaptations || {});
      body.innerHTML = `
        <div class="card mb-4">
          <div class="card-header">
            <div>
              <div class="card-title">Stage 6 · Final Content Package Review</div>
              <div class="card-subtitle">Verify your connected title, script, description, Shorts, thumbnail, and language versions.</div>
            </div>
            <div class="flex gap-2">
              <button class="btn btn-secondary btn-sm" id="s6-copy-all"><i data-lucide="copy"></i> Copy All</button>
              <button class="btn btn-secondary btn-sm" id="s6-export-md"><i data-lucide="download"></i> Export .md</button>
            </div>
          </div>

          <div class="grid grid-2 mb-3">
            <div style="padding:14px;background:var(--bg-surface-2);border-radius:var(--radius-sm);">
              <div class="text-xs text-muted">SELECTED TITLE (${UI.escapeHtml(proj.idea.language)})</div>
              <div class="fw-600 mt-1" style="font-size:16px;">${UI.escapeHtml(proj.selectedTitle)}</div>
              <div class="text-xs text-muted mt-3">THUMBNAIL CONCEPT</div>
              <div class="text-sm mt-1"><strong>${UI.escapeHtml(pkg.thumbnailConcept?.headline || '')}</strong> — ${UI.escapeHtml(pkg.thumbnailConcept?.visual || '')}</div>
            </div>
            <div style="padding:14px;background:var(--bg-surface-2);border-radius:var(--radius-sm);">
              <div class="text-xs text-muted">OPENING HOOKS &amp; SHORTS</div>
              <div class="text-xs mt-1">${UI.escapeHtml((pkg.hooks || [])[0] || '')}</div>
              <div class="text-xs text-muted mt-2">SHORTS: ${(pkg.shorts || []).length} ready · ADAPTED LANGUAGES: ${adaptedLangs.length ? adaptedLangs.join(', ') : 'None yet'}</div>
            </div>
          </div>

          <div class="grid grid-2 mb-4">
            <div style="padding:14px;background:var(--bg-surface-2);border-radius:var(--radius-sm);">
              <div class="text-xs text-muted mb-1">FULL SCRIPT (${UI.escapeHtml(proj.idea.language)})</div>
              <div class="text-xs" style="white-space:pre-line;max-height:200px;overflow-y:auto;line-height:1.65;">${UI.escapeHtml(Object.values(pkg.scriptSections || {}).join('\n\n'))}</div>
            </div>
            <div style="padding:14px;background:var(--bg-surface-2);border-radius:var(--radius-sm);">
              <div class="text-xs text-muted mb-1">YOUTUBE DESCRIPTION</div>
              <div class="text-xs" style="white-space:pre-line;max-height:200px;overflow-y:auto;line-height:1.65;">${UI.escapeHtml(pkg.description || '')}</div>
            </div>
          </div>

          <div class="flex justify-between">
            <button class="btn btn-secondary btn-sm" id="s6-back">← Language Adaptation</button>
            <button class="btn btn-primary" id="s6-next-btn">Approve &amp; Save Project →</button>
          </div>
        </div>
      `;
    }

    /* ----- STAGE 7: SAVE PROJECT ----- */
    else {
      body.innerHTML = `
        <div class="card" style="text-align:center;padding:36px 24px;">
          <span class="badge badge-success mb-3">Package Connected &amp; Ready</span>
          <h3 class="fw-600 mb-2" style="font-size:20px;">Save "${UI.escapeHtml(proj.selectedTitle || proj.idea.topic)}"</h3>
          <p class="text-sm text-secondary mb-4" style="max-width:520px;margin:0 auto 20px;">
            Saves your original idea, creative direction, selected title, script, description, Shorts, thumbnail concept, and multilingual versions together in <strong>My Projects</strong>.
          </p>
          <div class="flex justify-center gap-3 wrap" style="justify-content:center;">
            <button class="btn btn-secondary btn-sm" id="s7-back">← Back to Review</button>
            <button class="btn btn-primary" id="s7-save-btn"><i data-lucide="check"></i> Save Version Snapshot &amp; Open My Projects</button>
          </div>
        </div>
      `;
    }

    UI.renderIcons();

    /* ----- WIRE EVENTS ----- */
    root.querySelectorAll('.pipe-node').forEach((btn) => {
      btn.addEventListener('click', () => {
        store.updateActiveProject((p) => { p.stage = Number(btn.dataset.stage); });
        render();
      });
    });

    document.getElementById('wf-versions-btn')?.addEventListener('click', () => openVersionModal(proj));
    document.getElementById('wf-new-proj-btn')?.addEventListener('click', () => {
      store.createNewProject({ topic: '' });
      render();
    });

    document.getElementById('wf-sync-stale-btn')?.addEventListener('click', () => {
      runStageAction(async () => {
        loadingMsg = 'Regenerating dependent outputs for new title...';
        render();
        const res = await API.generatePackage({
          creatorVoice: store.get().creatorVoice,
          idea: proj.idea,
          selectedDirection: getDirection(proj),
          selectedTitle: proj.selectedTitle
        });
        loadingMsg = '';
        store.updateActiveProject((p) => {
          const prev = p.package || {};
          const appr = p.approvedFields || {};
          p.package = {
            ...res.data,
            description: appr.description ? prev.description : res.data.description,
            scriptSections: appr.script ? prev.scriptSections : res.data.scriptSections,
            hooks: appr.hooks ? prev.hooks : res.data.hooks,
            shorts: appr.shorts ? prev.shorts : res.data.shorts,
            thumbnailConcept: appr.thumbnailConcept ? prev.thumbnailConcept : res.data.thumbnailConcept
          };
          p.generatedForTitle = p.selectedTitle;
          p.staleFields = [];
        });
        UI.toast('Synced unapproved outputs to your new title (approved outputs preserved)', 'success');
        render();
      });
    });

    // Stage 1
    document.getElementById('s1-load-edu')?.addEventListener('click', () => {
      store.set({ activeProjectId: window.StayCutData.exampleProject.id });
      render();
    });
    const syncS1Inputs = () => {
      store.updateActiveProject((p) => {
        p.idea.topic = document.getElementById('s1-topic')?.value ?? p.idea.topic;
        p.idea.language = document.getElementById('s1-lang')?.value ?? p.idea.language;
        p.idea.roughIdea = document.getElementById('s1-rough')?.value ?? p.idea.roughIdea;
        p.idea.audience = document.getElementById('s1-aud')?.value ?? p.idea.audience;
        p.idea.platform = document.getElementById('s1-plat')?.value ?? p.idea.platform;
        p.idea.format = document.getElementById('s1-fmt')?.value ?? p.idea.format;
        p.idea.reference = document.getElementById('s1-ref')?.value ?? p.idea.reference;
      });
    };
    document.getElementById('s1-next-btn')?.addEventListener('click', () => {
      syncS1Inputs();
      const updated = store.getActiveProject();
      if (!updated.idea.topic.trim()) return UI.toast('Please enter a video topic first', 'warning');
      runStageAction(async () => {
        loadingMsg = `Developing creative directions in ${updated.idea.language}...`;
        render();
        const res = await API.directions({ creatorVoice: store.get().creatorVoice, idea: updated.idea });
        loadingMsg = '';
        store.updateActiveProject((p) => {
          p.directions = res.data;
          p.selectedDirectionId = res.data[0]?.id || null;
          p.stage = 2;
        });
        UI.toast(res.notice, 'info');
        render();
      });
    });

    // Stage 2
    root.querySelectorAll('[data-dir-id]').forEach((card) => {
      card.addEventListener('click', () => {
        store.updateActiveProject((p) => { p.selectedDirectionId = card.dataset.dirId; });
        render();
      });
    });
    document.getElementById('s2-back')?.addEventListener('click', () => { store.updateActiveProject((p) => { p.stage = 1; }); render(); });
    document.getElementById('s2-regen-btn')?.addEventListener('click', () => {
      runStageAction(async () => {
        loadingMsg = 'Regenerating creative directions...';
        render();
        const res = await API.directions({ creatorVoice: store.get().creatorVoice, idea: proj.idea });
        loadingMsg = '';
        store.updateActiveProject((p) => { p.directions = res.data; p.selectedDirectionId = res.data[0]?.id; });
        render();
      });
    });
    document.getElementById('s2-next-btn')?.addEventListener('click', () => {
      runStageAction(async () => {
        loadingMsg = `Generating ${proj.idea.language} titles for your direction...`;
        render();
        const res = await API.titles({ creatorVoice: store.get().creatorVoice, idea: proj.idea, selectedDirection: getDirection(proj) });
        loadingMsg = '';
        store.updateActiveProject((p) => {
          p.titles = res.data;
          if (!p.selectedTitle) p.selectedTitle = res.data[0]?.title || '';
          p.stage = 3;
        });
        render();
      });
    });

    // Stage 3
    root.querySelectorAll('.s3-title-card').forEach((card) => {
      card.addEventListener('click', () => {
        store.updateActiveProject((p) => { p.selectedTitle = card.dataset.title; });
        render();
      });
    });
    document.getElementById('s3-custom-title')?.addEventListener('input', (e) => {
      store.updateActiveProject((p) => { p.selectedTitle = e.target.value; });
    });
    document.getElementById('s3-back')?.addEventListener('click', () => { store.updateActiveProject((p) => { p.stage = 2; }); render(); });
    document.getElementById('s3-regen-btn')?.addEventListener('click', () => {
      runStageAction(async () => {
        loadingMsg = 'Regenerating titles...';
        render();
        const res = await API.titles({ creatorVoice: store.get().creatorVoice, idea: proj.idea, selectedDirection: getDirection(proj) });
        loadingMsg = '';
        store.updateActiveProject((p) => { p.titles = res.data; p.selectedTitle = res.data[0]?.title || p.selectedTitle; });
        render();
      });
    });
    const runGeneratePackage = () => {
      const curr = store.getActiveProject();
      if (!curr.selectedTitle.trim()) return UI.toast('Select or enter a title first', 'warning');
      runStageAction(async () => {
        loadingMsg = `Generating connected ${curr.idea.language} package for "${curr.selectedTitle}"...`;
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
          p.stage = 4;
        });
        UI.toast('Generated connected content package', 'success');
        render();
      });
    };
    document.getElementById('s3-next-btn')?.addEventListener('click', () => {
      const curr = store.getActiveProject();
      if (curr.package && curr.generatedForTitle === curr.selectedTitle) {
        store.updateActiveProject((p) => { p.stage = 4; });
        render();
      } else {
        runGeneratePackage();
      }
    });

    // Stage 4
    document.getElementById('s4-gen-all')?.addEventListener('click', runGeneratePackage);
    document.getElementById('s4-regen-all')?.addEventListener('click', () => {
      runStageAction(async () => {
        loadingMsg = 'Regenerating unapproved outputs...';
        render();
        const res = await API.generatePackage({
          creatorVoice: store.get().creatorVoice,
          idea: proj.idea,
          selectedDirection: getDirection(proj),
          selectedTitle: proj.selectedTitle
        });
        loadingMsg = '';
        store.updateActiveProject((p) => {
          const prev = p.package || {};
          const appr = p.approvedFields || {};
          p.package = {
            ...res.data,
            description: appr.description ? prev.description : res.data.description,
            scriptSections: appr.script ? prev.scriptSections : res.data.scriptSections,
            hooks: appr.hooks ? prev.hooks : res.data.hooks,
            shorts: appr.shorts ? prev.shorts : res.data.shorts,
            thumbnailConcept: appr.thumbnailConcept ? prev.thumbnailConcept : res.data.thumbnailConcept
          };
          p.generatedForTitle = p.selectedTitle;
        });
        UI.toast('Regenerated unapproved items while keeping approved ones intact', 'success');
        render();
      });
    });

    root.querySelectorAll('.s4-approve').forEach((btn) => {
      btn.addEventListener('click', () => {
        store.updateActiveProject((p) => {
          p.approvedFields = p.approvedFields || {};
          p.approvedFields[btn.dataset.field] = !p.approvedFields[btn.dataset.field];
        });
        render();
      });
    });

    root.querySelectorAll('.s4-regen-one').forEach((btn) => {
      btn.addEventListener('click', () => {
        const field = btn.dataset.field;
        runStageAction(async () => {
          loadingMsg = `Regenerating ${field}...`;
          render();
          const res = await API.generatePackage({
            creatorVoice: store.get().creatorVoice,
            idea: proj.idea,
            selectedDirection: getDirection(proj),
            selectedTitle: proj.selectedTitle,
            targetField: field
          });
          loadingMsg = '';
          store.updateActiveProject((p) => {
            if (field === 'script') p.package.scriptSections = res.data.scriptSections;
            if (field === 'description') p.package.description = res.data.description;
          });
          UI.toast(`Updated ${field}`, 'success');
          render();
        });
      });
    });

    document.getElementById('s4-desc')?.addEventListener('input', (e) => {
      store.updateActiveProject((p) => { p.package.description = e.target.value; });
    });
    document.getElementById('s4-comm')?.addEventListener('input', (e) => {
      store.updateActiveProject((p) => { p.package.communityPost = e.target.value; });
    });
    document.getElementById('s4-soc')?.addEventListener('input', (e) => {
      store.updateActiveProject((p) => { p.package.socialCaptions = e.target.value; });
    });
    document.getElementById('s4-back')?.addEventListener('click', () => { store.updateActiveProject((p) => { p.stage = 3; }); render(); });
    document.getElementById('s4-next-btn')?.addEventListener('click', () => { store.updateActiveProject((p) => { p.stage = 5; }); render(); });

    // Stage 5
    root.querySelectorAll('[data-adapt-lang]').forEach((btn) => {
      btn.addEventListener('click', () => { adaptTargetLang = btn.dataset.adaptLang; render(); });
    });
    document.getElementById('s5-run-adapt')?.addEventListener('click', () => {
      const sourceText = Object.values(proj.package?.scriptSections || {}).join('\n\n') || proj.idea.topic;
      runStageAction(async () => {
        loadingMsg = `Culturally adapting into natural ${adaptTargetLang}...`;
        render();
        const res = await API.adapt({
          creatorVoice: store.get().creatorVoice,
          sourceLanguage: proj.idea.language,
          targetLanguage: adaptTargetLang,
          content: sourceText
        });
        loadingMsg = '';
        store.updateActiveProject((p) => {
          p.adaptations = p.adaptations || {};
          p.adaptations[adaptTargetLang] = res.data;
        });
        UI.toast(`Adapted to ${adaptTargetLang}`, 'success');
        render();
      });
    });
    document.getElementById('s5-adapted-ta')?.addEventListener('input', (e) => {
      store.updateActiveProject((p) => {
        p.adaptations = p.adaptations || {};
        p.adaptations[adaptTargetLang] = p.adaptations[adaptTargetLang] || { culturalNotes: [] };
        p.adaptations[adaptTargetLang].adaptedText = e.target.value;
      });
    });
    document.getElementById('s5-back')?.addEventListener('click', () => { store.updateActiveProject((p) => { p.stage = 4; }); render(); });
    document.getElementById('s5-next-btn')?.addEventListener('click', () => { store.updateActiveProject((p) => { p.stage = 6; }); render(); });

    // Stage 6
    document.getElementById('s6-copy-all')?.addEventListener('click', () => {
      const pkg = proj.package || {};
      const out = `# ${proj.selectedTitle}\n\n## Script (${proj.idea.language})\n${Object.values(pkg.scriptSections || {}).join('\n\n')}\n\n## Description\n${pkg.description || ''}`;
      UI.copyText(out, 'Copied complete content package');
    });
    document.getElementById('s6-export-md')?.addEventListener('click', () => {
      const pkg = proj.package || {};
      const out = `# ${proj.selectedTitle}\n\nTopic: ${proj.idea.topic}\nLanguage: ${proj.idea.language}\n\n## Script\n${Object.values(pkg.scriptSections || {}).join('\n\n')}\n\n## Description\n${pkg.description || ''}`;
      const blob = new Blob([out], { type: 'text/markdown;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'staycut-package.md';
      a.click();
      UI.toast('Exported staycut-package.md', 'success');
    });
    document.getElementById('s6-back')?.addEventListener('click', () => { store.updateActiveProject((p) => { p.stage = 5; }); render(); });
    document.getElementById('s6-next-btn')?.addEventListener('click', () => {
      store.updateActiveProject((p) => { p.status = 'Approved'; p.stage = 7; });
      render();
    });

    // Stage 7
    document.getElementById('s7-back')?.addEventListener('click', () => { store.updateActiveProject((p) => { p.stage = 6; }); render(); });
    document.getElementById('s7-save-btn')?.addEventListener('click', () => {
      store.updateActiveProject((p) => {
        p.status = 'Approved';
        p.versions = p.versions || [];
        p.versions.unshift({
          id: 'ver-' + Date.now(),
          label: `v${p.versions.length + 1} · ${p.idea.language} Package`,
          timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
          title: p.selectedTitle
        });
      });
      UI.toast('Saved project & version snapshot!', 'success');
      window.StayCutNav.navigate('projects');
    });
  }

  render();
};
