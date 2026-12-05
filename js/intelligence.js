/* ==========================================================================
   StayCut — Channel Intelligence & Competitor Intelligence
   ========================================================================== */

window.StayCutViews = window.StayCutViews || {};

window.StayCutViews.channelIntelligence = function () {
  const UI = window.StayCutUI;
  const D = window.StayCutData;
  const dna = D.channelDNA;
  const ti = D.titleIntelligence;
  const root = document.getElementById('app-content');

  const sortedByViews = [...D.videos].sort((a, b) => b.views - a.views);
  const topVideos = sortedByViews.slice(0, 3);
  const weakVideos = sortedByViews.slice(-2);

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h2 class="page-title">Channel Intelligence</h2>
        <p class="page-subtitle">Deep structural analysis of your channel identity, packaging patterns, content gaps, and growth hypotheses.</p>
      </div>
      <div class="page-actions">
        <button class="btn btn-secondary btn-sm" id="ci-reanalyze-btn"><i data-lucide="refresh-cw"></i> Re-run Analysis</button>
        <button class="btn btn-primary btn-sm" id="ci-to-studio-btn"><i data-lucide="wand-2"></i> Open AI Studio</button>
      </div>
    </div>

    ${UI.demoBanner('Channel DNA and recommendations are synthesized from the Aarav Creates demo catalog. Expected benefits are framed as hypotheses, not guarantees.')}

    <!-- Channel DNA -->
    <div class="card mb-4">
      <div class="card-header">
        <div>
          <div class="card-title">Channel DNA</div>
          <div class="card-subtitle">Core positioning and recurring creative signatures</div>
        </div>
        <span class="badge badge-accent">Identity Profile</span>
      </div>
      <div class="grid grid-3">
        <div class="field">
          <span class="text-xs text-muted">MAIN NICHE</span>
          <div class="fw-600">${UI.escapeHtml(dna.mainNiche)}</div>
          <span class="text-xs text-muted mt-2">SUB-NICHES</span>
          <div class="flex wrap gap-2">${dna.subNiches.map((s) => `<span class="badge badge-neutral">${UI.escapeHtml(s)}</span>`).join('')}</div>
        </div>
        <div class="field">
          <span class="text-xs text-muted">AUDIENCE POSITIONING</span>
          <div class="text-sm text-secondary">${UI.escapeHtml(dna.audiencePositioning)}</div>
          <span class="text-xs text-muted mt-2">CONTENT STYLE</span>
          <div class="text-sm">${UI.escapeHtml(dna.contentStyle)}</div>
        </div>
        <div class="field">
          <span class="text-xs text-muted">RECURRING THEMES</span>
          <div class="flex wrap gap-2">${dna.recurringThemes.map((t) => `<span class="badge badge-blue">${UI.escapeHtml(t)}</span>`).join('')}</div>
          <span class="text-xs text-muted mt-2">PUBLISHING PATTERN</span>
          <div class="text-sm text-secondary">${UI.escapeHtml(dna.publishingPattern)}</div>
        </div>
      </div>
    </div>

    <!-- Content Performance Intelligence -->
    <div class="grid grid-2 mb-4">
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Topic &amp; Format Performance</div>
            <div class="card-subtitle">Average views by content category (demo catalog)</div>
          </div>
        </div>
        <div class="chart-box"><canvas id="ci-topic-chart"></canvas></div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Best vs Weak Performing Videos</div>
            <div class="card-subtitle">Outliers vs formats losing viewer momentum</div>
          </div>
        </div>
        <div class="text-xs text-muted fw-600 mb-2">TOP PERFORMERS</div>
        <div class="flex-col gap-2 mb-4">
          ${topVideos.map((v) => `
            <div class="flex items-center justify-between gap-2" style="padding:8px 10px;background:var(--bg-surface-2);border-radius:var(--radius-sm);">
              <span class="text-sm" style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${UI.escapeHtml(v.title)}</span>
              <span class="badge badge-success tnum">${UI.formatCompact(v.views)}</span>
            </div>
          `).join('')}
        </div>
        <div class="text-xs text-muted fw-600 mb-2">UNDERPERFORMING / WEAK</div>
        <div class="flex-col gap-2">
          ${weakVideos.map((v) => `
            <div class="flex items-center justify-between gap-2" style="padding:8px 10px;background:var(--bg-surface-2);border-radius:var(--radius-sm);">
              <span class="text-sm" style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${UI.escapeHtml(v.title)}</span>
              <span class="badge badge-danger tnum">${UI.formatCompact(v.views)}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>

    <!-- Title Intelligence -->
    <div class="card mb-4">
      <div class="card-header">
        <div>
          <div class="card-title">Title Intelligence</div>
          <div class="card-subtitle">Structural patterns, length sweet spots, and emotional triggers</div>
        </div>
        <div class="flex gap-2">
          <span class="badge badge-neutral">Avg: ${ti.avgLengthChars} chars</span>
          <span class="badge badge-accent">Optimal: ${ti.optimalRangeChars}</span>
        </div>
      </div>
      <div class="table-wrap mb-3">
        <table class="table">
          <thead>
            <tr>
              <th>Title Structure</th>
              <th>Example from Channel</th>
              <th>Avg Views</th>
              <th>Catalog Share</th>
            </tr>
          </thead>
          <tbody>
            ${ti.structures.map((s) => `
              <tr>
                <td class="fw-600">${UI.escapeHtml(s.pattern)}</td>
                <td class="text-secondary">${UI.escapeHtml(s.example)}</td>
                <td class="tnum fw-600">${s.avgViews}</td>
                <td class="tnum text-secondary">${s.share}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      <div class="flex wrap gap-4 text-sm">
        <div><span class="text-muted">Emotional triggers:</span> ${ti.emotionalTriggers.map((e) => `<span class="badge badge-neutral">${UI.escapeHtml(e)}</span>`).join(' ')}</div>
        <div><span class="text-muted">Repeated phrases:</span> ${ti.repeatedPhrases.map((p) => `<span class="badge badge-blue">${UI.escapeHtml(p)}</span>`).join(' ')}</div>
      </div>
    </div>

    <!-- Content Gap Analysis -->
    <div class="card mb-4">
      <div class="card-header">
        <div>
          <div class="card-title">Content Gap Analysis</div>
          <div class="card-subtitle">High-potential topics your channel has not explored yet</div>
        </div>
      </div>
      <div class="grid grid-3">
        ${D.contentGaps.map((g, idx) => `
          <div class="card" style="background:var(--bg-surface-2);">
            <span class="badge badge-blue mb-2">${UI.escapeHtml(g.category)}</span>
            <div class="fw-600 mb-2">${UI.escapeHtml(g.topic)}</div>
            <p class="text-xs text-secondary mb-3">${UI.escapeHtml(g.reason)}</p>
            <div class="text-xs mb-3"><strong>Suggested experiment:</strong> ${UI.escapeHtml(g.experiment)}</div>
            <div class="flex gap-2">
              <button class="btn btn-secondary btn-xs ci-gap-plan" data-idx="${idx}"><i data-lucide="plus"></i> Add to Planner</button>
              <button class="btn btn-ghost btn-xs" onclick="window.StayCutNav.navigate('content-research')">Research</button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- AI Recommendations -->
    <div class="card">
      <div class="card-header">
        <div>
          <div class="card-title">AI Recommendations</div>
          <div class="card-subtitle">Actionable hypotheses grounded in your historical observations</div>
        </div>
      </div>
      <div class="flex-col gap-3">
        ${D.recommendations.map((r) => `
          <div class="card" style="background:var(--bg-surface-2);">
            <div class="flex items-center justify-between gap-2 mb-2 wrap">
              <div class="fw-600">${UI.escapeHtml(r.title)}</div>
              <span class="badge ${r.priority === 'High' ? 'badge-accent' : 'badge-neutral'}">${r.priority} Priority</span>
            </div>
            <p class="text-sm text-secondary mb-2">${UI.escapeHtml(r.explanation)}</p>
            <div class="text-xs text-muted mb-2">
              <strong>Observations:</strong> ${r.observations.map(UI.escapeHtml).join(' · ')}
            </div>
            <div class="text-xs mb-3" style="color:#a78bfa;">
              <strong>Hypothesis:</strong> ${UI.escapeHtml(r.hypothesis)}
            </div>
            <button class="btn btn-primary btn-xs ci-rec-action" data-rec="${r.id}">${UI.escapeHtml(r.nextAction)} <i data-lucide="arrow-right"></i></button>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  // Topic chart
  const ctx = document.getElementById('ci-topic-chart');
  if (ctx && window.Chart) {
    window.StayCutNav.registerChart(new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['AI Workflows', 'Creator Economy', 'Productivity', 'Gear & Setups', 'Tech News'],
        datasets: [{
          label: 'Avg Views',
          data: [108700, 106900, 88400, 64100, 24300],
          backgroundColor: ['#7c5cff', '#3b82f6', '#22c55e', '#64748b', '#ef4444'],
          borderRadius: 6
        }]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#7b7b90', callback: (v) => UI.formatCompact(v) } },
          y: { grid: { display: false }, ticks: { color: '#a1a1b2', font: { size: 11.5 } } }
        }
      }
    }));
  }

  document.getElementById('ci-reanalyze-btn')?.addEventListener('click', () => {
    UI.toast('Channel intelligence refreshed from demo catalog', 'success');
  });
  document.getElementById('ci-to-studio-btn')?.addEventListener('click', () => {
    window.StayCutNav.navigate('ai-studio');
  });

  root.querySelectorAll('.ci-gap-plan').forEach((btn) => {
    btn.addEventListener('click', () => {
      const g = D.contentGaps[Number(btn.dataset.idx)];
      window.StayCutStore.addKanbanTask({
        title: g.topic,
        category: g.category,
        stage: 'Idea',
        priority: 'High',
        notes: g.experiment
      });
      UI.toast(`Added "${g.topic}" to Content Planner`, 'success');
    });
  });

  root.querySelectorAll('.ci-rec-action').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.rec;
      if (id === 'rec-1') window.StayCutNav.navigate('ai-studio', { studioTab: 'ideas' });
      else if (id === 'rec-2') window.StayCutNav.navigate('title-lab');
      else window.StayCutNav.navigate('content-planner');
    });
  });
};

