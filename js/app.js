/* ==========================================================================
   StayCut — Main Application Bootstrap
   ========================================================================== */

document.addEventListener('DOMContentLoaded', async () => {
  const UI = window.StayCutUI;
  const store = window.StayCutStore;
  const nav = window.StayCutNav;

  const landingEl = document.getElementById('landing-shell');
  const authEl = document.getElementById('auth-shell');
  const appEl = document.getElementById('app-shell');

  function setTheme(theme) {
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(theme === 'light' ? 'light' : 'dark');
    store.set({ theme: theme === 'light' ? 'light' : 'dark' });
  }

  function toggleTheme() {
    const curr = store.get().theme;
    setTheme(curr === 'light' ? 'dark' : 'light');
  }

  function syncSidebarProfile() {
    const p = store.get().creatorProfile;
    const nameEl = document.getElementById('sb-creator-name');
    const langEl = document.getElementById('sb-creator-lang');
    const avEl = document.getElementById('sb-avatar');
    if (nameEl) nameEl.textContent = p.name;
    if (langEl) langEl.textContent = `${p.primaryLanguage} · Demo Account`;
    if (avEl) avEl.textContent = p.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  }

  let appInitialized = false;

  function showSurface(name, targetRoute = null) {
    landingEl.classList.toggle('hidden', name !== 'landing');
    authEl.classList.toggle('hidden', name !== 'auth');
    appEl.classList.toggle('hidden', name !== 'app');
    store.set({ surface: name });

    if (name === 'landing') {
      window.StayCutLanding.render(
        () => showSurface('auth'),
        () => {
          store.set({ isDemoLoggedIn: true, activeProjectId: window.StayCutData.exampleProject.id });
          showSurface('app', 'home');
        }
      );
    } else if (name === 'auth') {
      window.StayCutAuth.renderLogin(
        () => showSurface('app', 'home'),
        () => showSurface('landing')
      );
    } else if (name === 'app') {
      syncSidebarProfile();
      if (!appInitialized) {
        appInitialized = true;
        nav.init();
      }
      if (targetRoute) nav.navigate(targetRoute);
    }
    UI.renderIcons();
  }

  function openSearchModal() {
    UI.openModal({
      title: 'Search StayCut',
      large: true,
      body: `
        <input id="gs-input" class="input" placeholder="Search pages, projects, or saved library items..." />
        <div id="gs-results" class="flex-col gap-2" style="max-height:320px;overflow-y:auto;"></div>
      `,
      onMount(modal) {
        const inp = modal.querySelector('#gs-input');
        const res = modal.querySelector('#gs-results');
        function renderHits(q) {
          const s = q.trim().toLowerCase();
          const pageHits = Object.entries(nav.routes)
            .filter(([, r]) => !s || r.title.toLowerCase().includes(s))
            .slice(0, 5)
            .map(([id, r]) => ({ label: r.title, sub: r.section, nav: id }));
          const projHits = store.get().projects
            .filter((p) => !s || (p.selectedTitle || p.idea.topic).toLowerCase().includes(s))
            .slice(0, 4)
            .map((p) => ({ label: p.selectedTitle || p.idea.topic, sub: `Project (${p.idea.language})`, nav: 'create', projId: p.id }));
          const all = [...projHits, ...pageHits];
          res.innerHTML = all.map((h) => `
            <button class="dropdown-item gs-hit" data-nav="${h.nav}" ${h.projId ? `data-proj="${h.projId}"` : ''} style="justify-content:space-between;padding:9px 12px;background:var(--bg-surface-2);">
              <span class="fw-600 text-sm">${UI.escapeHtml(h.label)}</span>
              <span class="badge badge-neutral">${UI.escapeHtml(h.sub)}</span>
            </button>
          `).join('');
          res.querySelectorAll('.gs-hit').forEach((b) => {
            b.onclick = () => {
              if (b.dataset.proj) store.set({ activeProjectId: b.dataset.proj });
              UI.closeModal();
              nav.navigate(b.dataset.nav);
            };
          });
        }
        renderHits('');
        inp.addEventListener('input', () => renderHits(inp.value));
        setTimeout(() => inp.focus(), 30);
      }
    });
  }

  window.StayCutApp = {
    showLanding: () => showSurface('landing')
  };

  await window.StayCutAPI.checkHealth();

  document.getElementById('global-search-btn')?.addEventListener('click', openSearchModal);
  document.getElementById('view-landing-btn')?.addEventListener('click', () => showSurface('landing'));
  document.getElementById('brand-home-btn')?.addEventListener('click', () => showSurface('landing'));
  document.getElementById('new-project-btn')?.addEventListener('click', () => {
    store.createNewProject({
      topic: 'How to make an app using AI',
      roughIdea: 'Step-by-step Marathi walkthrough showing how anyone can build a working app with AI in 15 minutes.',
      language: 'Marathi'
    });
    nav.navigate('create');
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (store.get().surface === 'app') openSearchModal();
    } else if (e.key === 'Escape') {
      UI.closeModal();
    }
  });

  const hash = window.location.hash.replace('#', '');
  if (hash && nav.routes[hash]) {
    showSurface('app', hash);
  } else if (store.get().surface === 'app' && store.get().isDemoLoggedIn) {
    showSurface('app');
  } else {
    showSurface('landing');
  }
});
