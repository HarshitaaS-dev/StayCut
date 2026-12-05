/* ==========================================================================
   StayCut — Editorial Landing Page (Create Beyond Language Barriers)
   ========================================================================== */

window.StayCutLanding = (function () {
  function render(onStartCreating, onExploreDemo) {
    const root = document.getElementById('landing-shell');
    const D = window.StayCutData;
    const UI = window.StayCutUI;
    let activeShowcaseTab = 'titles';

    function renderHeroShowcase() {
      const showcase = document.getElementById('hero-showcase-body');
      if (!showcase) return;
      if (activeShowcaseTab === 'titles') {
        showcase.innerHTML = `
          <div class="grid grid-3">
            <div class="card" style="border-color:rgba(124,92,255,0.4);background:var(--bg-surface-2);">
              <span class="badge badge-accent mb-2">मराठी · Primary Demo</span>
              <div class="fw-600" style="font-size:15.5px;line-height:1.4;">AI मुळे शिक्षण पूर्णपणे बदलणार का?</div>
              <div class="text-xs text-muted mt-2">Natural Marathi curiosity framing · Selected</div>
            </div>
            <div class="card" style="background:var(--bg-surface-2);">
              <span class="badge badge-blue mb-2">हिन्दी · Adapted</span>
              <div class="fw-600" style="font-size:15.5px;line-height:1.4;">क्या AI भारत में पढ़ाई का तरीका हमेशा के लिए बदल देगा?</div>
              <div class="text-xs text-muted mt-2">Culturally adapted Hindi expression</div>
            </div>
            <div class="card" style="background:var(--bg-surface-2);">
              <span class="badge badge-neutral mb-2">English · Adapted</span>
              <div class="fw-600" style="font-size:15.5px;line-height:1.4;">Will AI Completely Change Education in India?</div>
              <div class="text-xs text-muted mt-2">Clean editorial framing</div>
            </div>
          </div>
        `;
      } else if (activeShowcaseTab === 'script') {
        showcase.innerHTML = `
          <div style="padding:16px;background:var(--bg-surface-2);border-radius:var(--radius-md);line-height:1.7;">
            <span class="badge badge-accent mb-2">मराठी स्क्रिप्ट · Connected to Selected Title</span>
            <p class="text-sm">“आपण सगळेच विचारतो — AI मुळे शिक्षण पूर्णपणे बदलणार का? आज आपण या प्रश्नाचं उत्तर कोणत्याही अफवेवर नाही, तर प्रत्यक्ष उदाहरणावर शोधणार आहोत. पूर्वी एखादी संकल्पना समजली नाही तर विद्यार्थी वर्गात विचारायला संकोच करायचे. पण आज आपल्या मातृभाषेत तेच उदाहरण १० वेळा समजून घेता येतं...”</p>
          </div>
        `;
      } else if (activeShowcaseTab === 'description') {
        showcase.innerHTML = `
          <div style="padding:16px;background:var(--bg-surface-2);border-radius:var(--radius-md);font-size:13.5px;line-height:1.65;">
            <span class="badge badge-blue mb-2">Synced YouTube Description &amp; Chapters</span>
            <p>AI मुळे शिक्षण पूर्णपणे बदलणार का? या व्हिडिओमध्ये आपण भारतातील शाळा, ट्युशन्स आणि विद्यार्थ्यांसाठी AI चा नेमका उपयोग कसा होतो हे पाहिलं आहे.<br/>00:00 मुख्य प्रश्न · 00:45 भारतातील सद्यस्थिती · 02:15 मराठी विद्यार्थ्यांसाठी AI · 04:30 कॉपी-पेस्टचा धोका</p>
          </div>
        `;
      } else {
        showcase.innerHTML = `
          <div class="grid grid-2">
            <div style="padding:14px;background:var(--bg-surface-2);border-radius:var(--radius-md);">
              <span class="badge badge-accent mb-2">Short 1 · 30s</span>
              <div class="fw-600 text-sm mb-1">AI शिक्षकांची जागा घेणार का?</div>
              <p class="text-xs text-secondary">AI तुम्हाला उत्तर देईल, पण विचार करायला फक्त शिक्षकच शिकवतात. म्हणून AI हा मदतनीस आहे, पर्याय नाही.</p>
            </div>
            <div style="padding:14px;background:var(--bg-surface-2);border-radius:var(--radius-md);">
              <span class="badge badge-blue mb-2">Short 2 · 30s</span>
              <div class="fw-600 text-sm mb-1">मराठीत शिका काहीही!</div>
              <p class="text-xs text-secondary">इंग्रजी कठीण वाटतं म्हणून विषय सोडू नका — योग्य प्रश्न विचारून कोणताही तांत्रिक विषय मराठीत समजा.</p>
            </div>
          </div>
        `;
      }
    }

    root.innerHTML = `
      <header class="landing-nav">
        <div class="landing-nav-inner">
          <div class="brand-lockup">
            <div class="brand-mark"><svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M4 6.5C4 5.12 5.12 4 6.5 4H12.5C13.88 4 15 5.12 15 6.5V10.5L20 7.5V16.5L15 13.5V17.5C15 18.88 13.88 20 12.5 20H6.5C5.12 20 4 18.88 4 17.5V6.5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8.5 9.5L12 12L8.5 14.5V9.5Z" fill="currentColor"/></svg></div>
            <span class="brand-name">StayCut</span>
          </div>
          <nav class="landing-links">
            <a href="#lp-problem">Why Regional AI</a>
            <a href="#lp-workflow">Workflow</a>
            <a href="#lp-languages">Languages</a>
            <a href="#lp-voice">Creator Voice</a>
          </nav>
          <div class="flex items-center gap-2">
            <button class="btn btn-ghost btn-sm" id="lp-login-btn">Sign in</button>
            <button class="btn btn-primary btn-sm" id="lp-start-top">Start Creating</button>
          </div>
        </div>
      </header>

      <!-- Hero -->
      <section class="landing-section landing-hero">
        <div class="hero-eyebrow"><i data-lucide="languages" style="width:14px;height:14px;color:var(--accent-violet);"></i> Regional-First YouTube Studio</div>
        <h1 class="hero-headline">Create beyond <span class="hl">language barriers</span>.</h1>
        <p class="hero-sub"><span class="hl-pill">One idea</span> → <span class="hl">Marathi, Hindi &amp; English</span> title, script, thumbnail &amp; Shorts.</p>
        <div class="hero-ctas">
          <button class="btn btn-primary btn-lg" id="lp-start-hero">Start Creating <i data-lucide="arrow-right"></i></button>
          <button class="btn btn-secondary btn-lg" id="lp-demo-hero"><i data-lucide="play"></i> Explore Marathi Demo</button>
        </div>

        <!-- Visual Pipeline Graphic -->
        <div style="max-width:760px;margin:0 auto 28px;overflow-x:auto;">
          <svg viewBox="0 0 760 88" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%;min-width:520px;height:auto;">
            <rect x="2" y="14" width="122" height="58" rx="12" fill="#FFFFFF" stroke="#E4E4E7"/>
            <text x="63" y="39" text-anchor="middle" fill="#6344F5" font-size="11" font-weight="700">01 · IDEA</text>
            <text x="63" y="56" text-anchor="middle" fill="#111114" font-size="12" font-weight="600">Rough Topic</text>
            <path d="M130 43H152" stroke="#A1A1AA" stroke-width="1.8" stroke-linecap="round"/>
            <rect x="158" y="14" width="122" height="58" rx="12" fill="#FFFFFF" stroke="#E4E4E7"/>
            <text x="219" y="39" text-anchor="middle" fill="#6344F5" font-size="11" font-weight="700">02 · TITLE</text>
            <text x="219" y="56" text-anchor="middle" fill="#111114" font-size="12" font-weight="600">मराठी Hook</text>
            <path d="M286 43H308" stroke="#A1A1AA" stroke-width="1.8" stroke-linecap="round"/>
            <rect x="314" y="14" width="122" height="58" rx="12" fill="#FFFFFF" stroke="#E4E4E7"/>
            <text x="375" y="39" text-anchor="middle" fill="#6344F5" font-size="11" font-weight="700">03 · SCRIPT</text>
            <text x="375" y="56" text-anchor="middle" fill="#111114" font-size="12" font-weight="600">Full Package</text>
            <path d="M442 43H464" stroke="#A1A1AA" stroke-width="1.8" stroke-linecap="round"/>
            <rect x="470" y="14" width="128" height="58" rx="12" fill="#FFFFFF" stroke="#E4E4E7"/>
            <text x="534" y="39" text-anchor="middle" fill="#2563EB" font-size="11" font-weight="700">04 · ADAPT</text>
            <text x="534" y="56" text-anchor="middle" fill="#111114" font-size="12" font-weight="600">मराठी · हिन्दी · EN</text>
            <path d="M604 43H626" stroke="#A1A1AA" stroke-width="1.8" stroke-linecap="round"/>
            <rect x="632" y="14" width="126" height="58" rx="12" fill="#6344F5"/>
            <text x="695" y="39" text-anchor="middle" fill="#E0E7FF" font-size="11" font-weight="700">05 · READY</text>
            <text x="695" y="56" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="700">Video Project</text>
          </svg>
        </div>

        <!-- Visual Hero Experience: Connected Multilingual Workflow -->
        <div class="hero-showcase">
          <div class="flex items-center justify-between wrap gap-3 mb-4" style="padding-bottom:14px;border-bottom:1px solid var(--border-subtle);">
            <div>
              <div class="text-xs text-muted">ONE IDEA INPUT</div>
              <div class="fw-600" style="font-size:15px;">"How AI will change education in India"</div>
            </div>
            <div class="tabs" id="lp-showcase-tabs">
              <button class="tab-btn active" data-tab="titles">Marathi · Hindi · English Titles</button>
              <button class="tab-btn" data-tab="script">Marathi Script</button>
              <button class="tab-btn" data-tab="description">Description</button>
              <button class="tab-btn" data-tab="shorts">Shorts Ideas</button>
            </div>
          </div>
          <div id="hero-showcase-body"></div>
        </div>
      </section>

      <!-- 1. The Problem -->
      <section id="lp-problem" class="landing-section">
        <div class="section-kicker">01 · THE PROBLEM</div>
        <h2 class="section-h2">Translating scripts word-for-word ruins great regional storytelling.</h2>
        <p class="section-lead">Independent creators in Marathi, Hindi, and other Indian languages juggle disconnected generators while fighting robotic translations.</p>
        <div class="grid grid-3">
          <div class="card"><div class="fw-600 mb-2">Robotic regional output</div><p class="text-sm text-secondary">Generic tools translate English idioms literally, producing stiff Marathi or Hindi you would never speak on camera.</p></div>
          <div class="card"><div class="fw-600 mb-2">Fragmented tools</div><p class="text-sm text-secondary">Titles in one tab, scripts in another, descriptions somewhere else — change your title and everything drifts out of sync.</p></div>
          <div class="card"><div class="fw-600 mb-2">No production team</div><p class="text-sm text-secondary">Solo creators cannot hire strategists, scriptwriters, and language adapters for every video they want to publish.</p></div>
        </div>
      </section>

      <!-- 2 & 3. How StayCut Works + Complete Connected Workflow -->
      <section id="lp-workflow" class="landing-section">
        <div class="section-kicker">02 · STAYCUT CREATION ENGINE</div>
        <h2 class="section-h2">One connected workflow. From raw idea to publish-ready package.</h2>
        <p class="section-lead">Every stage inherits context from your previous approved choice. Change your title, and StayCut flags downstream outputs so nothing stays out of sync.</p>
        <div class="grid grid-4">
          <div class="card"><span class="badge badge-accent mb-2">01 · Idea &amp; Direction</span><div class="fw-600 mb-1">Topic + Angles</div><p class="text-xs text-secondary">Turn one rough thought into distinct storytelling angles and hooks.</p></div>
          <div class="card"><span class="badge badge-accent mb-2">02 · Title Selection</span><div class="fw-600 mb-1">Regional Titles</div><p class="text-xs text-secondary">Pick a Marathi, Hindi, or English title that anchors the whole project.</p></div>
          <div class="card"><span class="badge badge-accent mb-2">03 · Content Engine</span><div class="fw-600 mb-1">Connected Assets</div><p class="text-xs text-secondary">Generate full script, description, hooks, Shorts, tags, and thumbnail concept.</p></div>
          <div class="card"><span class="badge badge-accent mb-2">04 · Adaptation</span><div class="fw-600 mb-1">Natural Languages</div><p class="text-xs text-secondary">Adapt naturally across मराठी, हिन्दी, and English side-by-side.</p></div>
        </div>
      </section>

      <!-- 4 & 5. Natural Language Adaptation + Creator Voice -->
      <section id="lp-voice" class="landing-section">
        <div class="grid grid-2">
          <div class="card">
            <div class="section-kicker">03 · LANGUAGE INTELLIGENCE</div>
            <h3 class="fw-600 mb-2" style="font-size:22px;">Cultural adaptation, not literal translation.</h3>
            <p class="text-sm text-secondary mb-3">StayCut preserves meaning, conversational warmth, idioms, and storytelling rhythm across Marathi, Hindi, and English.</p>
            <div style="padding:12px;background:var(--bg-surface-2);border-radius:var(--radius-sm);font-size:13px;">
              <strong>मराठी:</strong> “पूर्वी संकल्पना समजली नाही तर विद्यार्थी वर्गात विचारायला संकोच करायचे.”<br/>
              <span class="text-muted">→ Adapted Hindi:</span> “पहले छात्र क्लास में पूछने में झिझकते थे।”
            </div>
          </div>
          <div class="card">
            <div class="section-kicker">04 · CREATOR VOICE</div>
            <h3 class="fw-600 mb-2" style="font-size:22px;">Every script sounds unmistakably like you.</h3>
            <p class="text-sm text-secondary mb-3">Set your writing personality, preferred vocabulary, humour level, formality, and words to avoid — passed into every stage of the workflow.</p>
            <div class="flex wrap gap-2">
              <span class="badge badge-accent">Personality: Grounded &amp; Warm</span>
              <span class="badge badge-blue">Avoid: Clickbait &amp; Stiff Words</span>
              <span class="badge badge-neutral">Format: Everyday Examples</span>
            </div>
          </div>
        </div>
      </section>

      <!-- 6, 7 & 8. Studio, Repurposing & Secondary Channel Intelligence -->
      <section class="landing-section">
        <div class="section-kicker">05 · COMPLETE CREATOR TOOLS</div>
        <h2 class="section-h2">Script Studio, Thumbnails, Repurposing &amp; Supporting Analysis.</h2>
        <div class="grid grid-4 mt-4">
          <div class="card"><div class="fw-600 mb-1">Script Studio</div><p class="text-xs text-secondary">Structured sections, word count, speaking time, and paragraph-level refinement.</p></div>
          <div class="card"><div class="fw-600 mb-1">Thumbnail Studio</div><p class="text-xs text-secondary">Title-thumbnail pairing, visual concepts, and editable 16:9 canvas.</p></div>
          <div class="card"><div class="fw-600 mb-1">Content Repurposing</div><p class="text-xs text-secondary">Turn one approved script into Shorts, Reels, community posts, and chapters.</p></div>
          <div class="card"><div class="fw-600 mb-1">Channel Analysis</div><p class="text-xs text-secondary">Supporting demo insights to spot which topics resonate with your audience.</p></div>
        </div>
      </section>

      <!-- 9. Supported Languages -->
      <section id="lp-languages" class="landing-section">
        <div class="section-kicker">06 · SUPPORTED LANGUAGES</div>
        <h2 class="section-h2">Built for Marathi, Hindi &amp; English today — ready for all of India.</h2>
        <div class="flex wrap gap-3 mt-4">
          ${D.supportedLanguages.map((l) => `
            <div class="lang-chip">
              <span class="fw-600">${UI.escapeHtml(l.native)}</span>
              <span class="text-xs text-muted">${UI.escapeHtml(l.name)}</span>
              <span class="badge ${l.status.includes('Active') ? 'badge-success' : 'badge-neutral'}">${UI.escapeHtml(l.status)}</span>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- 10. Final CTA -->
      <section class="landing-section" style="text-align:center;padding-bottom:96px;">
        <h2 class="section-h2">Create professional content in your own language.</h2>
        <p class="section-lead" style="margin:0 auto 24px;">Experience the full Marathi-first AI workflow right now with the preloaded Aarav Creates demo.</p>
        <div class="hero-ctas" style="margin-bottom:0;">
          <button class="btn btn-primary btn-lg" id="lp-start-bottom">Start Creating</button>
          <button class="btn btn-secondary btn-lg" id="lp-demo-bottom">Explore Demo</button>
        </div>
      </section>
    `;

    renderHeroShowcase();
    UI.renderIcons();

    root.querySelectorAll('#lp-showcase-tabs .tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        root.querySelectorAll('#lp-showcase-tabs .tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeShowcaseTab = btn.dataset.tab;
        renderHeroShowcase();
      });
    });

    document.getElementById('lp-theme-btn')?.addEventListener('click', () => window.StayCutApp?.toggleTheme());
    ['lp-start-top', 'lp-start-hero', 'lp-start-bottom', 'lp-login-btn'].forEach((id) => {
      document.getElementById(id)?.addEventListener('click', onStartCreating);
    });
    ['lp-demo-hero', 'lp-demo-bottom'].forEach((id) => {
      document.getElementById(id)?.addEventListener('click', onExploreDemo);
    });
  }

  return { render };
})();
