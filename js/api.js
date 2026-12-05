/* ==========================================================================
   StayCut — Backend Orchestrator Client
   Calls Node/Express workflow API and tracks honest Demo vs Live Gemini state.
   ========================================================================== */

window.StayCutAPI = (function () {
  let status = { geminiConfigured: false, mode: 'demo', model: 'StayCut Demo Engine (Simulated)' };

  async function checkHealth() {
    try {
      const res = await fetch('/api/health');
      if (res.ok) {
        const json = await res.json();
        status = json;
      }
    } catch {
      status = { geminiConfigured: false, mode: 'demo', model: 'Offline Demo Fallback' };
    }
    updateStatusBadge();
    return status;
  }

  function updateStatusBadge() {
    const pill = document.getElementById('engine-status-pill');
    const txt = document.getElementById('engine-status-text');
    if (!pill || !txt) return;
    if (status.mode === 'gemini') {
      pill.classList.add('live');
      txt.textContent = `GEMINI LIVE`;
      pill.title = `Connected to ${status.model}`;
    } else {
      pill.classList.remove('live');
      txt.textContent = `DEMO MODE`;
      pill.title = 'Running simulated multilingual orchestration (set GEMINI_API_KEY on server for live Gemini)';
    }
  }

  async function post(url, payload) {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const json = await res.json();
    if (!res.ok || !json.ok) {
      throw new Error(json.error || `Request failed (${res.status})`);
    }
    if (json.mode) {
      status.mode = json.mode;
      updateStatusBadge();
    }
    return json;
  }

  return {
    getStatus: () => status,
    checkHealth,
    directions: (payload) => post('/api/workflow/directions', payload),
    titles: (payload) => post('/api/workflow/titles', payload),
    generatePackage: (payload) => post('/api/workflow/generate-package', payload),
    adapt: (payload) => post('/api/workflow/adapt', payload),
    improveSection: (payload) => post('/api/studio/improve', payload)
  };
})();
