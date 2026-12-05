/* ==========================================================================
   StayCut — Content Research Workspace
   ========================================================================== */

window.StayCutViews = window.StayCutViews || {};

window.StayCutViews.contentResearch = function () {
  const UI = window.StayCutUI;
  const D = window.StayCutData;
  const store = window.StayCutStore;
  const root = document.getElementById('app-content');

  let query = '';
  let cat = 'All';
  let activeTab = 'discover';

  function render() {
    const savedIds = store.get().savedTopics || [];
    const list = D.researchTopics.filter((t) => {
      const matchesCat = cat === 'All' || t.category === cat;
      const matchesTab = activeTab === 'discover' || savedIds.includes(t.id);
      const q = query.trim().toLowerCase();
      const matchesQ = !q || t.topic.toLowerCase().includes(q) || t.angle.toLowerCase().includes(q);
      return matchesCat && matchesTab && matchesQ;
    });

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h2 class="page-title">Content Research</h2>
          <p class="page-subtitle">Discover high-relevance topics, audience questions, and series opportunities before scripting.</p>
        </div>
        <div class="page-actions">
          <div class="tabs">
            <button class="tab-btn ${activeTab === 'discover' ? 'active' : ''}" id="res-tab-discover">Topic Discovery</button>
            <button class="tab-btn ${activeTab === 'saved' ? 'active' : ''}" id="res-tab-saved">Saved Collections (${savedIds.length})</button>
          </div>
        </div>
      </div>

      ${UI.demoBanner('Research topics and audience questions are curated sample datasets for Aarav Creates.')}

      <div class="card mb-4">
        <div class="flex wrap items-center gap-3">
          <div style="flex:1;min-width:220px;">
            <input id="res-search" class="input" placeholder="Search topics, angles, or audience questions..." value="${UI.escapeHtml(query)}" />
          </div>
          <select id="res-cat" class="select" style="width:auto;">
            <option value="All" ${cat === 'All' ? 'selected' : ''}>All Categories</option>
            <option value="AI Workflows" ${cat === 'AI Workflows' ? 'selected' : ''}>AI Workflows</option>
            <option value="Productivity" ${cat === 'Productivity' ? 'selected' : ''}>Productivity</option>
            <option value="Creator Economy" ${cat === 'Creator Economy' ? 'selected' : ''}>Creator Economy</option>
          </select>
        </div>
      </div>

      ${list.length === 0 ? `
        <div class="empty-state">
          <div class="empty-state-icon"><i data-lucide="compass"></i></div>
          <div class="empty-state-title">No matching research topics</div>
          <div class="empty-state-desc">Try clearing your search filter or saving topics from Topic Discovery.</div>
          <button class="btn btn-secondary btn-sm" id="res-reset-filter">Reset Filters</button>
        </div>
      ` : `
        <div class="grid grid-2 mb-4">
          ${list.map((t) => {
            const isSaved = savedIds.includes(t.id);
            return `
              <div class="card card-hover flex-col justify-between">
                <div>
                  <div class="flex items-center justify-between gap-2 mb-2">
                    <div class="flex gap-2">
                      <span class="badge badge-blue">${UI.escapeHtml(t.category)}</span>
                      <span class="badge ${t.relevance === 'High' ? 'badge-accent' : 'badge-neutral'}">${t.relevance} Relevance</span>
                    </div>
                    <button class="btn btn-ghost btn-xs res-save-btn" data-id="${t.id}">
                      <i data-lucide="${isSaved ? 'bookmark-check' : 'bookmark'}"></i> ${isSaved ? 'Saved' : 'Save'}
                    </button>
                  </div>
                  <h3 class="fw-600 mb-2" style="font-size:15px;">${UI.escapeHtml(t.topic)}</h3>
                  <p class="text-sm text-secondary mb-3">${UI.escapeHtml(t.angle)}</p>

                  <div class="text-xs text-muted fw-600 mb-1">RELATED VIDEO IDEAS</div>
                  <ul class="text-xs text-secondary mb-3" style="padding-left:16px;">
                    ${t.ideas.map((i) => `<li style="margin-bottom:3px;">${UI.escapeHtml(i)}</li>`).join('')}
                  </ul>

                  <div class="text-xs text-muted fw-600 mb-1">QUESTIONS WORTH ANSWERING</div>
                  <ul class="text-xs text-secondary mb-3" style="padding-left:16px;">
                    ${t.questions.map((q) => `<li style="margin-bottom:3px;">${UI.escapeHtml(q)}</li>`).join('')}
                  </ul>
                </div>

                <div class="flex wrap gap-2 pt-2" style="border-top:1px solid var(--border-subtle);padding-top:12px;">
                  <button class="btn btn-primary btn-xs res-to-studio" data-topic="${UI.escapeHtml(t.topic)}"><i data-lucide="wand-2"></i> Generate Titles</button>
                  <button class="btn btn-secondary btn-xs res-to-planner" data-id="${t.id}"><i data-lucide="plus"></i> Send to Planner</button>
                  <button class="btn btn-ghost btn-xs res-to-lib" data-id="${t.id}">Save Note to Library</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `}
    `;

    UI.renderIcons();

    document.getElementById('res-tab-discover')?.addEventListener('click', () => { activeTab = 'discover'; render(); });
    document.getElementById('res-tab-saved')?.addEventListener('click', () => { activeTab = 'saved'; render(); });
    document.getElementById('res-search')?.addEventListener('input', (e) => { query = e.target.value; render(); });
    document.getElementById('res-cat')?.addEventListener('change', (e) => { cat = e.target.value; render(); });
    document.getElementById('res-reset-filter')?.addEventListener('click', () => { query = ''; cat = 'All'; activeTab = 'discover'; render(); });

    root.querySelectorAll('.res-save-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        store.update((s) => {
          if (s.savedTopics.includes(id)) s.savedTopics = s.savedTopics.filter((x) => x !== id);
          else s.savedTopics.push(id);
        });
        UI.toast('Updated research collection', 'success');
        render();
      });
    });

    root.querySelectorAll('.res-to-studio').forEach((btn) => {
      btn.addEventListener('click', () => {
        sessionStorage.setItem('staycut_prefill_topic', btn.dataset.topic);
        window.StayCutNav.navigate('ai-studio', { studioTab: 'titles' });
      });
    });

    root.querySelectorAll('.res-to-planner').forEach((btn) => {
      btn.addEventListener('click', () => {
        const t = D.researchTopics.find((x) => x.id === btn.dataset.id);
        if (!t) return;
        store.addKanbanTask({ title: t.ideas[0] || t.topic, category: t.category, stage: 'Research', notes: t.angle });
        UI.toast(`Added "${t.ideas[0] || t.topic}" to Planner`, 'success');
      });
    });

    root.querySelectorAll('.res-to-lib').forEach((btn) => {
      btn.addEventListener('click', () => {
        const t = D.researchTopics.find((x) => x.id === btn.dataset.id);
        if (!t) return;
        store.addToLibrary({
          type: 'Research',
          title: t.topic,
          category: t.category,
          content: `${t.angle}\n\nQuestions:\n- ${t.questions.join('\n- ')}`
        });
        UI.toast('Saved research note to Content Library', 'success');
      });
    });
  }

  render();
};
