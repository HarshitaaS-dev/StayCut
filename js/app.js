/* ==========================================================================
   StayCut — Application Bootstrap & Global Shell Interactions
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const UI = window.StayCutUI;
  const D = window.StayCutData;
  const store = window.StayCutStore;
  const nav = window.StayCutNav;

  // 1. Apply persisted theme & language
  const st = store.get();
  if (st.theme === 'light') {
    document.documentElement.classList.remove('dark');
    document.documentElement.classList.add('light');
  }

  const langSelect = document.getElementById('global-lang-select');
  if (langSelect) {
    langSelect.value = st.language || 'English';
    langSelect.addEventListener('change', (e) => {
      store.set({ language: e.target.value });
      UI.toast(`Generation language set to ${e.target.value}`, 'info');
      nav.navigate(store.get().activeNav);
    });
  }

  // 2. Workspace Switcher
  function syncWorkspaceUI() {
    const ws = store.getWorkspace();
    document.getElementById('ws-avatar').textContent = ws.avatar;
    document.getElementById('ws-name').textContent = ws.name;
    document.getElementById('ws-sub').textContent = `${ws.languages[0]} · Demo`;
  }
  syncWorkspaceUI();

  const wsBtn = document.getElementById('workspace-switcher-btn');
  const wsMenu = document.getElementById('workspace-dropdown');
  wsBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const isHidden = wsMenu.classList.contains('hidden');
    if (!isHidden) return wsMenu.classList.add('hidden');
    const activeId = store.get().activeWorkspaceId;
    wsMenu.innerHTML = D.workspaces.map((w) => `
      <button class="dropdown-item ws-opt" data-id="${w.id}">
        <span class="workspace-avatar" style="width:22px;height:22px;font-size:10px;">${w.avatar}</span>
        <span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${UI.escapeHtml(w.name)}</span>
        ${w.id === activeId ? '<i data-lucide="check" style="width:14px;height:14px;color:var(--accent-violet);"></i>' : ''}
      </button>
    `).join('');
    wsMenu.classList.remove('hidden');
    UI.renderIcons();
    wsMenu.querySelectorAll('.ws-opt').forEach((opt) => {
      opt.addEventListener('click', () => {
        store.set({ activeWorkspaceId: opt.dataset.id });
        syncWorkspaceUI();
        wsMenu.classList.add('hidden');
        UI.toast(`Switched to ${store.getWorkspace().name}`, 'success');
        nav.navigate(store.get().activeNav);
      });
    });
  });

  // 3. Notifications Popover
  const notifBtn = document.getElementById('notifications-btn');
  const notifPop = document.getElementById('notifications-popover');
  const notifBadge = document.getElementById('notif-badge');

  function updateNotifBadge() {
    const unread = store.get().notifications.filter((n) => n.unread).length;
    if (notifBadge) {
      notifBadge.textContent = unread;
      notifBadge.classList.toggle('hidden', unread === 0);
    }
  }
  updateNotifBadge();

  notifBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!notifPop.classList.contains('hidden')) return notifPop.classList.add('hidden');
    const list = store.get().notifications;
    notifPop.innerHTML = `
      <div class="flex items-center justify-between" style="padding:11px 14px;border-bottom:1px solid var(--border-subtle);">
        <span class="fw-600 text-sm">Notifications</span>
        <button class="btn btn-ghost btn-xs" id="notif-mark-all">Mark all read</button>
      </div>
      <div style="max-height:300px;overflow-y:auto;">
        ${list.map((n) => `
          <button class="dropdown-item notif-item" data-id="${n.id}" data-nav="${n.nav}" style="flex-direction:column;align-items:flex-start;gap:3px;padding:10px 14px;border-bottom:1px solid var(--border-subtle);">
            <div class="flex items-center justify-between" style="width:100%;">
              <span class="fw-600 text-xs" style="color:var(--text-primary);">${n.unread ? '● ' : ''}${UI.escapeHtml(n.title)}</span>
              <span class="text-xs text-muted">${n.time}</span>
            </div>
            <span class="text-xs text-secondary">${UI.escapeHtml(n.desc)}</span>
          </button>
        `).join('')}
      </div>
    `;
    notifPop.classList.remove('hidden');
    notifPop.querySelector('#notif-mark-all')?.addEventListener('click', () => {
      store.update((s) => s.notifications.forEach((n) => { n.unread = false; }));
      updateNotifBadge();
      notifPop.classList.add('hidden');
      UI.toast('All notifications marked as read', 'info');
    });
    notifPop.querySelectorAll('.notif-item').forEach((item) => {
      item.addEventListener('click', () => {
        store.update((s) => {
          const found = s.notifications.find((x) => x.id === item.dataset.id);
          if (found) found.unread = false;
        });
        updateNotifBadge();
        notifPop.classList.add('hidden');
        nav.navigate(item.dataset.nav);
      });
    });
  });

  // 4. Global Search Modal
  function openSearchModal() {
    UI.openModal({
      title: 'Search StayCut',
      large: true,
      body: `
        <input id="gs-input" class="input" placeholder="Type to search pages, videos, saved library items, or planner cards..." autofocus />
        <div id="gs-results" class="flex-col gap-2" style="max-height:340px;overflow-y:auto;"></div>
      `,
      onMount(modal) {
        const input = modal.querySelector('#gs-input');
        const resEl = modal.querySelector('#gs-results');

        function renderResults(q) {
          const query = q.trim().toLowerCase();
          const pageHits = Object.entries(nav.routes)
            .filter(([id, r]) => !query || r.title.toLowerCase().includes(query) || r.section.toLowerCase().includes(query))
            .slice(0, 6)
            .map(([id, r]) => ({ kind: 'Page', title: r.title, sub: r.section, nav: id }));

          const libHits = store.get().library
            .filter((l) => !query || l.title.toLowerCase().includes(query))
            .slice(0, 4)
            .map((l) => ({ kind: l.type, title: l.title, sub: 'Content Library', nav: 'content-library' }));

          const kanbanHits = store.get().kanban
            .filter((k) => !query || k.title.toLowerCase().includes(query))
            .slice(0, 4)
            .map((k) => ({ kind: 'Planner', title: k.title, sub: `Stage: ${k.stage}`, nav: 'content-planner' }));

          const all = [...pageHits, ...libHits, ...kanbanHits];
          resEl.innerHTML = all.length === 0
            ? `<p class="text-sm text-muted">No matches found.</p>`
            : all.map((hit) => `
              <button class="dropdown-item gs-hit" data-nav="${hit.nav}" style="justify-content:space-between;padding:9px 12px;background:var(--bg-surface-2);">
                <span class="fw-600 text-sm">${UI.escapeHtml(hit.title)}</span>
                <span class="badge badge-neutral">${UI.escapeHtml(hit.kind)} · ${UI.escapeHtml(hit.sub)}</span>
              </button>
            `).join('');

          resEl.querySelectorAll('.gs-hit').forEach((b) => {
            b.addEventListener('click', () => {
              UI.closeModal();
              nav.navigate(b.dataset.nav);
            });
          });
        }

        renderResults('');
        input.addEventListener('input', () => renderResults(input.value));
        setTimeout(() => input.focus(), 30);
      }
    });
  }

  document.getElementById('global-search-btn')?.addEventListener('click', openSearchModal);

  // 5. Quick Create Modal
  document.getElementById('quick-create-btn')?.addEventListener('click', () => {
    UI.openModal({
      title: 'Quick Create',
      body: `
        <div class="grid grid-2">
          <button class="card card-hover qc-action" data-nav="ai-studio" data-tab="titles" style="text-align:left;">
            <div class="fw-600 mb-1">Generate Titles</div>
            <div class="text-xs text-secondary">Craft curiosity or educational titles in EN / HI / MR</div>
          </button>
          <button class="card card-hover qc-action" data-nav="ai-studio" data-tab="hooks" style="text-align:left;">
            <div class="fw-600 mb-1">Generate Hooks</div>
            <div class="text-xs text-secondary">Create 5-sec and 15-sec video openings</div>
          </button>
          <button class="card card-hover qc-action" data-nav="script-studio" style="text-align:left;">
            <div class="fw-600 mb-1">Write a Script</div>
            <div class="text-xs text-secondary">Open structured script editor with word count</div>
          </button>
          <button class="card card-hover qc-action" data-nav="content-planner" style="text-align:left;">
            <div class="fw-600 mb-1">Plan Next Video</div>
            <div class="text-xs text-secondary">Add a production card to your Kanban board</div>
          </button>
        </div>
      `,
      onMount(modal) {
        modal.querySelectorAll('.qc-action').forEach((b) => {
          b.addEventListener('click', () => {
            UI.closeModal();
            nav.navigate(b.dataset.nav, { studioTab: b.dataset.tab });
          });
        });
      }
    });
  });

  // Close popovers on outside click
  document.addEventListener('click', () => {
    wsMenu?.classList.add('hidden');
    notifPop?.classList.add('hidden');
  });

  // Global keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearchModal();
    } else if (e.key === 'Escape') {
      UI.closeModal();
      wsMenu?.classList.add('hidden');
      notifPop?.classList.add('hidden');
    } else if (e.key === '[' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
      document.getElementById('sidebar-collapse-btn')?.click();
    }
  });

  // 6. Initialize Router
  nav.init();
  UI.renderIcons();
});
