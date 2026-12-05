/* ==========================================================================
   StayCut — AI Production Crew Mission Runner & Channel Onboarding Demo
   ========================================================================== */

window.StayCutCrew = (function () {
  const UI = () => window.StayCutUI;
  const store = () => window.StayCutStore;

  const CREW = [
    { id: 'strategist', role: 'Content Strategist', nav: 'channel-intelligence', icon: 'sparkles', task: 'Aligning with Channel DNA & audience gap' },
    { id: 'researcher', role: 'Researcher', nav: 'content-research', icon: 'compass', task: 'Finding viewer questions & proof points' },
    { id: 'packager', role: 'Title & Hook Specialist', nav: 'title-lab', icon: 'type', task: 'Crafting curiosity titles & 5-sec hook' },
    { id: 'scriptwriter', role: 'Scriptwriter', nav: 'script-studio', icon: 'file-text', task: 'Structuring story arc & talking points' },
    { id: 'thumbnail', role: 'Thumbnail Director', nav: 'thumbnail-studio', icon: 'image', task: 'Designing 3-word visual concept' },
    { id: 'producer', role: 'Production Manager', nav: 'content-planner', icon: 'kanban', task: 'Preparing Kanban card & schedule' }
  ];

  function buildMissionOutput(topic, lang) {
    const t = topic || 'Local AI on an 8GB Laptop';
    if (lang === 'Hindi') {
      return {
        strategy: `Cost-saving applied demo — यह फॉर्मेट आपके चैनल पर औसत से +81% बेहतर चलता है।`,
        titles: [
          `${t}: बिना ₹1,600 खर्च किए पूरा सिस्टम कैसे चलाएं?`,
          `मैंने अपने पुराने लैपटॉप पर ${t} टेस्ट किया — असली नतीजे`,
          `स्टूडेंट्स और क्रिएटर्स के लिए ${t} का सबसे आसान गाइड`
        ],
        hook: `अगर आप हर महीने AI टूल्स पर ₹1,600 खर्च कर रहे हैं, तो अगले 60 सेकंड आपके पैसे बचा सकते हैं।`,
        outline: [
          `0:00 Hook — ${t} का लाइव प्रूफ`,
          `0:30 Problem — महँगे डॉलर प्लान्स की दिक्कत`,
          `2:00 Live Build — स्टेप-बाय-स्टेप सेटअप`,
          `6:30 Honest Trade-offs & CTA`
        ],
        thumbConcept: `3 words: "FREE LOCAL AI" · High-contrast dark purple + laptop RAM meter`
      };
    }
    if (lang === 'Marathi') {
      return {
        strategy: `Practical regional walkthrough — मराठीत स्पष्ट आणि विश्वासार्ह प्रात्यक्षिक जास्त पाहिले जाते.`,
        titles: [
          `${t}: एकही रुपया न खर्चता स्वतःची सिस्टिम कशी बनवायची?`,
          `${t} चा ७ दिवसांचा खरा अनुभव (फायदे आणि मर्यादा)`,
          `विद्यार्थी आणि क्रिएटर्ससाठी ${t} ची सोपी पद्धत`
        ],
        hook: `तुम्ही दरमहा AI टूल्सवर पैसे खर्च करत असाल, तर पुढचे ३० सेकंद तुमचे हजारो रुपये वाचवू शकतात.`,
        outline: [
          `0:00 Hook — ${t} थेट प्रात्यक्षिक`,
          `0:30 Context — बजेट आणि वेळेची अडचण`,
          `2:00 Step-by-step Demo — मोफत सेटअप`,
          `6:30 Summary & Viewer Question`
        ],
        thumbConcept: `3 words: "मोफत AI सेटअप" · Clean dark backdrop + bold yellow accent`
      };
    }
    return {
      strategy: `Applied cost-saving build — this format averages +81% above your channel baseline.`,
      titles: [
        `I Tested ${t} for 7 Days — Here Is What Actually Works`,
        `Stop Paying ₹1,600/Month: Build ${t} Yourself`,
        `Can ${t} Replace Paid Cloud Tools? Honest Benchmark`
      ],
      hook: `If you spend ₹1,600 every month on AI subscriptions, this 10-minute setup on ${t} might replace half your stack.`,
      outline: [
        `0:00 Hook — Show the finished result of ${t} immediately`,
        `0:35 Stakes — Why monthly cloud bills hurt solo creators`,
        `2:00 Live Stress Test — Real workflow + honest benchmarks`,
        `7:30 Trade-offs & CTA — Who should switch today`
      ],
      thumbConcept: `3 words: "FREE LOCAL AI" · Dark violet backdrop + clean hardware visual`
    };
  }

  function openCrewMissionModal(initialTopic = 'Local AI on an 8GB Laptop') {
    const ui = UI();
    const currentLang = store().get().language || 'English';

    ui.openModal({
      title: 'Run Full AI Production Crew',
      large: true,
      body: `
        <p class="text-sm text-secondary">Enter one video idea. All 6 specialist crew roles will collaborate to produce a complete, shoot-ready brief.</p>
        <div class="grid grid-3" style="align-items:end;">
          <div class="field" style="grid-column: span 2;">
            <label class="field-label">Video Topic</label>
            <input id="crew-topic" class="input" value="${ui.escapeHtml(initialTopic)}" placeholder="e.g. How I Edit 2x Faster as a Solo Creator" />
          </div>
          <div class="field">
            <label class="field-label">Language</label>
            <select id="crew-lang" class="select">
              <option value="English" ${currentLang === 'English' ? 'selected' : ''}>English</option>
              <option value="Hindi" ${currentLang === 'Hindi' ? 'selected' : ''}>Hindi (हिन्दी)</option>
              <option value="Marathi" ${currentLang === 'Marathi' ? 'selected' : ''}>Marathi (मराठी)</option>
            </select>
          </div>
        </div>
        <div id="crew-pipeline" class="grid grid-3" style="gap:10px;">
          ${CREW.map((c) => `
            <div class="crew-step-box" data-crew="${c.id}" style="padding:10px 12px;background:var(--bg-surface-2);border:1px solid var(--border-subtle);border-radius:var(--radius-sm);">
              <div class="flex items-center justify-between mb-1">
                <span class="fw-600 text-xs">${c.role}</span>
                <span class="badge badge-neutral crew-status">Ready</span>
              </div>
              <div class="text-xs text-muted">${c.task}</div>
            </div>
          `).join('')}
        </div>
        <div id="crew-result" class="hidden"></div>
      `,
      footer: `
        <button class="btn btn-secondary btn-sm" id="crew-close">Close</button>
        <button class="btn btn-primary btn-sm" id="crew-run-btn"><i data-lucide="play"></i> Assemble Crew &amp; Generate</button>
      `,
      onMount(modal) {
        modal.querySelector('#crew-close').onclick = ui.closeModal;
        const runBtn = modal.querySelector('#crew-run-btn');
        const resEl = modal.querySelector('#crew-result');
        let latestMission = null;

        runBtn.onclick = () => {
          const topic = modal.querySelector('#crew-topic').value.trim() || 'Local AI on an 8GB Laptop';
          const lang = modal.querySelector('#crew-lang').value;
          runBtn.disabled = true;
          runBtn.innerHTML = 'Crew working...';
          resEl.classList.add('hidden');

          const boxes = [...modal.querySelectorAll('.crew-step-box')];
          boxes.forEach((b) => {
            b.style.borderColor = 'var(--border-subtle)';
            const st = b.querySelector('.crew-status');
            st.className = 'badge badge-neutral crew-status';
            st.textContent = 'Queued';
          });

          boxes.forEach((b, idx) => {
            setTimeout(() => {
              b.style.borderColor = 'var(--accent-primary)';
              const st = b.querySelector('.crew-status');
              st.className = 'badge badge-success crew-status';
              st.textContent = 'Done';

              if (idx === boxes.length - 1) {
                latestMission = { topic, lang, out: buildMissionOutput(topic, lang) };
                const o = latestMission.out;
                resEl.innerHTML = `
                  <div class="divider"></div>
                  <div class="flex items-center justify-between mb-2">
                    <span class="fw-600">Complete Production Brief (${ui.escapeHtml(lang)})</span>
                    <button class="btn btn-primary btn-xs" id="crew-save-all"><i data-lucide="check"></i> Save All to Planner &amp; Library</button>
                  </div>
                  <div class="grid grid-2" style="gap:10px;">
                    <div style="padding:10px 12px;background:var(--bg-surface-2);border-radius:var(--radius-sm);">
                      <div class="text-xs text-muted fw-600 mb-1">TOP TITLES</div>
                      <ul class="text-xs" style="padding-left:15px;line-height:1.6;">
                        ${o.titles.map((t) => `<li>${ui.escapeHtml(t)}</li>`).join('')}
                      </ul>
                    </div>
                    <div style="padding:10px 12px;background:var(--bg-surface-2);border-radius:var(--radius-sm);">
                      <div class="text-xs text-muted fw-600 mb-1">5-SECOND HOOK</div>
                      <div class="text-xs" style="line-height:1.55;">${ui.escapeHtml(o.hook)}</div>
                      <div class="text-xs text-muted fw-600 mt-2 mb-1">THUMBNAIL DIRECTION</div>
                      <div class="text-xs">${ui.escapeHtml(o.thumbConcept)}</div>
                    </div>
                  </div>
                  <div style="padding:10px 12px;background:var(--bg-surface-2);border-radius:var(--radius-sm);margin-top:10px;">
                    <div class="text-xs text-muted fw-600 mb-1">SCRIPT OUTLINE &amp; STRATEGY</div>
                    <div class="text-xs text-secondary mb-1">${ui.escapeHtml(o.strategy)}</div>
                    <div class="text-xs">${o.outline.map(ui.escapeHtml).join(' · ')}</div>
                  </div>
                `;
                resEl.classList.remove('hidden');
                ui.renderIcons();
                runBtn.disabled = false;
                runBtn.innerHTML = '<i data-lucide="refresh-cw"></i> Re-run Crew';
                ui.renderIcons();

                modal.querySelector('#crew-save-all')?.addEventListener('click', () => {
                  const m = latestMission;
                  store().addKanbanTask({ title: m.out.titles[0], stage: 'Outline', priority: 'High', notes: m.out.strategy });
                  store().addToLibrary({ type: 'Title', title: m.out.titles[0], language: m.lang, content: `Generated by AI Crew for "${m.topic}"` });
                  store().addToLibrary({ type: 'Hook', title: `5-Sec Hook: ${m.topic}`, language: m.lang, content: m.out.hook });
                  store().update((s) => {
                    s.scriptDraft.title = m.out.titles[0];
                    s.scriptDraft.language = m.lang;
                    s.scriptDraft.sections.hook = m.out.hook;
                  });
                  ui.closeModal();
                  ui.toast('Saved full crew brief to Planner, Library & Script Studio!', 'success');
                });
              }
            }, (idx + 1) * 280);
          });
        };
      }
    });
  }

  function openConnectChannelModal() {
    const ui = UI();
    ui.openModal({
      title: 'Connect YouTube Channel (Demo)',
      body: `
        <p class="text-sm text-secondary">Paste any channel handle to simulate StayCut's Channel DNA scan and AI Crew setup.</p>
        <div class="field">
          <label class="field-label">YouTube Handle</label>
          <input id="cc-handle" class="input" value="@aaravcreates" placeholder="@yourchannel" />
        </div>
        <div class="flex wrap gap-2">
          <button class="btn btn-secondary btn-xs cc-preset" data-h="@aaravcreates">@aaravcreates (Tech · HI/EN)</button>
          <button class="btn btn-secondary btn-xs cc-preset" data-h="@aaravmarathi">@aaravmarathi (Regional · Marathi)</button>
        </div>
      `,
      footer: `
        <button class="btn btn-secondary btn-sm" id="cc-cancel">Cancel</button>
        <button class="btn btn-primary btn-sm" id="cc-scan"><i data-lucide="sparkles"></i> Scan Channel</button>
      `,
      onMount(modal) {
        modal.querySelector('#cc-cancel').onclick = ui.closeModal;
        modal.querySelectorAll('.cc-preset').forEach((b) => {
          b.onclick = () => { modal.querySelector('#cc-handle').value = b.dataset.h; };
        });
        modal.querySelector('#cc-scan').onclick = () => {
          const handle = modal.querySelector('#cc-handle').value.trim() || '@aaravcreates';
          const wsId = handle.includes('marathi') ? 'ws-marathi-lab' : 'ws-aarav';
          store().set({ activeWorkspaceId: wsId });
          ui.closeModal();
          ui.toast(`Channel DNA synced for ${handle} (Demo)`, 'success');
          window.StayCutNav.navigate('overview');
        };
      }
    });
  }

  return {
    CREW,
    openCrewMissionModal,
    openConnectChannelModal
  };
})();
