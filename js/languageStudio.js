/* ==========================================================================
   StayCut — Language Studio (Natural Regional Cultural Adaptation)
   ========================================================================== */

window.StayCutViews = window.StayCutViews || {};

window.StayCutViews['language-studio'] = function () {
  const UI = window.StayCutUI;
  const store = window.StayCutStore;
  const API = window.StayCutAPI;
  const root = document.getElementById('app-content');

  let busy = false;

  async function adaptFull(ls) {
    busy = true;
    render();
    try {
      const res = await API.adapt({
        creatorVoice: store.get().creatorVoice,
        sourceLanguage: ls.sourceLanguage,
        targetLanguage: ls.targetLanguage,
        content: ls.sourceText
      });
      store.update((s) => {
        s.languageStudio.adaptedText = res.data.adaptedText;
        s.languageStudio.culturalNotes = res.data.culturalNotes || [];
      });
      UI.toast(`Naturally adapted to ${ls.targetLanguage}`, 'success');
    } catch (e) {
      UI.toast(e.message, 'warning');
    } finally {
      busy = false;
      render();
    }
  }

  async function adaptParagraph(idx) {
    const ls = store.get().languageStudio;
    const paras = ls.sourceText.split(/\n\s*\n/).filter(Boolean);
    const para = paras[idx];
    if (!para) return;
    try {
      const res = await API.adapt({
        creatorVoice: store.get().creatorVoice,
        sourceLanguage: ls.sourceLanguage,
        targetLanguage: ls.targetLanguage,
        content: para,
        paragraphIndex: idx
      });
      const outParas = (ls.adaptedText || '').split(/\n\s*\n/);
      outParas[idx] = res.data.adaptedText;
      store.update((s) => {
        s.languageStudio.adaptedText = outParas.join('\n\n');
        s.languageStudio.culturalNotes = res.data.culturalNotes || [];
      });
      UI.toast(`Regenerated paragraph ${idx + 1}`, 'success');
      render();
    } catch (e) {
      UI.toast(e.message, 'warning');
    }
  }

  function render() {
    const st = store.get();
    const ls = st.languageStudio;
    const voice = st.creatorVoice;
    const paras = (ls.sourceText || '').split(/\n\s*\n/).filter(Boolean);

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h2 class="page-title">Language Studio</h2>
          <p class="page-subtitle">Cultural adaptation preserving idioms, humour, and Creator Voice — not literal machine translation.</p>
        </div>
        <div class="page-actions">
          <button class="btn btn-secondary btn-sm" id="ls-load-proj"><i data-lucide="folder-open"></i> Load Active Project Script</button>
          <button class="btn btn-primary btn-sm" id="ls-adapt-all" ${busy ? 'disabled' : ''}>
            <i data-lucide="languages"></i> ${busy ? 'Adapting...' : 'Adapt Full Document'}
          </button>
        </div>
      </div>

      ${UI.engineBanner('Language Intelligence adapts Marathi, Hindi, and English naturally using your Creator Voice profile.')}

      <div class="card mb-4">
        <div class="flex wrap items-center justify-between gap-3">
          <div class="flex wrap items-center gap-3">
            <div class="field" style="min-width:150px;">
              <label class="field-label">Source Language</label>
              <select id="ls-src-lang" class="select">
                ${['Marathi', 'Hindi', 'English'].map((l) => `<option value="${l}" ${ls.sourceLanguage === l ? 'selected' : ''}>${l}</option>`).join('')}
              </select>
            </div>
            <span class="text-muted" style="margin-top:18px;">→</span>
            <div class="field" style="min-width:150px;">
              <label class="field-label">Target Language</label>
              <select id="ls-tgt-lang" class="select">
                ${['Hindi', 'English', 'Marathi'].map((l) => `<option value="${l}" ${ls.targetLanguage === l ? 'selected' : ''}>${l}</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="flex wrap gap-2">
            <span class="badge badge-accent">Tone: ${UI.escapeHtml(voice.formality)}</span>
            <span class="badge badge-blue">Expressions: Regional Idioms On</span>
          </div>
        </div>
      </div>

      <div class="grid grid-2 mb-4">
        <div class="card">
          <div class="card-header">
            <div class="card-title">Source Script (${UI.escapeHtml(ls.sourceLanguage)})</div>
            <button class="btn btn-ghost btn-xs" id="ls-copy-src"><i data-lucide="copy"></i> Copy</button>
          </div>
          <textarea id="ls-src-ta" class="textarea" rows="12">${UI.escapeHtml(ls.sourceText)}</textarea>
        </div>

        <div class="card">
          <div class="card-header">
            <div class="card-title">Adapted Output (${UI.escapeHtml(ls.targetLanguage)})</div>
            <div class="flex gap-2">
              <button class="btn btn-ghost btn-xs" id="ls-copy-tgt"><i data-lucide="copy"></i> Copy</button>
              <button class="btn btn-secondary btn-xs" id="ls-save-lib">Save to Library</button>
            </div>
          </div>
          <textarea id="ls-tgt-ta" class="textarea" rows="12">${UI.escapeHtml(ls.adaptedText)}</textarea>
        </div>
      </div>

      <div class="grid grid-2">
        <div class="card">
          <div class="card-title mb-2">Paragraph-Level Regeneration</div>
          <p class="text-xs text-secondary mb-3">Re-adapt individual paragraphs without touching the rest of your document.</p>
          <div class="flex-col gap-2">
            ${paras.map((p, idx) => `
              <div class="flex items-center justify-between gap-2" style="padding:9px 12px;background:var(--bg-surface-2);border-radius:var(--radius-sm);">
                <span class="text-xs text-secondary" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;">P${idx + 1}: ${UI.escapeHtml(p)}</span>
                <button class="btn btn-secondary btn-xs ls-para-btn" data-idx="${idx}"><i data-lucide="refresh-cw"></i> Adapt P${idx + 1}</button>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="card">
          <div class="card-title mb-2">Cultural &amp; Tone Adaptation Notes</div>
          <p class="text-xs text-secondary mb-3">Why StayCut adapted phrases this way instead of translating literally:</p>
          <ul class="text-sm text-secondary" style="padding-left:18px;line-height:1.7;">
            ${(ls.culturalNotes || []).map((n) => `<li>${UI.escapeHtml(n)}</li>`).join('')}
          </ul>
        </div>
      </div>
    `;
    UI.renderIcons();

    document.getElementById('ls-src-lang')?.addEventListener('change', (e) => {
      store.update((s) => { s.languageStudio.sourceLanguage = e.target.value; });
    });
    document.getElementById('ls-tgt-lang')?.addEventListener('change', (e) => {
      store.update((s) => { s.languageStudio.targetLanguage = e.target.value; });
      adaptFull(store.get().languageStudio);
    });
    document.getElementById('ls-src-ta')?.addEventListener('input', (e) => {
      store.update((s) => { s.languageStudio.sourceText = e.target.value; });
    });
    document.getElementById('ls-tgt-ta')?.addEventListener('input', (e) => {
      store.update((s) => { s.languageStudio.adaptedText = e.target.value; });
    });
    document.getElementById('ls-adapt-all')?.addEventListener('click', () => adaptFull(store.get().languageStudio));
    document.getElementById('ls-load-proj')?.addEventListener('click', () => {
      const p = store.getActiveProject();
      const txt = Object.values(p.package?.scriptSections || {}).join('\n\n');
      if (!txt) return UI.toast('Active project has no generated script yet', 'warning');
      store.update((s) => {
        s.languageStudio.sourceLanguage = p.idea.language;
        s.languageStudio.sourceText = txt;
      });
      UI.toast(`Loaded script from "${p.selectedTitle || p.idea.topic}"`, 'success');
      render();
    });
    document.getElementById('ls-copy-src')?.addEventListener('click', () => UI.copyText(store.get().languageStudio.sourceText));
    document.getElementById('ls-copy-tgt')?.addEventListener('click', () => UI.copyText(store.get().languageStudio.adaptedText));
    document.getElementById('ls-save-lib')?.addEventListener('click', () => {
      const curr = store.get().languageStudio;
      store.addToLibrary({
        type: 'Script',
        language: curr.targetLanguage,
        title: `Adapted Script (${curr.sourceLanguage} → ${curr.targetLanguage})`,
        content: curr.adaptedText
      });
      UI.toast('Saved adapted script to Content Library', 'success');
    });
    root.querySelectorAll('.ls-para-btn').forEach((b) => {
      b.addEventListener('click', () => adaptParagraph(Number(b.dataset.idx)));
    });
  }

  render();
};
