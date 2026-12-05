/* ==========================================================================
   StayCut — Content Library & Brand Voice
   ========================================================================== */

window.StayCutViews = window.StayCutViews || {};

(function () {
  const UI = () => window.StayCutUI;
  const store = () => window.StayCutStore;
  const D = () => window.StayCutData;

  /* ========================================================================
     Content Library
     ======================================================================== */
  window.StayCutViews.contentLibrary = function () {
    const ui = UI();
    const root = document.getElementById('app-content');
    let query = '';
    let typeFilter = 'All';
    let onlyFav = false;
    let sortBy = 'newest';

    function openItemModal(item = null) {
      const isEdit = Boolean(item);
      const it = item || { type: 'Idea', title: '', category: 'AI Workflows', language: 'English', content: '' };
      ui.openModal({
        title: isEdit ? 'Edit Library Asset' : 'New Library Asset',
        large: true,
        body: `
          <div class="grid grid-3">
            <div class="field">
              <label class="field-label">Type</label>
              <select id="lb-type" class="select">
                ${['Idea', 'Title', 'Hook', 'Script', 'Research', 'Thumbnail', 'Draft'].map((t) => `<option ${t === it.type ? 'selected' : ''}>${t}</option>`).join('')}
              </select>
            </div>
            <div class="field">
              <label class="field-label">Language</label>
              <select id="lb-lang" class="select">
                ${['English', 'Hindi', 'Marathi'].map((l) => `<option ${l === it.language ? 'selected' : ''}>${l}</option>`).join('')}
              </select>
            </div>
            <div class="field">
              <label class="field-label">Category</label>
              <input id="lb-cat" class="input" value="${ui.escapeHtml(it.category)}" />
            </div>
          </div>
          <div class="field"><label class="field-label">Title</label><input id="lb-title" class="input" value="${ui.escapeHtml(it.title)}" /></div>
          <div class="field"><label class="field-label">Content / Notes</label><textarea id="lb-content" class="textarea" rows="6">${ui.escapeHtml(it.content)}</textarea></div>
        `,
        footer: `
          <button class="btn btn-secondary btn-sm" id="lb-cancel">Cancel</button>
          <button class="btn btn-primary btn-sm" id="lb-save">${isEdit ? 'Save Changes' : 'Save Asset'}</button>
        `,
        onMount(modal) {
          modal.querySelector('#lb-cancel').onclick = ui.closeModal;
          modal.querySelector('#lb-save').onclick = () => {
            const title = modal.querySelector('#lb-title').value.trim();
            if (!title) return ui.toast('Title is required', 'warning');
            const payload = {
              type: modal.querySelector('#lb-type').value,
              language: modal.querySelector('#lb-lang').value,
              category: modal.querySelector('#lb-cat').value.trim() || 'AI Workflows',
              title,
              content: modal.querySelector('#lb-content').value
            };
            if (isEdit) {
              store().update((s) => {
                const idx = s.library.findIndex((x) => x.id === it.id);
                if (idx >= 0) s.library[idx] = { ...s.library[idx], ...payload };
              });
              ui.toast('Updated library asset', 'success');
            } else {
              store().addToLibrary(payload);
              ui.toast('Added to Content Library', 'success');
            }
            ui.closeModal();
            render();
          };
        }
      });
    }

    function render() {
      let items = [...store().get().library];
      if (typeFilter !== 'All') items = items.filter((i) => i.type === typeFilter);
      if (onlyFav) items = items.filter((i) => i.favorite);
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        items = items.filter((i) => i.title.toLowerCase().includes(q) || i.content.toLowerCase().includes(q));
      }
      if (sortBy === 'alpha') items.sort((a, b) => a.title.localeCompare(b.title));
      else items.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));

      root.innerHTML = `
        <div class="page-header">
          <div>
            <h2 class="page-title">Content Library</h2>
            <p class="page-subtitle">All saved ideas, titles, hooks, scripts, thumbnails, and research — persisted in your browser.</p>
          </div>
          <div class="page-actions">
            <button class="btn btn-primary btn-sm" id="lb-new-btn"><i data-lucide="plus"></i> New Asset</button>
          </div>
        </div>

        <div class="card mb-4">
          <div class="flex wrap items-center gap-3">
            <input id="lb-search" class="input" style="flex:1;min-width:200px;" placeholder="Search saved titles, hooks, scripts..." value="${ui.escapeHtml(query)}" />
            <select id="lb-type-filter" class="select" style="width:auto;">
              ${['All', 'Idea', 'Title', 'Hook', 'Script', 'Research', 'Thumbnail', 'Draft'].map((t) => `<option ${t === typeFilter ? 'selected' : ''}>${t}</option>`).join('')}
            </select>
            <select id="lb-sort" class="select" style="width:auto;">
              <option value="newest" ${sortBy === 'newest' ? 'selected' : ''}>Newest</option>
              <option value="alpha" ${sortBy === 'alpha' ? 'selected' : ''}>Title A–Z</option>
            </select>
            <button class="btn ${onlyFav ? 'btn-primary' : 'btn-secondary'} btn-sm" id="lb-fav-filter"><i data-lucide="star"></i> Favourites</button>
          </div>
        </div>

        ${items.length === 0 ? `
          <div class="empty-state">
            <div class="empty-state-icon"><i data-lucide="folder-archive"></i></div>
            <div class="empty-state-title">No assets match your filter</div>
            <div class="empty-state-desc">Create a new asset or save titles, hooks, and scripts from AI Studio.</div>
            <button class="btn btn-secondary btn-sm" id="lb-clear-btn">Clear Filters</button>
          </div>
        ` : `
          <div class="grid grid-2">
            ${items.map((it) => `
              <div class="card card-hover flex-col justify-between">
                <div>
                  <div class="flex items-center justify-between gap-2 mb-2">
                    <div class="flex gap-2">
                      <span class="badge badge-accent">${ui.escapeHtml(it.type)}</span>
                      <span class="badge badge-neutral">${ui.escapeHtml(it.language || 'English')}</span>
                      <span class="badge badge-blue">${ui.escapeHtml(it.category || 'General')}</span>
                    </div>
                    <button class="icon-btn lb-fav-btn" data-id="${it.id}" title="Favourite">
                      <i data-lucide="star" style="${it.favorite ? 'color:#fbbf24;fill:#fbbf24;' : ''}"></i>
                    </button>
                  </div>
                  <h3 class="fw-600 mb-2" style="font-size:14.5px;">${ui.escapeHtml(it.title)}</h3>
                  <p class="text-xs text-secondary" style="white-space:pre-line;line-height:1.55;">${ui.escapeHtml(it.content)}</p>
                </div>
                <div class="flex items-center justify-between mt-3" style="border-top:1px solid var(--border-subtle);padding-top:10px;">
                  <span class="text-xs text-muted tnum">${ui.escapeHtml(it.createdAt || '')}</span>
                  <div class="flex gap-2">
                    <button class="btn btn-ghost btn-xs lb-copy-btn" data-id="${it.id}">Copy</button>
                    <button class="btn btn-secondary btn-xs lb-edit-btn" data-id="${it.id}">Edit</button>
                    <button class="btn btn-danger btn-xs lb-del-btn" data-id="${it.id}">Delete</button>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        `}
      `;
      ui.renderIcons();

      document.getElementById('lb-new-btn')?.addEventListener('click', () => openItemModal());
      document.getElementById('lb-search')?.addEventListener('input', (e) => { query = e.target.value; render(); });
      document.getElementById('lb-type-filter')?.addEventListener('change', (e) => { typeFilter = e.target.value; render(); });
      document.getElementById('lb-sort')?.addEventListener('change', (e) => { sortBy = e.target.value; render(); });
      document.getElementById('lb-fav-filter')?.addEventListener('click', () => { onlyFav = !onlyFav; render(); });
      document.getElementById('lb-clear-btn')?.addEventListener('click', () => { query = ''; typeFilter = 'All'; onlyFav = false; render(); });

      root.querySelectorAll('.lb-fav-btn').forEach((b) => {
        b.addEventListener('click', () => {
          store().update((s) => {
            const it = s.library.find((x) => x.id === b.dataset.id);
            if (it) it.favorite = !it.favorite;
          });
          render();
        });
      });

      root.querySelectorAll('.lb-copy-btn').forEach((b) => {
        b.addEventListener('click', () => {
          const it = store().get().library.find((x) => x.id === b.dataset.id);
          if (it) ui.copyText(`${it.title}\n\n${it.content}`);
        });
      });

      root.querySelectorAll('.lb-edit-btn').forEach((b) => {
        b.addEventListener('click', () => {
          const it = store().get().library.find((x) => x.id === b.dataset.id);
          if (it) openItemModal(it);
        });
      });

      root.querySelectorAll('.lb-del-btn').forEach((b) => {
        b.addEventListener('click', () => {
          ui.confirmDialog({
            title: 'Delete Library Asset',
            message: 'Remove this saved item from your Content Library?',
            confirmText: 'Delete',
            danger: true,
            onConfirm() {
              store().update((s) => { s.library = s.library.filter((x) => x.id !== b.dataset.id); });
              ui.toast('Deleted asset', 'info');
              render();
            }
          });
        });
      });
    }
    render();
  };

  /* ========================================================================
     Brand Voice
     ======================================================================== */
  window.StayCutViews.brandVoice = function () {
    const ui = UI();
    const presets = D().brandVoicePresets;
    const root = document.getElementById('app-content');

    function render() {
      const bv = store().get().brandVoice;
      root.innerHTML = `
        <div class="page-header">
          <div>
            <h2 class="page-title">Brand Voice</h2>
            <p class="page-subtitle">Define your tone, vocabulary, and storytelling rules so generated output sounds authentically like you.</p>
          </div>
          <div class="page-actions">
            <button class="btn btn-primary btn-sm" id="bv-save-btn"><i data-lucide="check"></i> Save Voice Profile</button>
          </div>
        </div>

        <div class="grid grid-3 mb-4">
          ${presets.map((p) => `
            <div class="card card-hover" style="${bv.name === p.name ? 'border-color:var(--accent-primary);' : ''}">
              <div class="flex items-center justify-between mb-2">
                <span class="fw-600 text-sm">${ui.escapeHtml(p.name)}</span>
                ${bv.name === p.name ? '<span class="badge badge-accent">Active</span>' : ''}
              </div>
              <p class="text-xs text-secondary mb-3">${ui.escapeHtml(p.tone)} · ${ui.escapeHtml(p.language)}</p>
              <button class="btn btn-secondary btn-xs bv-preset-btn" data-id="${p.id}">Apply Preset</button>
            </div>
          `).join('')}
        </div>

        <div class="grid grid-2">
          <div class="card flex-col gap-3">
            <div class="card-title">Voice Configuration</div>
            <div class="field"><label class="field-label">Profile Name</label><input id="bv-name" class="input" value="${ui.escapeHtml(bv.name)}" /></div>
            <div class="grid grid-2">
              <div class="field"><label class="field-label">Channel Tone</label><input id="bv-tone" class="input" value="${ui.escapeHtml(bv.tone)}" /></div>
              <div class="field"><label class="field-label">Preferred Language</label><input id="bv-lang" class="input" value="${ui.escapeHtml(bv.language)}" /></div>
            </div>
            <div class="field"><label class="field-label">Writing Style</label><input id="bv-style" class="input" value="${ui.escapeHtml(bv.style)}" /></div>
            <div class="field"><label class="field-label">Target Audience</label><input id="bv-aud" class="input" value="${ui.escapeHtml(bv.audience)}" /></div>
            <div class="field"><label class="field-label">Preferred Vocabulary</label><input id="bv-vocab" class="input" value="${ui.escapeHtml(bv.vocab)}" /></div>
            <div class="field"><label class="field-label">Words &amp; Clichés to Avoid</label><input id="bv-avoid" class="input" value="${ui.escapeHtml(bv.avoid)}" /></div>
            <div class="field"><label class="field-label">Storytelling Arc</label><input id="bv-story" class="input" value="${ui.escapeHtml(bv.storytelling)}" /></div>
          </div>

          <div class="card flex-col gap-3">
            <div class="card-title">How This Shapes StayCut Output</div>
            <p class="text-xs text-secondary">Live simulation showing how your Brand Voice filters generic AI phrasing:</p>
            <div style="padding:12px;background:var(--bg-surface-2);border-radius:var(--radius-sm);">
              <div class="text-xs text-muted mb-1">WITHOUT BRAND VOICE</div>
              <div class="text-sm text-secondary">"Hey guys! Today's insane AI hack will blow your mind and make you viral overnight!"</div>
            </div>
            <div style="padding:12px;background:rgba(124,92,255,0.08);border:1px solid rgba(124,92,255,0.28);border-radius:var(--radius-sm);">
              <div class="text-xs fw-600 mb-1" style="color:#a78bfa;">WITH ${ui.escapeHtml(bv.name.toUpperCase())}</div>
              <div class="text-sm">"I tested this workflow for 7 days on an 8GB laptop — here are the exact numbers, honest trade-offs, and how you can replicate it."</div>
            </div>
            <div class="text-xs text-muted mt-2">
              <strong>Filtered out:</strong> ${ui.escapeHtml(bv.avoid)}
            </div>
          </div>
        </div>
      `;
      ui.renderIcons();

      root.querySelectorAll('.bv-preset-btn').forEach((b) => {
        b.addEventListener('click', () => {
          const p = presets.find((x) => x.id === b.dataset.id);
          if (!p) return;
          store().set({ brandVoice: structuredClone(p) });
          ui.toast(`Applied "${p.name}" preset`, 'success');
          render();
        });
      });

      document.getElementById('bv-save-btn')?.addEventListener('click', () => {
        store().set({
          brandVoice: {
            id: 'custom',
            name: document.getElementById('bv-name').value.trim() || 'Custom Voice',
            tone: document.getElementById('bv-tone').value.trim(),
            language: document.getElementById('bv-lang').value.trim(),
            style: document.getElementById('bv-style').value.trim(),
            audience: document.getElementById('bv-aud').value.trim(),
            vocab: document.getElementById('bv-vocab').value.trim(),
            avoid: document.getElementById('bv-avoid').value.trim(),
            storytelling: document.getElementById('bv-story').value.trim()
          }
        });
        ui.toast('Brand Voice saved', 'success');
        render();
      });
    }
    render();
  };
})();
