/* ==========================================================================
   StayCut — Home Dashboard (AI Production Crew + Calm Overview)
   ========================================================================== */

window.StayCutViews = window.StayCutViews || {};

window.StayCutViews.overview = function () {
  const UI = window.StayCutUI;
  const D = window.StayCutData;
  const Crew = window.StayCutCrew;
  const ws = window.StayCutStore.getWorkspace();
  const root = document.getElementById('app-content');

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h2 class="page-title">One creator. An entire AI production crew.</h2>
        <p class="page-subtitle">
          <strong>${UI.escapeHtml(ws.name)}</strong> (${UI.escapeHtml(ws.handle)}) · ${UI.escapeHtml(ws.niche)} · ${ws.languages.join(' + ')}
        </p>
      </div>
      <div class="page-actions">
        <button class="btn btn-secondary btn-sm" id="ov-connect-btn"><i data-lucide="youtube"></i> Connect Channel</button>
        <button class="btn btn-primary btn-sm" id="ov-mission-btn"><i data-lucide="sparkles"></i> Run Full AI Crew</button>
      </div>
    </div>

    <!-- Instant 1-Click AI Production Crew Launcher -->
    <div class="card mb-4" style="border-color:rgba(124,92,255,0.32);background:linear-gradient(135deg, rgba(124,92,255,0.08) 0%, rgba(59,130,246,0.05) 100%);">
      <div class="flex wrap items-center gap-3">
        <div style="flex:1;min-width:240px;">
          <div class="fw-600 text-sm mb-1">Start a New Video Mission</div>
          <div class="text-xs text-secondary">Type any topic and let your 6-person AI crew build the strategy, titles, hook, script outline, and thumbnail direction.</div>
        </div>
        <div class="flex wrap gap-2" style="flex:1.4;min-width:280px;">
          <input id="ov-quick-topic" class="input" style="flex:1;" placeholder="e.g. Local AI on an 8GB Laptop..." />
          <button class="btn btn-primary btn-sm" id="ov-quick-launch"><i data-lucide="play"></i> Launch Crew</button>
        </div>
      </div>

      <div class="grid grid-3 mt-4" style="gap:10px;">
        ${Crew.CREW.map((c) => `
          <button class="step-card" data-goto="${c.nav}" style="padding:11px 13px;">
            <div class="step-num" style="border-radius:var(--radius-sm);"><i data-lucide="${c.icon}" style="width:14px;height:14px;"></i></div>
            <div>
              <div class="fw-600 text-xs">${c.role}</div>
              <div class="text-xs text-muted" style="font-size:11px;">${c.task}</div>
            </div>
          </button>
        `).join('')}
      </div>
    </div>

    <!-- 4 Clean KPIs -->
    <div class="grid grid-4 mb-4">
      <div class="stat-card">
        <div class="stat-top"><span>Subscribers</span><i data-lucide="users"></i></div>
        <div class="stat-value tnum">${UI.formatCompact(ws.subscribers)}</div>
        <div class="stat-delta"><span class="delta-up">${ws.subGrowth30d}</span><span>this month</span></div>
      </div>
      <div class="stat-card">
        <div class="stat-top"><span>30-Day Views</span><i data-lucide="eye"></i></div>
        <div class="stat-value tnum">${ws.views30d}</div>
        <div class="stat-delta"><span class="delta-up">${ws.viewsDeltaPct}</span><span>vs prior 30d</span></div>
      </div>
      <div class="stat-card">
        <div class="stat-top"><span>Avg Views / Video</span><i data-lucide="trending-up"></i></div>
        <div class="stat-value tnum">${UI.formatCompact(ws.avgViews)}</div>
        <div class="stat-delta"><span class="delta-up">+14.2%</span><span>demo baseline</span></div>
      </div>
      <div class="stat-card">
        <div class="stat-top"><span>Published Videos</span><i data-lucide="video"></i></div>
        <div class="stat-value tnum">${ws.publishedVideos}</div>
        <div class="stat-delta"><span>${ws.cadence}</span></div>
      </div>
    </div>

    <!-- Chart + AI Focus Summary -->
    <div class="grid grid-2-1 mb-4">
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Channel Growth (Demo Data)</div>
            <div class="card-subtitle">Last 30 days</div>
          </div>
          <div class="tabs" id="ov-chart-tabs">
            <button class="tab-btn active" data-metric="views">Views</button>
            <button class="tab-btn" data-metric="subs">Subscribers</button>
          </div>
        </div>
        <div class="chart-box"><canvas id="ov-perf-chart"></canvas></div>
      </div>

      <div class="card flex-col justify-between">
        <div>
          <div class="card-header">
            <div class="card-title">Growth Advisor Brief</div>
            <span class="badge badge-accent">AI Brief</span>
          </div>
          <div class="flex-col gap-3">
            <div style="padding:10px 12px;background:var(--bg-surface-2);border-radius:var(--radius-sm);">
              <div class="text-xs fw-600 delta-up mb-1">WHAT IS WORKING</div>
              <div class="text-xs text-secondary">Applied Local AI builds average <strong>108.7K views</strong> (+81% vs baseline).</div>
            </div>
            <div style="padding:10px 12px;background:var(--bg-surface-2);border-radius:var(--radius-sm);">
              <div class="text-xs fw-600 delta-down mb-1">WHAT TO SKIP</div>
              <div class="text-xs text-secondary">Generic weekly news roundups dropped to <strong>24.3K avg views</strong>.</div>
            </div>
            <div style="padding:10px 12px;background:var(--bg-surface-2);border-radius:var(--radius-sm);">
              <div class="text-xs fw-600 mb-1" style="color:var(--accent-violet);">NEXT RECOMMENDED STEP</div>
              <div class="text-xs text-secondary">Finish your <strong>"Local AI on 8GB Laptop"</strong> script (due Dec 8).</div>
            </div>
          </div>
        </div>
        <div class="flex gap-2 mt-3">
          <button class="btn btn-secondary btn-xs" style="flex:1;" data-goto="channel-intelligence">Channel DNA</button>
          <button class="btn btn-primary btn-xs" style="flex:1;" data-goto="script-studio">Open Script</button>
        </div>
      </div>
    </div>

    <!-- 3 Most Recent Videos -->
    <div class="card">
      <div class="card-header">
        <div>
          <div class="card-title">Recent Videos</div>
          <div class="card-subtitle">Your latest 3 uploads</div>
        </div>
        <button class="btn btn-ghost btn-sm" data-goto="analytics">All Analytics <i data-lucide="arrow-right"></i></button>
      </div>
      <div class="table-wrap">
        <table class="table">
          <thead>
            <tr>
              <th>Video</th>
              <th>Published</th>
              <th>Views</th>
              <th>Likes</th>
              <th>Signal</th>
            </tr>
          </thead>
          <tbody>
            ${D.videos.slice(0, 3).map((v) => `
              <tr>
                <td>
                  <div class="video-cell">
                    <div class="thumb-mini" style="background:${v.thumbBg}">${UI.escapeHtml(v.thumbText)}</div>
                    <div>
                      <div class="video-cell-title">${UI.escapeHtml(v.title)}</div>
                      <div class="video-cell-meta">${UI.escapeHtml(v.category)} · ${UI.escapeHtml(v.language)}</div>
                    </div>
                  </div>
                </td>
                <td class="text-secondary tnum">${v.date}</td>
                <td class="fw-600 tnum">${UI.formatCompact(v.views)}</td>
                <td class="text-secondary tnum">${UI.formatCompact(v.likes)}</td>
                <td>${UI.tierBadge(v.tier)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;

  document.getElementById('ov-connect-btn')?.addEventListener('click', () => Crew.openConnectChannelModal());
  document.getElementById('ov-mission-btn')?.addEventListener('click', () => Crew.openCrewMissionModal());
  document.getElementById('ov-quick-launch')?.addEventListener('click', () => {
    const t = document.getElementById('ov-quick-topic')?.value.trim();
    Crew.openCrewMissionModal(t || 'Local AI on an 8GB Laptop');
  });

  root.querySelectorAll('[data-goto]').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.StayCutNav.navigate(btn.dataset.goto, { studioTab: btn.dataset.tab });
    });
  });

  const series = D.analyticsSeries['30d'];
  let perfChart = null;

  function drawPerfChart(metric) {
    const ctx = document.getElementById('ov-perf-chart');
    if (!ctx || !window.Chart) return;
    if (perfChart) perfChart.destroy();
    const isViews = metric === 'views';
    perfChart = window.StayCutNav.registerChart(new Chart(ctx, {
      type: 'line',
      data: {
        labels: series.labels,
        datasets: [{
          label: isViews ? 'Views' : 'Total Subscribers',
          data: isViews ? series.views : series.subs,
          borderColor: isViews ? '#7c5cff' : '#3b82f6',
          backgroundColor: isViews ? 'rgba(124, 92, 255, 0.14)' : 'rgba(59, 130, 246, 0.14)',
          borderWidth: 2,
          tension: 0.35,
          fill: true,
          pointRadius: 3
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#7b7b90', font: { size: 11 } } },
          y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#7b7b90', font: { size: 11 }, callback: (v) => UI.formatCompact(v) } }
        }
      }
    }));
  }

  drawPerfChart('views');

  root.querySelectorAll('#ov-chart-tabs .tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      root.querySelectorAll('#ov-chart-tabs .tab-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      drawPerfChart(btn.dataset.metric);
    });
  });
};
