/* ==========================================================================
   StayCut — CREATE Suite (AI Studio, Title Lab, Hook Lab, Script Studio,
   Thumbnail Studio, Content Repurposing)
   ========================================================================== */

window.StayCutViews = window.StayCutViews || {};

(function () {
  const UI = () => window.StayCutUI;
  const store = () => window.StayCutStore;

  function langPack(lang, topic) {
    const t = topic || 'Local AI on an 8GB Laptop';
    if (lang === 'Hindi') {
      return {
        titles: [
          { title: `${t}: बिना ₹1,600 खर्च किए पूरा सिस्टम कैसे चलाएं?`, style: 'Curiosity', score: 91 },
          { title: `${t} की असली सच्चाई — 7 दिन टेस्ट करने के बाद`, style: 'Documentary', score: 88 },
          { title: `स्टूडेंट्स और क्रिएटर्स के लिए ${t} का आसान गाइड`, style: 'Educational', score: 84 },
          { title: `मैंने अपने पुराने लैपटॉप पर ${t} चलाया (सब कुछ बदल गया)`, style: 'Storytelling', score: 89 },
          { title: `महँगे AI सब्सक्रिप्शन बंद करें: ${t} से अपना सेटअप बनाएं`, style: 'Controversial', score: 86 }
        ],
        hooks: [
          { format: 'First 5-Second Hook', text: `अगर आप हर महीने AI टूल्स पर ₹1,600 खर्च कर रहे हैं, तो आज का यह वीडियो आपके पैसे बचा सकता है।` },
          { format: 'First 15-Second Hook', text: `ज़्यादातर लोग सोचते हैं कि ${t} के लिए महँगा कंप्यूटर चाहिए — मैंने इसे एक साधारण लैपटॉप पर लाइव टेस्ट किया और नतीजा चौंकाने वाला था।` },
          { format: 'Storytelling Opening', text: `पिछले महीने जब मेरा AI बिल ₹4,000 के पार गया, तब मैंने सोचा — क्या कोई फ्री और प्राइवेट रास्ता है?` },
          { format: 'Problem-Based Opening', text: `स्लो इंटरनेट और महँगे डॉलर प्लान्स भारत के क्रिएटर्स की सबसे बड़ी दिक्कत हैं। आइए इसे ठीक करते हैं।` }
        ],
        ideas: [
          {
            title: `${t} — पूरा प्रैक्टिकल डेमो`,
            concept: `बिना किसी पेड API के स्टेप-बाय-स्टेप सेटअप और स्पीड टेस्ट।`,
            why: 'लागत बचाने वाले वीडियो आपके चैनल पर औसत से 81% ज़्यादा चलते हैं।',
            angle: 'आम भारतीय स्टूडेंट के 8GB लैपटॉप पर लाइव टेस्ट।',
            hook: 'हर महीने ₹1,600 बचाइए — लाइव प्रूफ देखिए।',
            format: 'Deep Dive Tutorial (12–14 min)'
          },
          {
            title: `क्रिएटर्स के लिए ${t} से 5 काम आसान बनाएं`,
            concept: 'स्क्रिप्टिंग, टाइटल टेस्टिंग और रिसर्च के लिए 5 रोज़मर्रा के वर्कफ़्लो।',
            why: 'लिस्ट + सिस्टम फॉर्मेट में सेव और शेयर रेट सबसे ज़्यादा रहता है।',
            angle: 'पहले vs बाद में लगने वाले समय की तुलना।',
            hook: 'ये 5 सिस्टम हफ्ते के 10 घंटे बचा सकते हैं।',
            format: 'System Breakdown (10 min)'
          }
        ],
        outline: [
          `1. हुक (0:00–0:25): ${t} से पैसे और समय कैसे बचता है — लाइव प्रूफ।`,
          '2. संदर्भ (0:25–1:40): क्लाउड टूल्स की सीमाएं और लोकल सेटअप की ज़रूरत।',
          '3. मुख्य भाग 1 (1:40–5:30): आसान इंस्टॉलेशन और सही मॉडल का चुनाव।',
          '4. मुख्य भाग 2 (5:30–9:30): हिंदी और इंग्लिश स्क्रिप्टिंग का असली टेस्ट।',
          '5. निष्कर्ष और सीमाएं (9:30–11:15): यह किनके लिए सही है और किनके लिए नहीं।',
          '6. CTA (11:15–11:45): कमेंट में अपने लैपटॉप की RAM बताएं।'
        ]
      };
    }
    if (lang === 'Marathi') {
      return {
        titles: [
          { title: `${t}: एकही रुपया न खर्चता स्वतःची AI सिस्टिम कशी बनवायची?`, style: 'Curiosity', score: 90 },
          { title: `${t} चा ७ दिवसांचा खरा अनुभव (फायदे आणि मर्यादा)`, style: 'Documentary', score: 87 },
          { title: `विद्यार्थी आणि क्रिएटर्ससाठी ${t} ची सोपी पद्धत`, style: 'Educational', score: 85 },
          { title: `महागडे AI प्लॅन्स विसरा — ${t} वापरून पहा`, style: 'Controversial', score: 84 },
          { title: `माझ्या जुन्या लॅपटॉपवर ${t} कसे चालले? (थेट चाचणी)`, style: 'Storytelling', score: 88 }
        ],
        hooks: [
          { format: 'First 5-Second Hook', text: `तुम्ही दरमहा AI टूल्सवर पैसे खर्च करत असाल, तर पुढचे ३० सेकंद तुमचे हजारो रुपये वाचवू शकतात.` },
          { format: 'First 15-Second Hook', text: `अनेकांना वाटते की ${t} साठी महागडा संगणक लागतो — आज आपण सामान्य लॅपटॉपवर थेट चाचणी घेऊया.` },
          { format: 'Storytelling Opening', text: `गेल्या महिन्यात माझ्या डिजिटल टूल्सचे बिल पाहून मी ठरवले की यावर एक मोफत पर्याय शोधायचाच.` },
          { format: 'Problem-Based Opening', text: `इंटरनेट नसताना किंवा बजेट कमी असताना कामे अडकतात का? हा सोपा उपाय पहा.` }
        ],
        ideas: [
          {
            title: `${t} — मराठीत संपूर्ण प्रात्यक्षिक`,
            concept: 'सामान्य लॅपटॉपवर मोफत आणि ऑफलाइन सेटअप कसा करायचा याचे थेट प्रात्यक्षिक.',
            why: 'प्रादेशिक भाषेत व्यावहारिक टेक ट्यूटोरियल्सना जास्त विश्वास मिळतो.',
            angle: 'मराठी विद्यार्थी आणि फ्रीलान्सर्ससाठी रोजचा वापर.',
            hook: 'इंटरनेटशिवाय चालणारे AI — तेही अगदी मोफत.',
            format: 'Practical Walkthrough (11 min)'
          },
          {
            title: `कंटेंट क्रिएटर्ससाठी ${t} चे ३ स्मार्ट उपयोग`,
            concept: 'कल्पना सुचवणे, टायटल तपासणे आणि स्क्रिप्ट तयार करणे.',
            why: 'लहान आणि स्पष्ट ३-स्टेप फॉरमॅट पूर्ण पाहिला जातो.',
            angle: 'वेळेची बचत आणि दर्जेदार सादरीकरण.',
            hook: 'स्क्रिप्ट लिहायचा वेळ निम्म्यावर आणा.',
            format: '3-Step Guide (9 min)'
          }
        ],
        outline: [
          `१. सुरुवात / हुक (0:00–0:25): ${t} का महत्त्वाचे आहे आणि आज काय दाखवणार आहोत.`,
          '२. पार्श्वभूमी (0:25–1:30): महागड्या सबस्क्रिप्शनची अडचण.',
          '३. मुख्य टप्पा १ (1:30–5:00): मोफत सेटअप आणि प्राथमिक चाचणी.',
          '४. मुख्य टप्पा २ (5:00–8:45): मराठी आणि इंग्रजी कामात प्रत्यक्ष वापर.',
          '५. निष्कर्ष (8:45–10:15): कोणी वापरावे आणि मर्यादा काय आहेत.',
          '६. आवाहन / CTA (10:15–10:45): तुमचा अनुभव कमेंटमध्ये नक्की सांगा.'
        ]
      };
    }
    return {
      titles: [
        { title: `I Tested ${t} for 7 Days — Here Is What Actually Works`, style: 'Documentary', score: 91 },
        { title: `Stop Paying ₹1,600/Month: Build ${t} Yourself`, style: 'Controversial', score: 89 },
        { title: `${t} Explained Simply (Real Workflow + Benchmarks)`, style: 'Educational', score: 85 },
        { title: `How ${t} Saved Me 9 Hours Every Single Week`, style: 'Storytelling', score: 88 },
        { title: `Can ${t} Replace Paid Cloud Tools? Honest Test`, style: 'Curiosity', score: 92 }
      ],
      hooks: [
        { format: 'First 5-Second Hook', text: `If you are paying ₹1,600 a month for AI tools, this 10-minute setup on ${t} might replace half your stack.` },
        { format: 'First 15-Second Hook', text: `Everyone claims ${t} requires expensive hardware — I ran a real client workflow on a regular laptop to see where it breaks.` },
        { format: 'Storytelling Opening', text: `Three months ago my tool subscriptions crossed ₹4,200/month. That is when I decided to test ${t} seriously.` },
        { format: 'Problem-Based Opening', text: `Slow internet, dollar pricing, and privacy worries hold back solo creators. Here is a practical fix.` }
      ],
      ideas: [
        {
          title: `${t}: The Real-World Stress Test`,
          concept: 'Benchmark speed, quality, and battery/RAM impact on an everyday creator machine.',
          why: 'Cost-saving applied AI builds are your highest-performing format (+81% vs baseline).',
          angle: 'Honest trade-offs instead of hype.',
          hook: 'I replaced 3 paid subscriptions for a week — here is the truth.',
          format: 'Deep Dive Case Study (13 min)'
        },
        {
          title: `My Bilingual Workflow Using ${t}`,
          concept: 'Brainstorm in Hindi/Marathi voice notes and turn them into clean English + Hinglish scripts.',
          why: 'Directly serves regional Indian creators scaling their output.',
          angle: 'Solo creator speed without losing authenticity.',
          hook: 'Speak naturally in your language, publish twice as fast.',
          format: 'Workflow Tutorial (11 min)'
        }
      ],
      outline: [
        `1. Hook (0:00–0:25): Show the final result of ${t} before explaining how.`,
        '2. Context (0:25–1:45): Why cloud subscriptions add up fast for solo creators.',
        '3. Section 1 (1:45–5:30): Setup & hardware reality check (no hype).',
        '4. Section 2 (5:30–9:30): Live task comparison against a paid tool.',
        '5. Conclusion (9:30–11:15): Who should switch vs who should stay on cloud.',
        '6. CTA (11:15–11:45): Ask viewers their current laptop spec or workflow bottleneck.'
      ]
    };
  }

  /* ========================================================================
     1. AI Studio — Unified 4-Step Video Workflow
     ======================================================================== */
  window.StayCutViews.aiStudio = function () {
    const ui = UI();
    const st = store().get();
    const root = document.getElementById('app-content');
    const prefill = sessionStorage.getItem('staycut_prefill_topic') || 'Local AI on an 8GB Laptop';
    sessionStorage.removeItem('staycut_prefill_topic');

    let step = 1;
    let topic = prefill;
    let language = st.language || 'English';
    let format = 'Deep Dive Tutorial';
    let pack = langPack(language, topic);

    let selectedTitle = pack.titles[0].title;
    let selectedHook = pack.hooks[0].text;
    let scriptBody = pack.outline.join('\n\n');
    let descriptionBody = buildDescription(topic, selectedTitle, language);
    let thumbHeadline = language === 'Hindi' ? 'फ्री लोकल AI' : language === 'Marathi' ? 'मोफत AI सेटअप' : 'FREE LOCAL AI';
    let thumbBadge = language === 'English' ? 'NO ₹1,600/MO' : '8GB LAPTOP';
    let shortsDraft = pack.hooks[0].text + '\n\n[15–30s] Full step-by-step setup in the pinned video.';

    function buildDescription(tp, ttl, lang) {
      if (lang === 'Hindi') {
        return `${ttl}\n\nइस वीडियो में हम "${tp}" को एक साधारण लैपटॉप पर लाइव टेस्ट करते हैं — बिना किसी महँगे प्लान के।\n\n00:00 मुख्य बात (Hook)\n00:35 समस्या और लागत\n02:00 पूरा सेटअप डेमो\n06:30 निष्कर्ष और सुझाव`;
      }
      if (lang === 'Marathi') {
        return `${ttl}\n\nया व्हिडिओमध्ये आपण "${tp}" सामान्य लॅपटॉपवर कसे वापरायचे ते थेट पाहणार आहोत.\n\n00:00 सुरुवात\n00:35 पार्श्वभूमी\n02:00 प्रत्यक्ष डेमो\n06:30 निष्कर्ष`;
      }
      return `${ttl}\n\nIn this video, we test "${tp}" on everyday creator hardware without expensive monthly subscriptions.\n\n00:00 Hook & Result\n00:35 Why Cloud Costs Add Up\n02:00 Live Setup & Benchmarks\n06:30 Honest Trade-Offs`;
    }

    function regenerateAll() {
      pack = langPack(language, topic);
      selectedTitle = pack.titles[0].title;
      selectedHook = pack.hooks[0].text;
      scriptBody = pack.outline.join('\n\n');
      descriptionBody = buildDescription(topic, selectedTitle, language);
      thumbHeadline = language === 'Hindi' ? 'फ्री लोकल AI' : language === 'Marathi' ? 'मोफत AI सेटअप' : 'FREE LOCAL AI';
      shortsDraft = `${selectedHook}\n\n[15–30s] Full walkthrough linked below.`;
    }

    function render() {
      const bv = store().get().brandVoice;
      const steps = [
        { n: 1, title: 'Topic & Language', sub: 'Set direction' },
        { n: 2, title: 'Title & Hook', sub: 'Pick packaging' },
        { n: 3, title: 'Script & Desc', sub: 'Write once' },
        { n: 4, title: 'Thumbnail & Ship', sub: 'Save & schedule' }
      ];

      root.innerHTML = `
        <div class="page-header">
          <div>
            <h2 class="page-title">Create Video Workflow</h2>
            <p class="page-subtitle">One connected pipeline from topic to shoot-ready kit · Brand Voice: <strong>${ui.escapeHtml(bv.name)}</strong></p>
          </div>
          <div class="page-actions">
            <select id="wf-lang" class="select" style="width:auto;">
              <option value="English" ${language === 'English' ? 'selected' : ''}>English</option>
              <option value="Hindi" ${language === 'Hindi' ? 'selected' : ''}>Hindi (हिन्दी)</option>
              <option value="Marathi" ${language === 'Marathi' ? 'selected' : ''}>Marathi (मराठी)</option>
            </select>
          </div>
        </div>

        <div class="workflow-stepper">
          ${steps.map((s) => `
            <button class="wf-step ${step === s.n ? 'active' : ''} ${step > s.n ? 'done' : ''}" data-step="${s.n}">
              <div class="wf-step-num">${step > s.n ? '✓' : s.n}</div>
              <div>
                <div class="wf-step-label">${s.title}</div>
                <div class="wf-step-sub">${s.sub}</div>
              </div>
            </button>
          `).join('')}
        </div>

        <div id="wf-body"></div>
      `;

      const body = document.getElementById('wf-body');

      if (step === 1) {
        body.innerHTML = `
          <div class="card">
            <div class="card-title mb-2">1. What video are we creating today?</div>
            <p class="text-xs text-secondary mb-4">StayCut generates your Title, Hook, Script, Description, Thumbnail concept, and Shorts cutdown together in one flow.</p>
            <div class="grid grid-2 mb-3">
              <div class="field">
                <label class="field-label">Video Topic</label>
                <input id="wf-topic" class="input" value="${ui.escapeHtml(topic)}" placeholder="e.g. Local AI on an 8GB Laptop" />
              </div>
              <div class="field">
                <label class="field-label">Video Format</label>
                <select id="wf-format" class="select">
                  ${['Deep Dive Tutorial', 'Storytelling Breakdown', 'Tool Comparison', 'Workflow Guide'].map((f) => `<option ${f === format ? 'selected' : ''}>${f}</option>`).join('')}
                </select>
              </div>
            </div>
            <div class="flex wrap gap-2 mb-4">
              ${['Local AI on an 8GB Laptop', 'How I Edit 2x Faster Solo', '₹0 Student Productivity Stack'].map((ex) => `
                <button class="btn btn-secondary btn-xs wf-ex" data-t="${ui.escapeHtml(ex)}">${ui.escapeHtml(ex)}</button>
              `).join('')}
            </div>
            <div class="flex justify-between items-center">
              <span class="text-xs text-muted">Active language: <strong>${ui.escapeHtml(language)}</strong></span>
              <button class="btn btn-primary" id="wf-go-2"><i data-lucide="wand-2"></i> Generate Complete Kit →</button>
            </div>
          </div>
        `;
      } else if (step === 2) {
        body.innerHTML = `
          <div class="grid grid-2 mb-4">
            <div class="card">
              <div class="card-title mb-2">Pick Your Best Title</div>
              <div class="flex-col gap-2">
                ${pack.titles.slice(0, 4).map((item) => {
                  const active = selectedTitle === item.title;
                  return `
                    <button class="wf-title-opt" data-title="${ui.escapeHtml(item.title)}" style="text-align:left;padding:11px 12px;border-radius:var(--radius-sm);border:1px solid ${active ? 'var(--accent-primary)' : 'var(--border-subtle)'};background:${active ? 'var(--bg-active)' : 'var(--bg-surface-2)'};">
                      <div class="flex items-center justify-between gap-2 mb-1">
                        <span class="badge badge-accent">${ui.escapeHtml(item.style)}</span>
                        <span class="text-xs text-muted tnum">${item.title.length} chars</span>
                      </div>
                      <div class="fw-600 text-sm">${ui.escapeHtml(item.title)}</div>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
            <div class="card flex-col justify-between">
              <div>
                <div class="card-title mb-2">Refine Your 5-Second Hook</div>
                <textarea id="wf-hook-ta" class="textarea" rows="5">${ui.escapeHtml(selectedHook)}</textarea>
                <div class="flex wrap gap-2 mt-3">
                  ${pack.hooks.slice(0, 3).map((h, i) => `
                    <button class="btn btn-secondary btn-xs wf-hook-preset" data-idx="${i}">Try ${ui.escapeHtml(h.format)}</button>
                  `).join('')}
                </div>
              </div>
              <div class="flex justify-between mt-4">
                <button class="btn btn-secondary btn-sm" id="wf-back-1">← Back</button>
                <button class="btn btn-primary btn-sm" id="wf-go-3">Next: Script &amp; Description →</button>
              </div>
            </div>
          </div>
        `;
      } else if (step === 3) {
        const words = (selectedHook + ' ' + scriptBody).trim().split(/\s+/).length;
        body.innerHTML = `
          <div class="grid grid-2 mb-4">
            <div class="card">
              <div class="card-header" style="margin-bottom:8px;">
                <div class="card-title">Script Outline &amp; Talking Points</div>
                <span class="badge badge-neutral tnum">${words} words</span>
              </div>
              <textarea id="wf-script-ta" class="textarea" rows="10">${ui.escapeHtml(scriptBody)}</textarea>
            </div>
            <div class="card flex-col justify-between">
              <div>
                <div class="card-header" style="margin-bottom:8px;">
                  <div class="card-title">Synced YouTube Description &amp; Chapters</div>
                  <button class="btn btn-ghost btn-xs" id="wf-copy-desc"><i data-lucide="copy"></i> Copy</button>
                </div>
                <textarea id="wf-desc-ta" class="textarea" rows="10">${ui.escapeHtml(descriptionBody)}</textarea>
              </div>
            </div>
          </div>
          <div class="flex justify-between">
            <button class="btn btn-secondary btn-sm" id="wf-back-2">← Back</button>
            <button class="btn btn-primary btn-sm" id="wf-go-4">Next: Thumbnail &amp; Ship →</button>
          </div>
        `;
      } else {
        body.innerHTML = `
          <div class="grid grid-2 mb-4">
            <div class="card">
              <div class="card-title mb-2">Thumbnail &amp; Title Pairing</div>
              <div class="thumb-canvas mb-3" style="background:linear-gradient(135deg, #2e1065 0%, #1e3a8a 100%);">
                <div class="thumb-canvas-overlay">
                  <div class="thumb-canvas-badge" style="background:#7c5cff;color:#fff;">${ui.escapeHtml(thumbBadge)}</div>
                  <div class="thumb-canvas-text" style="color:#fff;font-size:32px;">${ui.escapeHtml(thumbHeadline)}</div>
                </div>
              </div>
              <div class="grid grid-2">
                <div class="field"><label class="field-label">Thumbnail Words</label><input id="wf-th-head" class="input" value="${ui.escapeHtml(thumbHeadline)}" /></div>
                <div class="field"><label class="field-label">Badge</label><input id="wf-th-badge" class="input" value="${ui.escapeHtml(thumbBadge)}" /></div>
              </div>
              <div class="text-xs text-muted mt-2">Paired Title: <strong>${ui.escapeHtml(selectedTitle)}</strong></div>
            </div>

            <div class="card flex-col justify-between">
              <div>
                <div class="card-title mb-2">YouTube Shorts / Reels Cutdown</div>
                <textarea id="wf-shorts-ta" class="textarea" rows="6">${ui.escapeHtml(shortsDraft)}</textarea>
                <div class="text-xs text-muted mt-2">Everything in this kit is synced to your chosen language (${ui.escapeHtml(language)}).</div>
              </div>
              <div class="flex wrap justify-between gap-2 mt-4">
                <button class="btn btn-secondary btn-sm" id="wf-back-3">← Back</button>
                <button class="btn btn-primary btn-sm" id="wf-save-kit"><i data-lucide="check"></i> Save Full Kit to Plan &amp; Library</button>
              </div>
            </div>
          </div>
        `;
      }

      ui.renderIcons();

      // Stepper clicks
      root.querySelectorAll('.wf-step').forEach((b) => {
        b.addEventListener('click', () => { step = Number(b.dataset.step); render(); });
      });

      document.getElementById('wf-lang')?.addEventListener('change', (e) => {
        language = e.target.value;
        store().set({ language });
        regenerateAll();
        ui.toast(`Switched workflow to ${language}`, 'info');
        render();
      });

      // Step 1
      root.querySelectorAll('.wf-ex').forEach((b) => {
        b.addEventListener('click', () => {
          topic = b.dataset.t;
          document.getElementById('wf-topic').value = topic;
        });
      });
      document.getElementById('wf-go-2')?.addEventListener('click', () => {
        topic = document.getElementById('wf-topic').value.trim() || 'Local AI on an 8GB Laptop';
        format = document.getElementById('wf-format').value;
        regenerateAll();
        step = 2;
        render();
      });

      // Step 2
      root.querySelectorAll('.wf-title-opt').forEach((b) => {
        b.addEventListener('click', () => {
          selectedTitle = b.dataset.title;
          descriptionBody = buildDescription(topic, selectedTitle, language);
          render();
        });
      });
      document.getElementById('wf-hook-ta')?.addEventListener('input', (e) => { selectedHook = e.target.value; });
      root.querySelectorAll('.wf-hook-preset').forEach((b) => {
        b.addEventListener('click', () => {
          selectedHook = pack.hooks[Number(b.dataset.idx)].text;
          render();
        });
      });
      document.getElementById('wf-back-1')?.addEventListener('click', () => { step = 1; render(); });
      document.getElementById('wf-go-3')?.addEventListener('click', () => { step = 3; render(); });

      // Step 3
      document.getElementById('wf-script-ta')?.addEventListener('input', (e) => { scriptBody = e.target.value; });
      document.getElementById('wf-desc-ta')?.addEventListener('input', (e) => { descriptionBody = e.target.value; });
      document.getElementById('wf-copy-desc')?.addEventListener('click', () => ui.copyText(descriptionBody));
      document.getElementById('wf-back-2')?.addEventListener('click', () => { step = 2; render(); });
      document.getElementById('wf-go-4')?.addEventListener('click', () => { step = 4; render(); });

      // Step 4
      document.getElementById('wf-th-head')?.addEventListener('input', (e) => {
        thumbHeadline = e.target.value;
        const el = root.querySelector('.thumb-canvas-text');
        if (el) el.textContent = thumbHeadline;
      });
      document.getElementById('wf-th-badge')?.addEventListener('input', (e) => {
        thumbBadge = e.target.value;
        const el = root.querySelector('.thumb-canvas-badge');
        if (el) el.textContent = thumbBadge;
      });
      document.getElementById('wf-shorts-ta')?.addEventListener('input', (e) => { shortsDraft = e.target.value; });
      document.getElementById('wf-back-3')?.addEventListener('click', () => { step = 3; render(); });
      document.getElementById('wf-save-kit')?.addEventListener('click', () => {
        store().addKanbanTask({ title: selectedTitle, stage: 'Script', priority: 'High', notes: `${format} · ${language}` });
        store().addToLibrary({ type: 'Title', title: selectedTitle, language, content: `Hook: ${selectedHook}\n\nDescription:\n${descriptionBody}` });
        store().addToLibrary({ type: 'Script', title: `${selectedTitle} (Script)`, language, content: `${selectedHook}\n\n${scriptBody}` });
        store().addToLibrary({ type: 'Thumbnail', title: `${thumbHeadline} — ${selectedTitle}`, language, content: `Badge: ${thumbBadge}` });
        store().update((s) => {
          s.scriptDraft.title = selectedTitle;
          s.scriptDraft.language = language;
          s.scriptDraft.sections.hook = selectedHook;
        });
        ui.toast('Full Video Kit saved to Planner & Library!', 'success');
        window.StayCutNav.navigate('content-planner');
      });
    }

    render();
  };

  /* ========================================================================
     2. Title Lab
     ======================================================================== */
  window.StayCutViews.titleLab = function () {
    const ui = UI();
    const root = document.getElementById('app-content');

    function render() {
      const items = store().get().titleLabHistory;
      root.innerHTML = `
        <div class="page-header">
          <div>
            <h2 class="page-title">Title Lab</h2>
            <p class="page-subtitle">Test variations, check mobile character length, and compare your strongest packaging angles.</p>
          </div>
          <div class="page-actions">
            <button class="btn btn-secondary btn-sm" onclick="window.StayCutNav.navigate('ai-studio')"><i data-lucide="wand-2"></i> Generate More</button>
          </div>
        </div>

        <div class="card mb-4">
          <div class="flex wrap gap-2">
            <input id="tl-new-input" class="input" style="flex:1;min-width:240px;" placeholder="Write a title variation to test (ideal: 46–62 chars)..." />
            <select id="tl-new-style" class="select" style="width:auto;">
              <option>Curiosity</option><option>Educational</option><option>Storytelling</option><option>Documentary</option><option>Controversial</option>
            </select>
            <button class="btn btn-primary btn-sm" id="tl-add-btn"><i data-lucide="plus"></i> Add Variation</button>
          </div>
        </div>

        <div class="grid grid-2 mb-4">
          ${items.slice(0, 2).map((t, idx) => `
            <div class="card" style="border-color:rgba(124,92,255,0.3);">
              <div class="flex items-center justify-between mb-2">
                <span class="badge badge-accent">Comparison Slot ${idx === 0 ? 'A' : 'B'}</span>
                <span class="text-xs tnum ${t.title.length <= 62 ? 'delta-up' : 'badge-warning'}">${t.title.length} chars</span>
              </div>
              <div class="fw-600" style="font-size:15px;">${ui.escapeHtml(t.title)}</div>
              <div class="text-xs text-muted mt-2">Style: ${ui.escapeHtml(t.style)} · Clarity score: ${t.score}/100</div>
            </div>
          `).join('')}
        </div>

        <div class="card">
          <div class="card-header"><div class="card-title">Title History &amp; Saved Variations</div></div>
          <div class="flex-col gap-2">
            ${items.map((t) => `
              <div class="flex items-center justify-between gap-3 wrap" style="padding:10px 12px;background:var(--bg-surface-2);border-radius:var(--radius-sm);">
                <div style="flex:1;min-width:220px;">
                  <div class="fw-600 text-sm">${ui.escapeHtml(t.title)}</div>
                  <div class="text-xs text-muted mt-1">${ui.escapeHtml(t.style)} · ${t.title.length} chars · Clarity ${t.score}/100</div>
                </div>
                <div class="flex gap-2">
                  <button class="icon-btn tl-fav" data-id="${t.id}" title="Favourite">
                    <i data-lucide="star" style="${t.favorite ? 'color:#fbbf24;fill:#fbbf24;' : ''}"></i>
                  </button>
                  <button class="btn btn-ghost btn-xs tl-copy" data-text="${ui.escapeHtml(t.title)}">Copy</button>
                  <button class="btn btn-secondary btn-xs tl-save-lib" data-id="${t.id}">Save to Library</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
      ui.renderIcons();

      document.getElementById('tl-add-btn')?.addEventListener('click', () => {
        const val = document.getElementById('tl-new-input').value.trim();
        if (!val) return ui.toast('Enter a title to test', 'warning');
        const style = document.getElementById('tl-new-style').value;
        const lenScore = val.length >= 42 && val.length <= 64 ? 90 : 78;
        store().update((s) => {
          s.titleLabHistory.unshift({ id: 'tl-' + Date.now(), title: val, style, favorite: false, score: lenScore });
        });
        ui.toast('Added title variation', 'success');
        render();
      });

      root.querySelectorAll('.tl-fav').forEach((b) => {
        b.addEventListener('click', () => {
          store().update((s) => {
            const it = s.titleLabHistory.find((x) => x.id === b.dataset.id);
            if (it) it.favorite = !it.favorite;
          });
          render();
        });
      });

      root.querySelectorAll('.tl-copy').forEach((b) => b.addEventListener('click', () => ui.copyText(b.dataset.text)));

      root.querySelectorAll('.tl-save-lib').forEach((b) => {
        b.addEventListener('click', () => {
          const it = store().get().titleLabHistory.find((x) => x.id === b.dataset.id);
          if (!it) return;
          store().addToLibrary({ type: 'Title', title: it.title, content: `Style: ${it.style} | ${it.title.length} chars` });
          ui.toast('Saved to Content Library', 'success');
        });
      });
    }
    render();
  };

  /* ========================================================================
     3. Hook Lab
     ======================================================================== */
  window.StayCutViews.hookLab = function () {
    const ui = UI();
    const root = document.getElementById('app-content');

    function render() {
      const hooks = store().get().hookLabItems;
      root.innerHTML = `
        <div class="page-header">
          <div>
            <h2 class="page-title">Hook Lab</h2>
            <p class="page-subtitle">Refine your first 5–15 seconds, audit opening strength, and save proven hooks.</p>
          </div>
          <div class="page-actions">
            <button class="btn btn-primary btn-sm" id="hl-add-btn"><i data-lucide="plus"></i> New Hook</button>
          </div>
        </div>

        <div class="grid grid-2">
          ${hooks.map((h) => `
            <div class="card flex-col justify-between">
              <div>
                <div class="flex items-center justify-between mb-2">
                  <div class="flex gap-2">
                    <span class="badge badge-blue">${ui.escapeHtml(h.format)}</span>
                    <span class="badge badge-neutral">${ui.escapeHtml(h.language)}</span>
                  </div>
                  <button class="icon-btn hl-fav" data-id="${h.id}">
                    <i data-lucide="star" style="${h.favorite ? 'color:#fbbf24;fill:#fbbf24;' : ''}"></i>
                  </button>
                </div>
                <textarea class="textarea hl-edit" data-id="${h.id}" rows="3">${ui.escapeHtml(h.text)}</textarea>
                <div class="text-xs text-muted fw-600 mt-3 mb-2">OPENING STRENGTH CHECKLIST</div>
                <div class="flex wrap gap-2">
                  ${Object.entries({ curiosity: 'Creates curiosity', clearPromise: 'Clear promise', concise: 'Under 15s', zeroFluff: 'Zero filler' }).map(([k, label]) => `
                    <label class="badge ${h.checklist[k] ? 'badge-success' : 'badge-neutral'}" style="cursor:pointer;">
                      <input type="checkbox" class="hl-chk" data-id="${h.id}" data-key="${k}" ${h.checklist[k] ? 'checked' : ''} style="display:none;" />
                      ${h.checklist[k] ? '✓ ' : ''}${label}
                    </label>
                  `).join('')}
                </div>
              </div>
              <div class="flex gap-2 mt-3">
                <button class="btn btn-ghost btn-xs hl-copy" data-id="${h.id}"><i data-lucide="copy"></i> Copy</button>
                <button class="btn btn-secondary btn-xs hl-save" data-id="${h.id}">Save to Library</button>
              </div>
            </div>
          `).join('')}
        </div>
      `;
      ui.renderIcons();

      document.getElementById('hl-add-btn')?.addEventListener('click', () => {
        store().update((s) => {
          s.hookLabItems.unshift({
            id: 'hl-' + Date.now(),
            format: 'First 5-Second Hook',
            language: s.language || 'English',
            text: 'Write your opening line here — start directly with the tension or payoff.',
            favorite: false,
            checklist: { curiosity: true, clearPromise: true, concise: true, zeroFluff: false }
          });
        });
        render();
      });

      root.querySelectorAll('.hl-edit').forEach((ta) => {
        ta.addEventListener('input', () => {
          store().update((s) => {
            const it = s.hookLabItems.find((x) => x.id === ta.dataset.id);
            if (it) it.text = ta.value;
          });
        });
      });

      root.querySelectorAll('.hl-chk').forEach((chk) => {
        chk.addEventListener('change', () => {
          store().update((s) => {
            const it = s.hookLabItems.find((x) => x.id === chk.dataset.id);
            if (it) it.checklist[chk.dataset.key] = chk.checked;
          });
          render();
        });
      });

      root.querySelectorAll('.hl-fav').forEach((b) => {
        b.addEventListener('click', () => {
          store().update((s) => {
            const it = s.hookLabItems.find((x) => x.id === b.dataset.id);
            if (it) it.favorite = !it.favorite;
          });
          render();
        });
      });

      root.querySelectorAll('.hl-copy').forEach((b) => {
        b.addEventListener('click', () => {
          const it = store().get().hookLabItems.find((x) => x.id === b.dataset.id);
          if (it) ui.copyText(it.text);
        });
      });

      root.querySelectorAll('.hl-save').forEach((b) => {
        b.addEventListener('click', () => {
          const it = store().get().hookLabItems.find((x) => x.id === b.dataset.id);
          if (!it) return;
          store().addToLibrary({ type: 'Hook', title: it.format, language: it.language, content: it.text });
          ui.toast('Hook saved to Content Library', 'success');
        });
      });
    }
    render();
  };

  /* ========================================================================
     4. Script Studio
     ======================================================================== */
  window.StayCutViews.scriptStudio = function () {
    const ui = UI();
    const root = document.getElementById('app-content');

    function calcStats(sections) {
      const text = Object.values(sections).join(' ').trim();
      const words = text ? text.split(/\s+/).length : 0;
      const mins = Math.max(1, Math.round((words / 135) * 10) / 10);
      return { words, mins };
    }

    function render() {
      const draft = store().get().scriptDraft;
      const stats = calcStats(draft.sections);
      const sectionMeta = [
        { key: 'hook', label: '1. Hook (0:00 – 0:25)' },
        { key: 'context', label: '2. Context & Stakes' },
        { key: 'main1', label: '3. Main Section 1' },
        { key: 'main2', label: '4. Main Section 2' },
        { key: 'conclusion', label: '5. Conclusion & Honest Takeaway' },
        { key: 'cta', label: '6. Call to Action (CTA)' }
      ];

      root.innerHTML = `
        <div class="page-header">
          <div>
            <h2 class="page-title">Script Studio</h2>
            <p class="page-subtitle">Structured long-form script editor with section-level regeneration and pacing estimates.</p>
          </div>
          <div class="page-actions">
            <span class="badge badge-neutral tnum" id="ss-stats">${stats.words} words · ~${stats.mins} min</span>
            <button class="btn btn-secondary btn-sm" id="ss-save-btn"><i data-lucide="bookmark"></i> Save Draft</button>
            <button class="btn btn-primary btn-sm" id="ss-export-btn"><i data-lucide="download"></i> Export .txt</button>
          </div>
        </div>

        <div class="card mb-4">
          <div class="grid grid-3">
            <div class="field">
              <label class="field-label">Script Title</label>
              <input id="ss-title" class="input" value="${ui.escapeHtml(draft.title)}" />
            </div>
            <div class="field">
              <label class="field-label">Language</label>
              <select id="ss-lang" class="select">
                <option value="English" ${draft.language === 'English' ? 'selected' : ''}>English</option>
                <option value="Hindi" ${draft.language === 'Hindi' ? 'selected' : ''}>Hindi</option>
                <option value="Marathi" ${draft.language === 'Marathi' ? 'selected' : ''}>Marathi</option>
              </select>
            </div>
            <div class="field">
              <label class="field-label">Tone</label>
              <select id="ss-tone" class="select">
                <option value="Practical Mentor" ${draft.tone === 'Practical Mentor' ? 'selected' : ''}>Practical Mentor</option>
                <option value="Crisp Documentary" ${draft.tone === 'Crisp Documentary' ? 'selected' : ''}>Crisp Documentary</option>
                <option value="Conversational" ${draft.tone === 'Conversational' ? 'selected' : ''}>Conversational</option>
              </select>
            </div>
          </div>
        </div>

        <div class="flex-col gap-3">
          ${sectionMeta.map((sec) => `
            <div class="card">
              <div class="card-header" style="margin-bottom:8px;">
                <span class="fw-600 text-sm">${sec.label}</span>
                <button class="btn btn-ghost btn-xs ss-regen" data-key="${sec.key}"><i data-lucide="refresh-cw"></i> Regenerate Section</button>
              </div>
              <textarea class="textarea ss-sec-input" data-key="${sec.key}" rows="3">${ui.escapeHtml(draft.sections[sec.key] || '')}</textarea>
            </div>
          `).join('')}
        </div>
      `;
      ui.renderIcons();

      function syncField(id, prop) {
        document.getElementById(id)?.addEventListener('input', (e) => {
          store().update((s) => { s.scriptDraft[prop] = e.target.value; });
        });
      }
      syncField('ss-title', 'title');
      syncField('ss-lang', 'language');
      syncField('ss-tone', 'tone');

      root.querySelectorAll('.ss-sec-input').forEach((ta) => {
        ta.addEventListener('input', () => {
          store().update((s) => { s.scriptDraft.sections[ta.dataset.key] = ta.value; });
          const stNow = calcStats(store().get().scriptDraft.sections);
          document.getElementById('ss-stats').textContent = `${stNow.words} words · ~${stNow.mins} min`;
        });
      });

      root.querySelectorAll('.ss-regen').forEach((btn) => {
        btn.addEventListener('click', () => {
          const d = store().get().scriptDraft;
          const pack = langPack(d.language, d.title);
          const k = btn.dataset.key;
          const replacement = k === 'hook' ? pack.hooks[0].text : `[${d.tone} · ${d.language}] Refined ${k} for "${d.title}": Focus on one concrete viewer takeaway and real-world proof.`;
          store().update((s) => { s.scriptDraft.sections[k] = replacement; });
          ui.toast(`Regenerated ${k} (${d.language})`, 'success');
          render();
        });
      });

      document.getElementById('ss-save-btn')?.addEventListener('click', () => {
        const d = store().get().scriptDraft;
        const full = Object.entries(d.sections).map(([k, v]) => `[${k.toUpperCase()}]\n${v}`).join('\n\n');
        store().addToLibrary({ type: 'Script', title: d.title, language: d.language, content: full });
        ui.toast('Script draft saved to Content Library', 'success');
      });

      document.getElementById('ss-export-btn')?.addEventListener('click', () => {
        const d = store().get().scriptDraft;
        const full = `${d.title}\nLanguage: ${d.language} | Tone: ${d.tone}\n\n` + Object.entries(d.sections).map(([k, v]) => `## ${k.toUpperCase()}\n${v}`).join('\n\n');
        const blob = new Blob([full], { type: 'text/plain;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'staycut-script.txt';
        a.click();
        ui.toast('Exported script as staycut-script.txt', 'success');
      });
    }
    render();
  };

  /* ========================================================================
     5. Thumbnail Studio
     ======================================================================== */
  window.StayCutViews.thumbnailStudio = function () {
    const ui = UI();
    const root = document.getElementById('app-content');

    let state = {
      headline: 'FREE LOCAL AI',
      badge: 'NO ₹1,600/MO',
      pairedTitle: 'I Built My Own Local AI Assistant Without Paying ₹1,600/Month',
      bg: 'linear-gradient(135deg, #2e1065 0%, #1e3a8a 100%)',
      textColor: '#ffffff',
      fontSize: 36,
      align: 'left',
      uploadedImg: ''
    };

    function render() {
      root.innerHTML = `
        <div class="page-header">
          <div>
            <h2 class="page-title">Thumbnail Studio</h2>
            <p class="page-subtitle">Plan composition, test title + thumbnail pairing, and compare A/B packaging layouts.</p>
          </div>
          <div class="page-actions">
            <button class="btn btn-primary btn-sm" id="th-save-btn"><i data-lucide="bookmark"></i> Save Concept to Library</button>
          </div>
        </div>

        ${ui.demoBanner('Interactive mock canvas for planning & pairing. AI image generation is a future integration and is not connected in this prototype.')}

        <div class="grid grid-2-1 mb-4">
          <div class="card">
            <div class="card-header">
              <div>
                <div class="card-title">Live 16:9 Canvas Preview</div>
                <div class="card-subtitle">Keep text to 2–4 punchy words for mobile feed readability</div>
              </div>
              <span class="badge badge-neutral">1280 × 720</span>
            </div>
            <div class="thumb-canvas" style="background:${state.bg};text-align:${state.align};justify-content:${state.align === 'center' ? 'center' : 'flex-start'};">
              ${state.uploadedImg ? `<img src="${state.uploadedImg}" class="thumb-canvas-bg-img" alt="Uploaded background" />` : ''}
              <div class="thumb-canvas-overlay">
                ${state.badge ? `<div class="thumb-canvas-badge" style="background:#7c5cff;color:#fff;">${ui.escapeHtml(state.badge)}</div>` : ''}
                <div class="thumb-canvas-text" style="color:${state.textColor};font-size:${state.fontSize}px;">${ui.escapeHtml(state.headline)}</div>
              </div>
            </div>
            <div class="mt-3" style="padding:10px 12px;background:var(--bg-surface-2);border-radius:var(--radius-sm);">
              <div class="text-xs text-muted">PAIRED YOUTUBE TITLE</div>
              <div class="fw-600 text-sm mt-1">${ui.escapeHtml(state.pairedTitle)}</div>
            </div>
          </div>

          <div class="card flex-col gap-3">
            <div class="card-title">Canvas Controls</div>
            <div class="field">
              <label class="field-label">Overlay Headline (2–4 words)</label>
              <input id="th-headline" class="input" value="${ui.escapeHtml(state.headline)}" />
            </div>
            <div class="field">
              <label class="field-label">Accent Badge</label>
              <input id="th-badge" class="input" value="${ui.escapeHtml(state.badge)}" />
            </div>
            <div class="field">
              <label class="field-label">Paired Video Title</label>
              <input id="th-title" class="input" value="${ui.escapeHtml(state.pairedTitle)}" />
            </div>
            <div class="grid grid-2">
              <div class="field">
                <label class="field-label">Text Size (${state.fontSize}px)</label>
                <input id="th-size" type="range" min="24" max="54" value="${state.fontSize}" />
              </div>
              <div class="field">
                <label class="field-label">Alignment</label>
                <select id="th-align" class="select">
                  <option value="left" ${state.align === 'left' ? 'selected' : ''}>Left</option>
                  <option value="center" ${state.align === 'center' ? 'selected' : ''}>Center</option>
                </select>
              </div>
            </div>
            <div class="field">
              <label class="field-label">Background Preset</label>
              <div class="flex gap-2">
                ${[
                  'linear-gradient(135deg, #2e1065 0%, #1e3a8a 100%)',
                  'linear-gradient(135deg, #0f172a 0%, #3b0764 100%)',
                  'linear-gradient(135deg, #18181b 0%, #1d4ed8 100%)',
                  'linear-gradient(135deg, #09090b 0%, #312e81 100%)'
                ].map((bg, i) => `<button class="btn btn-secondary btn-xs th-bg-btn" data-bg="${bg}">Theme ${i + 1}</button>`).join('')}
              </div>
            </div>
            <div class="field">
              <label class="field-label">Upload Custom Background Image</label>
              <input id="th-upload" type="file" accept="image/*" class="input" style="padding:5px;" />
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div class="card-title">Side-by-Side Concept Comparison &amp; Composition Tips</div>
          </div>
          <div class="grid grid-2">
            <div style="padding:12px;background:var(--bg-surface-2);border-radius:var(--radius-sm);">
              <span class="badge badge-accent mb-2">Concept A (Current)</span>
              <div class="fw-600 text-sm">${ui.escapeHtml(state.headline)} + ${ui.escapeHtml(state.badge)}</div>
              <p class="text-xs text-secondary mt-1">Strong contrast, zero clutter, complements title without repeating the exact same words.</p>
            </div>
            <div style="padding:12px;background:var(--bg-surface-2);border-radius:var(--radius-sm);">
              <span class="badge badge-blue mb-2">Concept B (Alternative)</span>
              <div class="fw-600 text-sm">8GB RAM TEST + Laptop Visual</div>
              <p class="text-xs text-secondary mt-1">Subject on right third, 3-word bold claim on left. Avoid placing text in bottom-right (duration badge).</p>
            </div>
          </div>
        </div>
      `;
      ui.renderIcons();

      document.getElementById('th-headline')?.addEventListener('input', (e) => { state.headline = e.target.value; render(); });
      document.getElementById('th-badge')?.addEventListener('input', (e) => { state.badge = e.target.value; render(); });
      document.getElementById('th-title')?.addEventListener('input', (e) => { state.pairedTitle = e.target.value; });
      document.getElementById('th-size')?.addEventListener('input', (e) => { state.fontSize = Number(e.target.value); render(); });
      document.getElementById('th-align')?.addEventListener('change', (e) => { state.align = e.target.value; render(); });

      root.querySelectorAll('.th-bg-btn').forEach((b) => {
        b.addEventListener('click', () => { state.bg = b.dataset.bg; render(); });
      });

      document.getElementById('th-upload')?.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => { state.uploadedImg = reader.result; render(); };
        reader.readAsDataURL(file);
      });

      document.getElementById('th-save-btn')?.addEventListener('click', () => {
        store().addToLibrary({
          type: 'Thumbnail',
          title: `${state.headline} — Thumbnail Concept`,
          content: `Badge: ${state.badge}\nPaired Title: ${state.pairedTitle}`
        });
        ui.toast('Thumbnail concept saved to Content Library', 'success');
      });
    }
    render();
  };

  /* ========================================================================
     6. Content Repurposing
     ======================================================================== */
  window.StayCutViews.contentRepurposing = function () {
    const ui = UI();
    const root = document.getElementById('app-content');
    let sourceTitle = 'I Built My Own Local AI Assistant Without Paying ₹1,600/Month';
    let platform = 'YouTube Shorts';
    let lang = store().get().language || 'English';

    function generateRepurpose() {
      if (platform === 'YouTube Shorts') {
        return {
          title: '30-Sec Short: Stop Paying ₹1,600/Mo for AI',
          body: lang === 'Hindi'
            ? `[0–3s] हर महीने AI पर ₹1,600 खर्च करना बंद कीजिए।\n[3–18s] मैंने एक साधारण 8GB लैपटॉप पर लोकल AI सेटअप किया — इंटरनेट के बिना भी चलता है।\n[18–30s] पूरा सेटअप और स्पीड टेस्ट चैनल के लेटेस्ट वीडियो में है।`
            : `[0–3s] Stop paying ₹1,600/month for AI tools.\n[3–18s] Here is a local AI assistant running offline on an 8GB laptop.\n[18–30s] Full setup and honest benchmarks are in the pinned video.`
        };
      }
      if (platform === 'Instagram Reels') {
        return {
          title: 'Instagram Reels Caption + Hook',
          body: `Tested running private AI locally on an 8GB laptop so students & creators can skip expensive monthly subscriptions.\n\nComment "LOCAL" if you want the model checklist.\n\n#CreatorWorkflow #AIToolsIndia #SoloCreator`
        };
      }
      if (platform === 'Community Post') {
        return {
          title: 'YouTube Community Poll + Post',
          body: `Quick poll for our next build: Would you rather see a ₹0 Student AI Stack on an 8GB laptop, or a Hindi + Marathi voice-note-to-script workflow? Vote below!`
        };
      }
      return {
        title: 'Video Description & Chapter Timestamps',
        body: `In this video, we test "${sourceTitle}" on everyday creator hardware without cloud API bills.\n\nChapters:\n00:00 Why monthly AI bills add up\n01:40 Hardware & 8GB RAM reality check\n05:20 Live Hinglish scripting benchmark\n09:45 Honest trade-offs & who should switch`
      };
    }

    function render() {
      const out = generateRepurpose();
      root.innerHTML = `
        <div class="page-header">
          <div>
            <h2 class="page-title">Content Repurposing</h2>
            <p class="page-subtitle">Turn one long-form video concept into Shorts, Reels, Community polls, and chapters.</p>
          </div>
        </div>

        ${ui.demoBanner('Simulated repurposing generator from text concepts/notes. Automatic video transcription and video rendering are not connected.')}

        <div class="grid grid-2">
          <div class="card flex-col gap-3">
            <div class="card-title">Source Long-Form Video</div>
            <div class="field">
              <label class="field-label">Video Title or Summary</label>
              <input id="rep-title" class="input" value="${ui.escapeHtml(sourceTitle)}" />
            </div>
            <div class="grid grid-2">
              <div class="field">
                <label class="field-label">Target Format</label>
                <select id="rep-platform" class="select">
                  ${['YouTube Shorts', 'Instagram Reels', 'Community Post', 'Description & Chapters'].map((p) => `<option ${p === platform ? 'selected' : ''}>${p}</option>`).join('')}
                </select>
              </div>
              <div class="field">
                <label class="field-label">Language</label>
                <select id="rep-lang" class="select">
                  <option ${lang === 'English' ? 'selected' : ''}>English</option>
                  <option ${lang === 'Hindi' ? 'selected' : ''}>Hindi</option>
                  <option ${lang === 'Marathi' ? 'selected' : ''}>Marathi</option>
                </select>
              </div>
            </div>
            <button class="btn btn-primary btn-sm" id="rep-gen-btn"><i data-lucide="repeat"></i> Generate Repurposed Asset</button>
          </div>

          <div class="card flex-col gap-3">
            <div class="card-header" style="margin-bottom:0;">
              <div class="card-title">${ui.escapeHtml(out.title)}</div>
              <div class="flex gap-2">
                <button class="btn btn-ghost btn-xs" id="rep-copy"><i data-lucide="copy"></i> Copy</button>
                <button class="btn btn-secondary btn-xs" id="rep-save">Save to Library</button>
              </div>
            </div>
            <textarea id="rep-output" class="textarea" rows="8">${ui.escapeHtml(out.body)}</textarea>
          </div>
        </div>
      `;
      ui.renderIcons();

      document.getElementById('rep-gen-btn')?.addEventListener('click', () => {
        sourceTitle = document.getElementById('rep-title').value.trim() || sourceTitle;
        platform = document.getElementById('rep-platform').value;
        lang = document.getElementById('rep-lang').value;
        render();
        ui.toast(`Generated ${platform} draft`, 'success');
      });

      document.getElementById('rep-copy')?.addEventListener('click', () => {
        ui.copyText(document.getElementById('rep-output').value);
      });

      document.getElementById('rep-save')?.addEventListener('click', () => {
        store().addToLibrary({
          type: 'Draft',
          title: out.title,
          language: lang,
          content: document.getElementById('rep-output').value
        });
        ui.toast('Saved repurposed draft to Content Library', 'success');
      });
    }
    render();
  };
})();