/* ==========================================================================
   Competitor Intelligence
   ========================================================================== */

window.StayCutViews.competitorIntelligence = function () {
  const UI = window.StayCutUI;
  const store = window.StayCutStore;
  const root = document.getElementById('app-content');
  const competitors = store.get().competitors;

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h2 class="page-title">Competitor Intelligence</h2>
        <p class="page-subtitle">Compare publishing cadence, title structures, and topic whitespace against benchmark creators.</p>
      </div>
      <div class="page-actions">
        <button class="btn btn-primary btn-sm" id="add-comp-btn"><i data-lucide="plus"></i> Add Competitor</button>
      </div>
    </div>

    ${UI.demoBanner('Sample competitor profiles and uploads are simulated demo data. StayCut does not scrape or claim live external competitor telemetry.')}

    <div class="grid grid-2 mb-4">
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Avg Views vs Publishing Cadence</div>
            <div class="card-subtitle">Your channel compared to tracked demo benchmarks</div>
          </div>
        </div>
        <div class="chart-box"><canvas id="comp-compare-chart"></canvas></div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Title &amp; Category Pattern Summary</div>
            <div class="card-subtitle">Where your positioning stands apart</div>
          </div>
        </div>
        <div class="flex-col gap-3">
          ${competitors.map((c) => `
            <div style="padding:10px 12px;background:var(--bg-surface-2);border-radius:var(--radius-sm);">
              <div class="flex items-center justify-between mb-1">
                <span class="fw-600 text-sm">${UI.escapeHtml(c.name)} <span class="text-muted text-xs">${UI.escapeHtml(c.handle)}</span></span>
                <span class="badge badge-neutral">${UI.escapeHtml(c.cadence)}</span>
              </div>
              <div class="text-xs text-secondary">Pattern: ${UI.escapeHtml(c.titlePattern)}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>

    <div class="grid grid-3">
      ${competitors.map((c) => `
        <div class="card card-hover flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-2">
              <div>
                <div class="fw-600">${UI.escapeHtml(c.name)}</div>
                <div class="text-xs text-muted">${UI.escapeHtml(c.handle)} · ${UI.escapeHtml(c.subs)}</div>
              </div>
              <button class="icon-btn comp-del-btn" data-id="${c.id}" title="Remove competitor"><i data-lucide="trash-2"></i></button>
            </div>
            <div class="flex gap-2 mb-3">
              <span class="badge badge-blue">Avg ${UI.escapeHtml(c.avgViews)}</span>
              <span class="badge badge-neutral">${UI.escapeHtml(c.topCategory)}</span>
            </div>
            <div class="text-xs text-muted fw-600 mb-2">RECENT SAMPLE UPLOADS</div>
            <div class="flex-col gap-2 mb-3">
              ${c.recentUploads.map((u) => `
                <div style="padding:7px 9px;background:var(--bg-surface-2);border-radius:var(--radius-xs);font-size:12px;">
                  <div class="fw-600">${UI.escapeHtml(u.title)}</div>
                  <div class="text-xs text-muted">${u.views} views · ${u.date}</div>
                </div>
              `).join('')}
            </div>
            <div class="text-xs" style="color:#a78bfa;"><strong>Opportunity:</strong> ${UI.escapeHtml(c.opportunity)}</div>
          </div>
          <button class="btn btn-secondary btn-xs mt-3 comp-research-btn" data-topic="${UI.escapeHtml(c.topCategory)}">Explore Whitespace</button>
        </div>
      `).join('')}
    </div>
  `;

  const ctx = document.getElementById('comp-compare-chart');
  if (ctx && window.Chart) {
    window.StayCutNav.registerChart(new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Aarav Creates (You)', ...competitors.map((c) => c.name)],
        datasets: [{
          label: 'Avg Views (K)',
          data: [59.8, ...competitors.map((c) => parseFloat(c.avgViews) || 50)],
          backgroundColor: ['#7c5cff', ...competitors.map(() => 'rgba(59,130,246,0.5)')],
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false }, ticks: { color: '#a1a1b2', font: { size: 11 } } },
          y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#7b7b90', callback: (v) => v + 'K' } }
        }
      }
    }));
  }

  document.getElementById('add-comp-btn')?.addEventListener('click', () => {
    UI.openModal({
      title: 'Add Demo Competitor Channel',
      body: `
        <div class="field"><label class="field-label">Channel Name</label><input class="input" id="m-comp-name" placeholder="e.g. Tech With Rohan" /></div>
        <div class="field"><label class="field-label">Handle</label><input class="input" id="m-comp-handle" placeholder="@techwithrohan" /></div>
        <div class="field"><label class="field-label">Primary Category</label><input class="input" id="m-comp-cat" value="AI & Productivity" /></div>
        <div class="field"><label class="field-label">Estimated Avg Views</label><input class="input" id="m-comp-views" value="62K" /></div>
      `,
      footer: `
        <button class="btn btn-secondary btn-sm" id="m-comp-cancel">Cancel</button>
        <button class="btn btn-primary btn-sm" id="m-comp-save">Add Channel</button>
      `,
      onMount(modal) {
        modal.querySelector('#m-comp-cancel').onclick = UI.closeModal;
        modal.querySelector('#m-comp-save').onclick = () => {
          const name = modal.querySelector('#m-comp-name').value.trim();
          if (!name) return UI.toast('Please enter a channel name', 'warning');
          const handle = modal.querySelector('#m-comp-handle').value.trim() || '@demo_channel';
          const topCategory = modal.querySelector('#m-comp-cat').value.trim() || 'Tech';
          const avgViews = modal.querySelector('#m-comp-views').value.trim() || '50K';
          store.update((s) => {
            s.competitors.push({
              id: 'comp-' + Date.now(),
              name,
              handle,
              subs: '95K (Demo)',
              cadence: '2.0 videos / week',
              avgViews,
              topCategory,
              titlePattern: 'Tutorial & Tool Comparisons',
              recentUploads: [{ title: `Sample ${topCategory} Breakdown`, views: avgViews, date: '5 days ago' }],
              opportunity: 'Simulated benchmark added for side-by-side comparison.'
            });
          });
          UI.closeModal();
          UI.toast(`Added ${name} (demo benchmark)`, 'success');
          window.StayCutViews.competitorIntelligence();
        };
      }
    });
  });

  root.querySelectorAll('.comp-del-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.update((s) => {
        s.competitors = s.competitors.filter((c) => c.id !== btn.dataset.id);
      });
      UI.toast('Competitor removed', 'info');
      window.StayCutViews.competitorIntelligence();
    });
  });

  root.querySelectorAll('.comp-research-btn').forEach((btn) => {
    btn.addEventListener('click', () => window.StayCutNav.navigate('content-research'));
  });
};
