/* ==========================================================================
   StayCut — Analytics Workspace (Demo Data Only)
   ========================================================================== */

window.StayCutViews = window.StayCutViews || {};

window.StayCutViews.analytics = function () {
  const UI = window.StayCutUI;
  const D = window.StayCutData;
  const store = window.StayCutStore;
  const st = store.get();
  const root = document.getElementById('app-content');

  const range = st.analyticsRange || '30d';
  const catFilter = st.analyticsCategory || 'All';
  const categories = ['All', 'AI Workflows', 'Productivity', 'Creator Economy', 'Gear & Setups', 'Tech News'];

  const filteredVideos = catFilter === 'All'
    ? D.videos
    : D.videos.filter((v) => v.category === catFilter);

  const totalViewsFiltered = filteredVideos.reduce((s, v) => s + v.views, 0);
  const totalLikesFiltered = filteredVideos.reduce((s, v) => s + v.likes, 0);
  const totalCommentsFiltered = filteredVideos.reduce((s, v) => s + v.comments, 0);
  const engRate = totalViewsFiltered ? (((totalLikesFiltered + totalCommentsFiltered) / totalViewsFiltered) * 100).toFixed(2) : '0.00';

  const series = D.analyticsSeries[range];

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h2 class="page-title">Analytics</h2>
        <p class="page-subtitle">Public-style performance trends, engagement ratios, and category comparisons.</p>
      </div>
      <div class="page-actions">
        <div class="tabs" id="an-range-tabs">
          <button class="tab-btn ${range === '30d' ? 'active' : ''}" data-range="30d">30 Days</button>
          <button class="tab-btn ${range === '90d' ? 'active' : ''}" data-range="90d">90 Days</button>
          <button class="tab-btn ${range === '12m' ? 'active' : ''}" data-range="12m">12 Months</button>
        </div>
        <select id="an-cat-select" class="select" style="width:auto;">
          ${categories.map((c) => `<option value="${c}" ${c === catFilter ? 'selected' : ''}>Category: ${c}</option>`).join('')}
        </select>
      </div>
    </div>

    ${UI.demoBanner('Sample metrics are simulated DEMO DATA. Private YouTube Studio metrics (CTR, retention, watch time) are intentionally excluded until YouTube Studio OAuth is connected.')}

    <div class="grid grid-4 mb-4">
      <div class="stat-card">
        <div class="stat-top"><span>Filtered Video Views</span><i data-lucide="eye"></i></div>
        <div class="stat-value tnum">${UI.formatCompact(totalViewsFiltered)}</div>
        <div class="stat-delta"><span class="delta-up">${filteredVideos.length} videos</span><span>in selection</span></div>
      </div>
      <div class="stat-card">
        <div class="stat-top"><span>Likes Collected</span><i data-lucide="thumbs-up"></i></div>
        <div class="stat-value tnum">${UI.formatCompact(totalLikesFiltered)}</div>
        <div class="stat-delta"><span class="delta-up">High approval</span><span>demo catalog</span></div>
      </div>
      <div class="stat-card">
        <div class="stat-top"><span>Comments</span><i data-lucide="message-square"></i></div>
        <div class="stat-value tnum">${UI.formatCompact(totalCommentsFiltered)}</div>
        <div class="stat-delta"><span>Avg ${Math.round(totalCommentsFiltered / Math.max(1, filteredVideos.length))} / video</span></div>
      </div>
      <div class="stat-card">
        <div class="stat-top"><span>Public Engagement Rate</span><i data-lucide="activity"></i></div>
        <div class="stat-value tnum">${engRate}%</div>
        <div class="stat-delta"><span>(Likes + Comments) / Views</span></div>
      </div>
    </div>

    <div class="grid grid-2 mb-4">
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Views Analytics (${range})</div>
            <div class="card-subtitle">Simulated view volume across selected timeframe</div>
          </div>
        </div>
        <div class="chart-box"><canvas id="an-views-chart"></canvas></div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Subscriber Analytics (${range})</div>
            <div class="card-subtitle">Cumulative subscriber growth trajectory</div>
          </div>
        </div>
        <div class="chart-box"><canvas id="an-subs-chart"></canvas></div>
      </div>
    </div>

    <div class="grid grid-2 mb-4">
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Engagement by Video</div>
            <div class="card-subtitle">Likes + comments ratio (%) across filtered videos</div>
          </div>
        </div>
        <div class="chart-box"><canvas id="an-eng-chart"></canvas></div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Video Comparison</div>
            <div class="card-subtitle">Compare any two demo videos side by side</div>
          </div>
        </div>
        <div class="grid grid-2 mb-3">
          <select id="cmp-a" class="select">
            ${D.videos.map((v, i) => `<option value="${v.id}" ${i === 0 ? 'selected' : ''}>${UI.escapeHtml(v.title.slice(0, 34))}...</option>`).join('')}
          </select>
          <select id="cmp-b" class="select">
            ${D.videos.map((v, i) => `<option value="${v.id}" ${i === 2 ? 'selected' : ''}>${UI.escapeHtml(v.title.slice(0, 34))}...</option>`).join('')}
          </select>
        </div>
        <div id="cmp-result"></div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <div>
          <div class="card-title">Top-Performing Videos (${catFilter})</div>
          <div class="card-subtitle">Sorted by total views</div>
        </div>
      </div>
      <div class="table-wrap">
        <table class="table">
          <thead>
            <tr>
              <th>Video</th>
              <th>Category</th>
              <th>Published</th>
              <th>Views</th>
              <th>Engagement</th>
              <th>Signal</th>
            </tr>
          </thead>
          <tbody>
            ${[...filteredVideos].sort((a, b) => b.views - a.views).map((v) => {
              const er = (((v.likes + v.comments) / v.views) * 100).toFixed(2);
              return `
                <tr>
                  <td>
                    <div class="video-cell">
                      <div class="thumb-mini" style="background:${v.thumbBg}">${UI.escapeHtml(v.thumbText)}</div>
                      <div>
                        <div class="video-cell-title">${UI.escapeHtml(v.title)}</div>
                        <div class="video-cell-meta">${v.duration} · ${UI.escapeHtml(v.language)}</div>
                      </div>
                    </div>
                  </td>
                  <td><span class="badge badge-neutral">${UI.escapeHtml(v.category)}</span></td>
                  <td class="text-secondary tnum">${v.date}</td>
                  <td class="fw-600 tnum">${UI.formatCompact(v.views)}</td>
                  <td class="tnum text-secondary">${er}%</td>
                  <td>${UI.tierBadge(v.tier)}</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;

  // Range & Category listeners
  root.querySelectorAll('#an-range-tabs .tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.set({ analyticsRange: btn.dataset.range });
      window.StayCutViews.analytics();
    });
  });

  document.getElementById('an-cat-select')?.addEventListener('change', (e) => {
    store.set({ analyticsCategory: e.target.value });
    window.StayCutViews.analytics();
  });

  // Charts
  if (window.Chart) {
    const vCtx = document.getElementById('an-views-chart');
    if (vCtx) {
      window.StayCutNav.registerChart(new Chart(vCtx, {
        type: 'line',
        data: {
          labels: series.labels,
          datasets: [{
            label: 'Views',
            data: series.views,
            borderColor: '#7c5cff',
            backgroundColor: 'rgba(124,92,255,0.14)',
            fill: true,
            tension: 0.35
          }]
        },
        options: {
          responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
          scales: {
            x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#7b7b90' } },
            y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#7b7b90', callback: (v) => UI.formatCompact(v) } }
          }
        }
      }));
    }

    const sCtx = document.getElementById('an-subs-chart');
    if (sCtx) {
      window.StayCutNav.registerChart(new Chart(sCtx, {
        type: 'line',
        data: {
          labels: series.labels,
          datasets: [{
            label: 'Subscribers',
            data: series.subs,
            borderColor: '#3b82f6',
            backgroundColor: 'rgba(59,130,246,0.14)',
            fill: true,
            tension: 0.35
          }]
        },
        options: {
          responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
          scales: {
            x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#7b7b90' } },
            y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#7b7b90', callback: (v) => UI.formatCompact(v) } }
          }
        }
      }));
    }

    const eCtx = document.getElementById('an-eng-chart');
    if (eCtx) {
      window.StayCutNav.registerChart(new Chart(eCtx, {
        type: 'bar',
        data: {
          labels: filteredVideos.map((v) => v.thumbText),
          datasets: [{
            label: 'Engagement %',
            data: filteredVideos.map((v) => Number((((v.likes + v.comments) / v.views) * 100).toFixed(2))),
            backgroundColor: 'rgba(124,92,255,0.65)',
            borderRadius: 5
          }]
        },
        options: {
          responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
          scales: {
            x: { grid: { display: false }, ticks: { color: '#a1a1b2', font: { size: 10.5 } } },
            y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#7b7b90', callback: (v) => v + '%' } }
          }
        }
      }));
    }
  }

  // Video comparison
  function updateComparison() {
    const a = D.videos.find((v) => v.id === document.getElementById('cmp-a').value) || D.videos[0];
    const b = D.videos.find((v) => v.id === document.getElementById('cmp-b').value) || D.videos[1];
    const erA = (((a.likes + a.comments) / a.views) * 100).toFixed(2);
    const erB = (((b.likes + b.comments) / b.views) * 100).toFixed(2);
    document.getElementById('cmp-result').innerHTML = `
      <div class="grid grid-2" style="gap:10px;">
        <div style="padding:12px;background:var(--bg-surface-2);border-radius:var(--radius-sm);">
          <div class="fw-600 text-sm mb-2">${UI.escapeHtml(a.title)}</div>
          <div class="text-xs text-secondary">Views: <strong class="tnum">${UI.formatCompact(a.views)}</strong></div>
          <div class="text-xs text-secondary">Likes: <strong class="tnum">${UI.formatCompact(a.likes)}</strong></div>
          <div class="text-xs text-secondary">Engagement: <strong class="tnum">${erA}%</strong></div>
        </div>
        <div style="padding:12px;background:var(--bg-surface-2);border-radius:var(--radius-sm);">
          <div class="fw-600 text-sm mb-2">${UI.escapeHtml(b.title)}</div>
          <div class="text-xs text-secondary">Views: <strong class="tnum">${UI.formatCompact(b.views)}</strong></div>
          <div class="text-xs text-secondary">Likes: <strong class="tnum">${UI.formatCompact(b.likes)}</strong></div>
          <div class="text-xs text-secondary">Engagement: <strong class="tnum">${erB}%</strong></div>
        </div>
      </div>
    `;
  }
  updateComparison();
  document.getElementById('cmp-a')?.addEventListener('change', updateComparison);
  document.getElementById('cmp-b')?.addEventListener('change', updateComparison);
};
