/* ==========================================================================
   StayCut — Clean 6-Hub Navigation Router
   ========================================================================== */

window.StayCutNav = (function () {
  const hubSubnavs = {
    tools: [
      { id: 'script-studio', label: 'Script Studio', icon: 'file-text' },
      { id: 'thumbnail-studio', label: 'Thumbnails', icon: 'image' },
      { id: 'repurposing', label: 'Repurpose', icon: 'repeat' },
      { id: 'calendar', label: 'Calendar', icon: 'calendar-days' },
      { id: 'library', label: 'Library', icon: 'bookmark' },
      { id: 'channel-analysis', label: 'Channel Analysis', icon: 'bar-chart-2' }
    ],
    settings: [
      { id: 'creator-voice', label: 'Creator Voice', icon: 'mic' },
      { id: 'preferences', label: 'Preferences', icon: 'sliders-horizontal' },
      { id: 'integrations', label: 'Integrations', icon: 'plug' }
    ]
  };

  const routes = {
    'home': { hub: 'home', title: 'Home', render: () => window.StayCutViews.home() },
    'create': { hub: 'create', title: 'Create', render: () => window.StayCutViews.create() },
    'projects': { hub: 'projects', title: 'Projects', render: () => window.StayCutViews.projects() },
    'language-studio': { hub: 'languages', title: 'Languages', render: () => window.StayCutViews['language-studio']() },

    'script-studio': { hub: 'tools', title: 'Tools · Script Studio', render: () => window.StayCutViews['script-studio']() },
    'thumbnail-studio': { hub: 'tools', title: 'Tools · Thumbnails', render: () => window.StayCutViews['thumbnail-studio']() },
    'repurposing': { hub: 'tools', title: 'Tools · Repurpose', render: () => window.StayCutViews.repurposing() },
    'calendar': { hub: 'tools', title: 'Tools · Calendar', render: () => window.StayCutViews.calendar() },
    'library': { hub: 'tools', title: 'Tools · Library', render: () => window.StayCutViews.library() },
    'channel-analysis': { hub: 'tools', title: 'Tools · Channel Analysis', render: () => window.StayCutViews['channel-analysis']() },

    'creator-voice': { hub: 'settings', title: 'Settings · Creator Voice', render: () => window.StayCutViews['creator-voice']() },
    'preferences': { hub: 'settings', title: 'Settings · Preferences', render: () => window.StayCutViews.preferences() },
    'integrations': { hub: 'settings', title: 'Settings · Integrations', render: () => window.StayCutViews.integrations() }
  };

  function closeMobileDrawer() {
    document.getElementById('sidebar')?.classList.remove('mobile-open');
    document.getElementById('sidebar-backdrop')?.classList.remove('active');
  }

  function renderSubnav(hubKey, activeRoute) {
    const subRoot = document.getElementById('hub-subnav-root');
    if (!subRoot) return;
    const items = hubSubnavs[hubKey];
    if (!items) {
      subRoot.classList.add('hidden');
      subRoot.innerHTML = '';
      return;
    }
    subRoot.classList.remove('hidden');
    subRoot.innerHTML = `
      <div class="hub-subnav">
        ${items.map((it) => `
          <button class="hub-subnav-btn ${it.id === activeRoute ? 'active' : ''}" data-subnav="${it.id}">
            <i data-lucide="${it.icon}"></i>
            <span>${it.label}</span>
          </button>
        `).join('')}
      </div>
    `;
    subRoot.querySelectorAll('[data-subnav]').forEach((btn) => {
      btn.addEventListener('click', () => navigate(btn.dataset.subnav));
    });
  }

  function navigate(navId) {
    const target = routes[navId] ? navId : 'create';
    const route = routes[target];

    window.StayCutStore.set({ activeNav: target });
    if (window.location.hash !== '#' + target) {
      history.replaceState(null, '', '#' + target);
    }

    document.querySelectorAll('.nav-item, .mobile-nav-btn').forEach((btn) => {
      const matches = btn.dataset.hub ? btn.dataset.hub === route.hub : btn.dataset.nav === target;
      btn.classList.toggle('active', matches);
    });

    const titleEl = document.getElementById('topbar-title');
    if (titleEl) titleEl.textContent = route.title;

    closeMobileDrawer();
    renderSubnav(route.hub, target);

    const container = document.getElementById('app-content');
    if (container) {
      container.innerHTML = '';
      route.render();
      container.scrollTop = 0;
    }

    window.StayCutUI.renderIcons();
  }

  function init() {
    document.querySelectorAll('[data-nav]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        navigate(el.dataset.nav);
      });
    });

    const sidebar = document.getElementById('sidebar');
    document.getElementById('sidebar-collapse-btn')?.addEventListener('click', () => {
      const next = !sidebar.classList.contains('collapsed');
      sidebar.classList.toggle('collapsed', next);
      window.StayCutStore.set({ sidebarCollapsed: next });
    });

    document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
      sidebar.classList.add('mobile-open');
      document.getElementById('sidebar-backdrop')?.classList.add('active');
    });

    document.getElementById('sidebar-backdrop')?.addEventListener('click', closeMobileDrawer);

    if (window.StayCutStore.get().sidebarCollapsed) {
      sidebar.classList.add('collapsed');
    }

    const hashRoute = window.location.hash.replace('#', '');
    navigate(routes[hashRoute] ? hashRoute : window.StayCutStore.get().activeNav || 'create');
  }

  return { routes, navigate, init };
})();
