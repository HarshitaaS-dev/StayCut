/* ==========================================================================
   StayCut — App Router (13 Purpose-Built Views)
   ========================================================================== */

window.StayCutNav = (function () {
  const routes = {
    'home': { section: 'WORKSPACE', title: 'Home', render: () => window.StayCutViews.home() },
    'create': { section: 'WORKSPACE', title: 'Create Content', render: () => window.StayCutViews.create() },
    'projects': { section: 'WORKSPACE', title: 'My Projects', render: () => window.StayCutViews.projects() },
    'language-studio': { section: 'WORKSPACE', title: 'Language Studio', render: () => window.StayCutViews['language-studio']() },
    'library': { section: 'WORKSPACE', title: 'Content Library', render: () => window.StayCutViews.library() },

    'script-studio': { section: 'CREATOR TOOLS', title: 'Script Studio', render: () => window.StayCutViews['script-studio']() },
    'thumbnail-studio': { section: 'CREATOR TOOLS', title: 'Thumbnail Studio', render: () => window.StayCutViews['thumbnail-studio']() },
    'repurposing': { section: 'CREATOR TOOLS', title: 'Content Repurposing', render: () => window.StayCutViews.repurposing() },
    'calendar': { section: 'CREATOR TOOLS', title: 'Content Calendar', render: () => window.StayCutViews.calendar() },

    'channel-analysis': { section: 'INTELLIGENCE', title: 'Channel Analysis', render: () => window.StayCutViews['channel-analysis']() },

    'creator-voice': { section: 'SETTINGS', title: 'Creator Voice', render: () => window.StayCutViews['creator-voice']() },
    'integrations': { section: 'SETTINGS', title: 'Integrations', render: () => window.StayCutViews.integrations() },
    'preferences': { section: 'SETTINGS', title: 'Preferences', render: () => window.StayCutViews.preferences() }
  };

  function closeMobileDrawer() {
    document.getElementById('sidebar')?.classList.remove('mobile-open');
    document.getElementById('sidebar-backdrop')?.classList.remove('active');
  }

  function navigate(navId) {
    const target = routes[navId] ? navId : 'create';
    const route = routes[target];

    window.StayCutStore.set({ activeNav: target });
    if (window.location.hash !== '#' + target) {
      history.replaceState(null, '', '#' + target);
    }

    document.querySelectorAll('.nav-item, .mobile-nav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.nav === target);
    });

    const secEl = document.getElementById('topbar-section');
    const titleEl = document.getElementById('topbar-title');
    if (secEl) secEl.textContent = route.section;
    if (titleEl) titleEl.textContent = route.title;

    closeMobileDrawer();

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
