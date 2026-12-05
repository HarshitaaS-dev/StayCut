/* ==========================================================================
   StayCut — Navigation & 5-Hub Sub-Router (All 17 Screens)
   ========================================================================== */

window.StayCutNav = (function () {
  const hubs = {
    home: {
      label: 'Home',
      items: []
    },
    insights: {
      label: 'Insights',
      items: [
        { id: 'channel-intelligence', label: 'Channel DNA', icon: 'sparkles' },
        { id: 'analytics', label: 'Analytics', icon: 'bar-chart-3' },
        { id: 'content-research', label: 'Research', icon: 'compass' },
        { id: 'competitor-intelligence', label: 'Competitors', icon: 'radar' }
      ]
    },
    create: {
      label: 'Create',
      items: [
        { id: 'ai-studio', label: 'Video Workflow', icon: 'wand-2' },
        { id: 'title-lab', label: 'Title Lab', icon: 'type' },
        { id: 'hook-lab', label: 'Hook Lab', icon: 'zap' },
        { id: 'script-studio', label: 'Script Studio', icon: 'file-text' },
        { id: 'thumbnail-studio', label: 'Thumbnails', icon: 'image' },
        { id: 'content-repurposing', label: 'Repurpose', icon: 'repeat' }
      ]
    },
    plan: {
      label: 'Plan',
      items: [
        { id: 'content-planner', label: 'Board', icon: 'kanban' },
        { id: 'content-calendar', label: 'Calendar', icon: 'calendar-days' },
        { id: 'content-library', label: 'Library', icon: 'folder-archive' },
        { id: 'brand-voice', label: 'Brand Voice', icon: 'mic' }
      ]
    },
    settings: {
      label: 'Settings',
      items: [
        { id: 'settings', label: 'Preferences', icon: 'settings' },
        { id: 'integrations', label: 'Integrations', icon: 'plug' }
      ]
    }
  };

  const routes = {
    'overview': { hub: 'home', section: 'HOME', title: 'Home', render: () => window.StayCutViews.overview() },
    'channel-intelligence': { hub: 'insights', section: 'INSIGHTS', title: 'Insights', render: () => window.StayCutViews.channelIntelligence() },
    'analytics': { hub: 'insights', section: 'INSIGHTS', title: 'Insights', render: () => window.StayCutViews.analytics() },
    'content-research': { hub: 'insights', section: 'INSIGHTS', title: 'Insights', render: () => window.StayCutViews.contentResearch() },
    'competitor-intelligence': { hub: 'insights', section: 'INSIGHTS', title: 'Insights', render: () => window.StayCutViews.competitorIntelligence() },

    'ai-studio': { hub: 'create', section: 'CREATE', title: 'Create', render: () => window.StayCutViews.aiStudio() },
    'title-lab': { hub: 'create', section: 'CREATE', title: 'Create', render: () => window.StayCutViews.titleLab() },
    'hook-lab': { hub: 'create', section: 'CREATE', title: 'Create', render: () => window.StayCutViews.hookLab() },
    'script-studio': { hub: 'create', section: 'CREATE', title: 'Create', render: () => window.StayCutViews.scriptStudio() },
    'thumbnail-studio': { hub: 'create', section: 'CREATE', title: 'Create', render: () => window.StayCutViews.thumbnailStudio() },
    'content-repurposing': { hub: 'create', section: 'CREATE', title: 'Create', render: () => window.StayCutViews.contentRepurposing() },

    'content-planner': { hub: 'plan', section: 'PLAN', title: 'Plan', render: () => window.StayCutViews.contentPlanner() },
    'content-calendar': { hub: 'plan', section: 'PLAN', title: 'Plan', render: () => window.StayCutViews.contentCalendar() },
    'content-library': { hub: 'plan', section: 'PLAN', title: 'Plan', render: () => window.StayCutViews.contentLibrary() },
    'brand-voice': { hub: 'plan', section: 'PLAN', title: 'Plan', render: () => window.StayCutViews.brandVoice() },

    'integrations': { hub: 'settings', section: 'SETTINGS', title: 'Settings', render: () => window.StayCutViews.integrations() },
    'settings': { hub: 'settings', section: 'SETTINGS', title: 'Settings', render: () => window.StayCutViews.settings() }
  };

  const activeCharts = [];

  function registerChart(chartInstance) {
    if (chartInstance) activeCharts.push(chartInstance);
    return chartInstance;
  }

  function destroyCharts() {
    while (activeCharts.length) {
      const c = activeCharts.pop();
      try { c.destroy(); } catch {}
    }
  }

  function closeMobileDrawer() {
    document.getElementById('sidebar')?.classList.remove('mobile-open');
    document.getElementById('sidebar-backdrop')?.classList.remove('active');
  }

  function renderSubnav(hubKey, activeRoute) {
    const subRoot = document.getElementById('hub-subnav-root');
    if (!subRoot) return;
    const hub = hubs[hubKey];
    if (!hub || !hub.items.length) {
      subRoot.classList.add('hidden');
      subRoot.innerHTML = '';
      return;
    }
    subRoot.classList.remove('hidden');
    subRoot.innerHTML = `
      <div class="hub-subnav">
        ${hub.items.map((it) => `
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

  function navigate(navId, opts = {}) {
    const target = routes[navId] ? navId : 'overview';
    const route = routes[target];

    window.StayCutStore.set({ activeNav: target, ...(opts.studioTab ? { studioTab: opts.studioTab } : {}) });
    if (window.location.hash !== '#' + target) {
      history.replaceState(null, '', '#' + target);
    }

    // Highlight the active hub in the 5-item sidebar & mobile bottom nav
    document.querySelectorAll('.nav-item, .mobile-nav-btn').forEach((btn) => {
      const matchesHub = btn.dataset.hub ? btn.dataset.hub === route.hub : btn.dataset.nav === target;
      btn.classList.toggle('active', matchesHub);
    });

    const secEl = document.getElementById('topbar-section');
    const titleEl = document.getElementById('topbar-title');
    if (secEl) secEl.textContent = route.section;
    if (titleEl) titleEl.textContent = route.title;

    closeMobileDrawer();
    destroyCharts();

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

    const collapseBtn = document.getElementById('sidebar-collapse-btn');
    const sidebar = document.getElementById('sidebar');
    collapseBtn?.addEventListener('click', () => {
      const next = !sidebar.classList.contains('collapsed');
      sidebar.classList.toggle('collapsed', next);
      window.StayCutStore.set({ sidebarCollapsed: next });
    });

    document.querySelector('.brand-lockup')?.addEventListener('click', () => {
      if (sidebar.classList.contains('collapsed')) {
        sidebar.classList.remove('collapsed');
        window.StayCutStore.set({ sidebarCollapsed: false });
      }
    });

    document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
      sidebar.classList.add('mobile-open');
      document.getElementById('sidebar-backdrop')?.classList.add('active');
    });

    document.getElementById('sidebar-backdrop')?.addEventListener('click', closeMobileDrawer);

    if (window.StayCutStore.get().sidebarCollapsed) {
      sidebar.classList.add('collapsed');
    }

    const initialHash = window.location.hash.replace('#', '');
    const startRoute = routes[initialHash] ? initialHash : window.StayCutStore.get().activeNav;
    navigate(startRoute);
  }

  return {
    routes,
    navigate,
    registerChart,
    init
  };
})();
