/* ==========================================================================
   StayCut — Content Planner (Kanban) & Content Calendar
   ========================================================================== */

window.StayCutViews = window.StayCutViews || {};

(function () {
  const UI = () => window.StayCutUI;
  const store = () => window.StayCutStore;
  const STAGES = ['Idea', 'Research', 'Outline', 'Script', 'Recording', 'Editing', 'Scheduled', 'Published'];

  /* ========================================================================
     Content Planner (Kanban)
     ======================================================================== */
  window.StayCutViews.contentPlanner = function () {
    const ui = UI();
    const root = document.getElementById('app-content');
    let draggedId = null;

    function openTaskModal(task = null) {
      const isEdit = Boolean(task);
      const t = task || { title: '', stage: 'Idea', priority: 'Medium', due: '2026-12-20', category: 'AI Workflows', notes: '' };
      ui.openModal({
        title: isEdit ? 'Edit Production Card' : 'New Production Card',
        body: `
          <div class="field"><label class="field-label">Video Title / Concept</label><input id="kp-title" class="input" value="${ui.escapeHtml(t.title)}" placeholder="e.g. Local AI on 8GB Laptop" /></div>
          <div class="grid grid-2">
            <div class="field">
              <label class="field-label">Stage</label>
              <select id="kp-stage" class="select">${STAGES.map((s) => `<option ${s === t.stage ? 'selected' : ''}>${s}</option>`).join('')}</select>
            </div>
            <div class="field">
              <label class="field-label">Priority</label>
              <select id="kp-prio" class="select">${['High', 'Medium', 'Low'].map((p) => `<option ${p === t.priority ? 'selected' : ''}>${p}</option>`).join('')}</select>
            </div>
          </div>
          <div class="grid grid-2">
            <div class="field"><label class="field-label">Due Date</label><input id="kp-due" type="date" class="input" value="${ui.escapeHtml(t.due)}" /></div>
            <div class="field"><label class="field-label">Category</label><input id="kp-cat" class="input" value="${ui.escapeHtml(t.category)}" /></div>
          </div>
          <div class="field"><label class="field-label">Production Notes</label><textarea id="kp-notes" class="textarea" rows="3">${ui.escapeHtml(t.notes)}</textarea></div>
        `,
        footer: `
          ${isEdit ? `<button class="btn btn-danger btn-sm" id="kp-del" style="margin-right:auto;">Delete</button>` : ''}
          <button class="btn btn-secondary btn-sm" id="kp-cancel">Cancel</button>
          <button class="btn btn-primary btn-sm" id="kp-save">${isEdit ? 'Save Changes' : 'Create Card'}</button>
        `,
        onMount(modal) {
          modal.querySelector('#kp-cancel').onclick = ui.closeModal;
          modal.querySelector('#kp-del')?.addEventListener('click', () => {
            store().update((s) => { s.kanban = s.kanban.filter((x) => x.id !== t.id); });
            ui.closeModal();
            ui.toast('Card deleted', 'info');
            render();
          });
          modal.querySelector('#kp-save').onclick = () => {
            const title = modal.querySelector('#kp-title').value.trim();
            if (!title) return ui.toast('Please enter a title', 'warning');
            const payload = {
              title,
              stage: modal.querySelector('#kp-stage').value,
              priority: modal.querySelector('#kp-prio').value,
              due: modal.querySelector('#kp-due').value,
              category: modal.querySelector('#kp-cat').value.trim() || 'AI Workflows',
              notes: modal.querySelector('#kp-notes').value.trim()
            };
            if (isEdit) {
              store().update((s) => {
                const idx = s.kanban.findIndex((x) => x.id === t.id);
                if (idx >= 0) s.kanban[idx] = { ...s.kanban[idx], ...payload };
              });
              ui.toast('Updated production card', 'success');
            } else {
              store().addKanbanTask(payload);
              ui.toast('Added production card', 'success');
            }
            ui.closeModal();
            render();
          };
        }
      });
    }

    function render() {
      const tasks = store().get().kanban;
      root.innerHTML = `
        <div class="page-header">
          <div>
            <h2 class="page-title">Content Planner</h2>
            <p class="page-subtitle">Drag cards across production stages from Idea to Published.</p>
          </div>
          <div class="page-actions">
            <button class="btn btn-secondary btn-sm" onclick="window.StayCutNav.navigate('content-calendar')"><i data-lucide="calendar-days"></i> Calendar View</button>
            <button class="btn btn-primary btn-sm" id="kp-new-btn"><i data-lucide="plus"></i> Add Video Card</button>
          </div>
        </div>

        <div class="kanban-board">
          ${STAGES.map((stage) => {
            const colTasks = tasks.filter((t) => t.stage === stage);
            return `
              <div class="kanban-col" data-stage="${stage}">
                <div class="kanban-col-header">
                  <span>${stage}</span>
                  <span class="badge badge-neutral tnum">${colTasks.length}</span>
                </div>
                <div class="kanban-col-body">
                  ${colTasks.map((t) => {
                    const prioBadge = t.priority === 'High' ? 'badge-danger' : t.priority === 'Medium' ? 'badge-warning' : 'badge-neutral';
                    return `
                      <div class="kanban-card" draggable="true" data-id="${t.id}">
                        <div class="flex items-center justify-between gap-2 mb-2">
                          <span class="badge ${prioBadge}">${t.priority}</span>
                          <span class="text-xs text-muted tnum">${ui.escapeHtml(t.due)}</span>
                        </div>
                        <div class="kanban-card-title">${ui.escapeHtml(t.title)}</div>
                        <div class="kanban-card-meta">
                          <span>${ui.escapeHtml(t.category)}</span>
                          <button class="btn btn-ghost btn-xs kp-edit-btn" data-id="${t.id}">Edit</button>
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
      ui.renderIcons();

      document.getElementById('kp-new-btn')?.addEventListener('click', () => openTaskModal());

      root.querySelectorAll('.kp-edit-btn').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const task = store().get().kanban.find((x) => x.id === btn.dataset.id);
          if (task) openTaskModal(task);
        });
      });

      // Drag and Drop
      root.querySelectorAll('.kanban-card').forEach((card) => {
        card.addEventListener('dragstart', () => {
          draggedId = card.dataset.id;
          card.classList.add('dragging');
        });
        card.addEventListener('dragend', () => {
          card.classList.remove('dragging');
          root.querySelectorAll('.kanban-col').forEach((c) => c.classList.remove('drag-over'));
        });
      });

      root.querySelectorAll('.kanban-col').forEach((col) => {
        col.addEventListener('dragover', (e) => {
          e.preventDefault();
          col.classList.add('drag-over');
        });
        col.addEventListener('dragleave', () => col.classList.remove('drag-over'));
        col.addEventListener('drop', (e) => {
          e.preventDefault();
          col.classList.remove('drag-over');
          if (!draggedId) return;
          const nextStage = col.dataset.stage;
          store().update((s) => {
            const it = s.kanban.find((x) => x.id === draggedId);
            if (it) it.stage = nextStage;
          });
          draggedId = null;
          ui.toast(`Moved card to ${nextStage}`, 'success');
          render();
        });
      });
    }

    render();
  };

  /* ========================================================================
     Content Calendar
     ======================================================================== */
  window.StayCutViews.contentCalendar = function () {
    const ui = UI();
    const root = document.getElementById('app-content');
    let viewMode = 'month'; // 'month' | 'week'
    let year = 2026;
    let month = 11; // December (0-indexed)

    function openEventModal(ev = null, defaultDate = '2026-12-12') {
      const isEdit = Boolean(ev);
      const item = ev || { title: '', date: defaultDate, category: 'AI Workflows', status: 'Scheduled' };
      ui.openModal({
        title: isEdit ? 'Edit Calendar Entry' : 'Schedule Content',
        body: `
          <div class="field"><label class="field-label">Video Title</label><input id="cal-title" class="input" value="${ui.escapeHtml(item.title)}" placeholder="e.g. Local AI on 8GB Laptop" /></div>
          <div class="grid grid-2">
            <div class="field"><label class="field-label">Publish Date</label><input id="cal-date" type="date" class="input" value="${ui.escapeHtml(item.date)}" /></div>
            <div class="field">
              <label class="field-label">Status</label>
              <select id="cal-status" class="select">
                ${['Idea', 'Research', 'Outline', 'Scripting', 'Editing', 'Scheduled', 'Published'].map((s) => `<option ${s === item.status ? 'selected' : ''}>${s}</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="field"><label class="field-label">Category</label><input id="cal-cat" class="input" value="${ui.escapeHtml(item.category)}" /></div>
        `,
        footer: `
          ${isEdit ? `<button class="btn btn-danger btn-sm" id="cal-del" style="margin-right:auto;">Delete</button>` : ''}
          <button class="btn btn-secondary btn-sm" id="cal-cancel">Cancel</button>
          <button class="btn btn-primary btn-sm" id="cal-save">${isEdit ? 'Save' : 'Add to Calendar'}</button>
        `,
        onMount(modal) {
          modal.querySelector('#cal-cancel').onclick = ui.closeModal;
          modal.querySelector('#cal-del')?.addEventListener('click', () => {
            store().update((s) => { s.calendar = s.calendar.filter((x) => x.id !== item.id); });
            ui.closeModal();
            ui.toast('Removed calendar entry', 'info');
            render();
          });
          modal.querySelector('#cal-save').onclick = () => {
            const title = modal.querySelector('#cal-title').value.trim();
            if (!title) return ui.toast('Enter a video title', 'warning');
            const payload = {
              title,
              date: modal.querySelector('#cal-date').value,
              status: modal.querySelector('#cal-status').value,
              category: modal.querySelector('#cal-cat').value.trim() || 'AI Workflows'
            };
            if (isEdit) {
              store().update((s) => {
                const idx = s.calendar.findIndex((x) => x.id === item.id);
                if (idx >= 0) s.calendar[idx] = { ...s.calendar[idx], ...payload };
              });
            } else {
              store().addCalendarEvent(payload);
            }
            ui.closeModal();
            ui.toast('Calendar updated', 'success');
            render();
          };
        }
      });
    }

    function render() {
      const events = store().get().calendar;
      const monthName = new Date(year, month, 1).toLocaleString('en-US', { month: 'long', year: 'numeric' });
      const firstDow = new Date(year, month, 1).getDay();
      const daysInMonth = new Date(year, month + 1, 0).getDate();

      const cells = [];
      for (let i = 0; i < firstDow; i++) cells.push({ day: '', dateStr: '', other: true });
      for (let d = 1; d <= daysInMonth; d++) {
        const mm = String(month + 1).padStart(2, '0');
        const dd = String(d).padStart(2, '0');
        cells.push({ day: d, dateStr: `${year}-${mm}-${dd}`, other: false });
      }
      while (cells.length % 7 !== 0) cells.push({ day: '', dateStr: '', other: true });

      const visibleCells = viewMode === 'week' ? cells.slice(0, 7) : cells;

      root.innerHTML = `
        <div class="page-header">
          <div>
            <h2 class="page-title">Content Calendar</h2>
            <p class="page-subtitle">Schedule uploads, track production status, and balance content categories.</p>
          </div>
          <div class="page-actions">
            <div class="tabs">
              <button class="tab-btn ${viewMode === 'month' ? 'active' : ''}" id="cal-v-month">Monthly</button>
              <button class="tab-btn ${viewMode === 'week' ? 'active' : ''}" id="cal-v-week">Weekly</button>
            </div>
            <button class="btn btn-secondary btn-sm" id="cal-prev"><i data-lucide="chevron-left"></i></button>
            <span class="fw-600 text-sm" style="min-width:120px;text-align:center;">${monthName}</span>
            <button class="btn btn-secondary btn-sm" id="cal-next"><i data-lucide="chevron-right"></i></button>
            <button class="btn btn-primary btn-sm" id="cal-add-btn"><i data-lucide="plus"></i> Add Content</button>
          </div>
        </div>

        <div class="calendar-grid">
          ${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => `<div class="calendar-dow">${d}</div>`).join('')}
          ${visibleCells.map((c) => {
            const dayEvents = c.dateStr ? events.filter((e) => e.date === c.dateStr) : [];
            const isToday = c.dateStr === '2026-12-05';
            return `
              <div class="calendar-cell ${c.other ? 'other-month' : ''} ${isToday ? 'today' : ''}" data-date="${c.dateStr}">
                <div class="calendar-date-num">
                  <span>${c.day}</span>
                  ${c.dateStr ? `<button class="icon-btn cal-cell-add" data-date="${c.dateStr}" style="width:20px;height:20px;" title="Add on ${c.dateStr}"><i data-lucide="plus" style="width:12px;height:12px;"></i></button>` : ''}
                </div>
                ${dayEvents.map((ev) => `
                  <div class="calendar-event" data-id="${ev.id}" title="${ui.escapeHtml(ev.title)} (${ev.status})">
                    ${ui.escapeHtml(ev.title)}
                  </div>
                `).join('')}
              </div>
            `;
          }).join('')}
        </div>
      `;
      ui.renderIcons();

      document.getElementById('cal-v-month')?.addEventListener('click', () => { viewMode = 'month'; render(); });
      document.getElementById('cal-v-week')?.addEventListener('click', () => { viewMode = 'week'; render(); });
      document.getElementById('cal-prev')?.addEventListener('click', () => {
        month--; if (month < 0) { month = 11; year--; } render();
      });
      document.getElementById('cal-next')?.addEventListener('click', () => {
        month++; if (month > 11) { month = 0; year++; } render();
      });
      document.getElementById('cal-add-btn')?.addEventListener('click', () => openEventModal());

      root.querySelectorAll('.cal-cell-add').forEach((b) => {
        b.addEventListener('click', (e) => { e.stopPropagation(); openEventModal(null, b.dataset.date); });
      });
      root.querySelectorAll('.calendar-event').forEach((el) => {
        el.addEventListener('click', () => {
          const ev = store().get().calendar.find((x) => x.id === el.dataset.id);
          if (ev) openEventModal(ev);
        });
      });
    }

    render();
  };
})();
