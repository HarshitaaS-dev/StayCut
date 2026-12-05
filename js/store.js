/* ==========================================================================
   StayCut — LocalStorage State Store
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'staycut_state_v1';
  const D = window.StayCutData;

  function defaultState() {
    return {
      activeNav: 'ai-studio',
      activeWorkspaceId: D.workspaces[0].id,
      language: 'English',
      sidebarCollapsed: false,
      theme: 'dark',
      studioTab: 'titles',
      analyticsRange: '30d',
      analyticsCategory: 'All',
      library: structuredClone(D.initialLibrary),
      kanban: structuredClone(D.initialKanban),
      calendar: structuredClone(D.initialCalendar),
      savedTopics: ['res-1', 'res-2'],
      competitors: structuredClone(D.competitors),
      brandVoice: structuredClone(D.brandVoicePresets[0]),
      integrations: structuredClone(D.integrations),
      notifications: structuredClone(D.notifications),
      titleLabHistory: [
        { id: 'tl-1', title: 'I Built My Own Local AI Assistant Without Paying ₹1,600/Month', style: 'Curiosity', favorite: true, score: 92 },
        { id: 'tl-2', title: 'Stop Paying for AI Tools: Build This Free Offline Stack', style: 'Controversial', favorite: false, score: 86 },
        { id: 'tl-3', title: 'How I Replaced 4 Paid AI Apps With One Local Setup', style: 'Storytelling', favorite: true, score: 89 }
      ],
      hookLabItems: [
        {
          id: 'hl-1',
          format: 'First 5-Second Hook',
          language: 'English',
          text: 'Every month you spend ₹1,600 on AI subscriptions — here is how I replaced all four on an 8GB laptop.',
          favorite: true,
          checklist: { curiosity: true, clearPromise: true, concise: true, zeroFluff: true }
        },
        {
          id: 'hl-2',
          format: 'Storytelling Opening',
          language: 'Hindi',
          text: 'तीन महीने पहले मेरे AI tools का बिल ₹4,200 पहुँच गया था। उसी दिन मैंने तय किया कि एक फ्री लोकल सिस्टम बनाना है।',
          favorite: false,
          checklist: { curiosity: true, clearPromise: true, concise: false, zeroFluff: true }
        }
      ],
      scriptDraft: {
        title: 'Local AI on 8GB Laptop: Real Benchmark',
        language: 'English',
        tone: 'Practical Mentor',
        sections: {
          hook: 'If you are paying ₹1,600/month for AI tools, pause for 30 seconds. I tested 3 local AI models on a regular 8GB laptop — and one of them surprised me.',
          context: 'Most tutorials tell you that you need an expensive RTX GPU to run AI locally. That leaves out almost every student and solo creator in India.',
          main1: 'First, let us look at setup speed and RAM usage. Using a lightweight 4-bit quantized model, idle RAM stays under 4.6 GB.',
          main2: 'Second, real-world Hindi + English scripting test. I gave it the exact same YouTube outline prompt I use for my own channel.',
          conclusion: 'Local AI will not replace every cloud model today, but for 80% of daily ideation and drafting, it saves real money and works offline.',
          cta: 'Drop your laptop RAM in the comments and I will reply with the exact model size that fits your machine.'
        }
      },
      settings: {
        fullName: 'Aarav Sharma',
        email: 'aarav@staycut.demo',
        handle: '@aaravcreates',
        timezone: 'Asia/Kolkata (IST)',
        defaultLanguage: 'English',
        notifyOutliers: true,
        notifyDeadlines: true,
        notifyWeeklyDigest: false,
        saveLocalDrafts: true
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
  const listeners = new Set();

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Could not persist StayCut state:', e);
    }
  }

  function notify() {
    listeners.forEach((fn) => fn(state));
  }

  window.StayCutStore = {
    get() {
      return state;
    },
    getWorkspace() {
      return D.workspaces.find((w) => w.id === state.activeWorkspaceId) || D.workspaces[0];
    },
    set(patch) {
      state = { ...state, ...patch };
      save();
      notify();
    },
    update(fn) {
      fn(state);
      save();
      notify();
    },
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    addToLibrary(item) {
      const entry = {
        id: 'lib-' + Date.now(),
        createdAt: new Date().toISOString().slice(0, 10),
        favorite: false,
        language: state.language,
        category: 'AI Workflows',
        ...item
      };
      state.library.unshift(entry);
      save();
      notify();
      return entry;
    },
    addKanbanTask(task) {
      const entry = {
        id: 'task-' + Date.now(),
        stage: 'Idea',
        priority: 'Medium',
        due: '2026-12-20',
        category: 'AI Workflows',
        notes: '',
        ...task
      };
      state.kanban.unshift(entry);
      save();
      notify();
      return entry;
    },
    addCalendarEvent(ev) {
      const entry = {
        id: 'cal-' + Date.now(),
        category: 'AI Workflows',
        status: 'Idea',
        ...ev
      };
      state.calendar.push(entry);
      save();
      notify();
      return entry;
    },
    resetDemo() {
      state = defaultState();
      save();
      notify();
    }
  };
})();
