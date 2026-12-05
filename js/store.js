/* ==========================================================================
   StayCut — LocalStorage State Store (Connected Projects & Creator Voice)
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'staycut_v2_state';
  const D = window.StayCutData;

  function defaultState() {
    return {
      surface: 'landing', // 'landing' | 'auth' | 'onboarding' | 'app'
      activeNav: 'home',
      sidebarCollapsed: false,
      theme: 'dark',
      isDemoLoggedIn: false,
      creatorProfile: {
        name: 'Aarav Creates',
        email: 'aarav@staycut.demo',
        niche: 'Technology & AI',
        primaryLanguage: 'Marathi',
        targetLanguages: ['Marathi', 'Hindi', 'English'],
        tone: 'Warm, grounded, clear',
        audience: 'Students, parents & independent creators in Maharashtra and India',
        format: 'Explainer & Storytelling'
      },
      creatorVoice: structuredClone(D.creatorPresets[0]),
      projects: [structuredClone(D.exampleProject), ...structuredClone(D.secondaryProjects)],
      activeProjectId: D.exampleProject.id,
      library: structuredClone(D.initialLibrary),
      calendar: structuredClone(D.initialCalendar),
      languageStudio: {
        sourceLanguage: 'Marathi',
        targetLanguage: 'Hindi',
        sourceText: Object.values(D.exampleProject.package.scriptSections).join('\n\n'),
        adaptedText: D.exampleProject.adaptations.Hindi.adaptedText,
        culturalNotes: D.exampleProject.adaptations.Hindi.culturalNotes
      }
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return { ...defaultState(), ...parsed };
    } catch {
      return defaultState();
    }
  }

  let state = load();

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('StayCut state save failed:', e);
    }
  }

  window.StayCutStore = {
    get() {
      return state;
    },
    set(patch) {
      state = { ...state, ...patch };
      save();
    },
    update(fn) {
      fn(state);
      save();
    },
    getActiveProject() {
      return state.projects.find((p) => p.id === state.activeProjectId) || state.projects[0];
    },
    updateActiveProject(fn) {
      const idx = state.projects.findIndex((p) => p.id === state.activeProjectId);
      if (idx === -1) return;
      fn(state.projects[idx]);
      state.projects[idx].updatedAt = new Date().toISOString().slice(0, 10);
      save();
    },
    createNewProject(idea = {}) {
      const id = 'proj-' + Date.now();
      const lang = idea.language || state.creatorProfile.primaryLanguage || 'Marathi';
      const newProj = {
        id,
        updatedAt: new Date().toISOString().slice(0, 10),
        status: 'Draft',
        stage: 1,
        idea: {
          topic: idea.topic !== undefined ? idea.topic : 'How to make an app using AI',
          roughIdea: idea.roughIdea !== undefined ? idea.roughIdea : 'Step-by-step Marathi walkthrough showing how anyone can build a working app with AI in 15 minutes.',
          reference: idea.reference || '',
          audience: idea.audience || state.creatorProfile.audience,
          platform: idea.platform || 'YouTube',
          format: idea.format || state.creatorProfile.format,
          language: lang
        },
        directions: [],
        selectedDirectionId: null,
        titles: [],
        selectedTitle: '',
        generatedForTitle: '',
        staleFields: [],
        approvedFields: {},
        package: null,
        adaptations: {},
        versions: []
      };
      state.projects.unshift(newProj);
      state.activeProjectId = id;
      save();
      return newProj;
    },
    addToLibrary(item) {
      const entry = {
        id: 'lib-' + Date.now(),
        createdAt: new Date().toISOString().slice(0, 10),
        favorite: false,
        language: state.creatorProfile.primaryLanguage || 'Marathi',
        ...item
      };
      state.library.unshift(entry);
      save();
      return entry;
    },
    resetDemo() {
      const keepSurface = state.surface;
      state = defaultState();
      state.surface = keepSurface;
      save();
    }
  };
})();
