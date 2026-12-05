/* ==========================================================================
   StayCut — Shared UI Helpers (Modals, Toasts, Clipboard, Formatters)
   ========================================================================== */

window.StayCutUI = (function () {
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatCompact(num) {
    if (num >= 1_000_000) return (num / 1_000_000).toFixed(2).replace(/\.00$/, '') + 'M';
    if (num >= 1_000) return (num / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
    return String(num);
  }

  function renderIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function toast(message, type = 'info') {
    const root = document.getElementById('toast-root');
    if (!root) return;
    const el = document.createElement('div');
    el.className = `toast toast-${type}`;
    const iconName = type === 'success' ? 'check-circle-2' : type === 'warning' ? 'alert-triangle' : 'info';
    el.innerHTML = `<i data-lucide="${iconName}" style="width:16px;height:16px;flex-shrink:0"></i><span>${escapeHtml(message)}</span>`;
    root.appendChild(el);
    renderIcons();
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(6px)';
      el.style.transition = 'all 180ms';
      setTimeout(() => el.remove(), 200);
    }, 2800);
  }

  async function copyText(text, label = 'Copied to clipboard') {
    try {
      await navigator.clipboard.writeText(text);
      toast(label, 'success');
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      toast(label, 'success');
    }
  }

  function closeModal() {
    const root = document.getElementById('modal-root');
    if (!root) return;
    root.classList.add('hidden');
    root.innerHTML = '';
  }

  function openModal({ title, body, footer = '', large = false, onMount = null }) {
    const root = document.getElementById('modal-root');
    if (!root) return;
    root.innerHTML = `
      <div class="modal-dialog ${large ? 'modal-lg' : ''}">
        <div class="modal-header">
          <h2 class="modal-title">${escapeHtml(title)}</h2>
          <button class="icon-btn" id="modal-close-x" aria-label="Close modal">
            <i data-lucide="x"></i>
          </button>
        </div>
        <div class="modal-body">${body}</div>
        ${footer ? `<div class="modal-footer">${footer}</div>` : ''}
      </div>
    `;
    root.classList.remove('hidden');
    renderIcons();
    root.querySelector('#modal-close-x')?.addEventListener('click', closeModal);
    root.onclick = (e) => {
      if (e.target === root) closeModal();
    };
    if (typeof onMount === 'function') onMount(root);
  }

  function confirmDialog({ title, message, confirmText = 'Confirm', danger = false, onConfirm }) {
    openModal({
      title,
      body: `<p class="text-secondary text-sm">${escapeHtml(message)}</p>`,
      footer: `
        <button class="btn btn-secondary btn-sm" id="confirm-cancel">Cancel</button>
        <button class="btn ${danger ? 'btn-danger' : 'btn-primary'} btn-sm" id="confirm-ok">${escapeHtml(confirmText)}</button>
      `,
      onMount(root) {
        root.querySelector('#confirm-cancel').addEventListener('click', closeModal);
        root.querySelector('#confirm-ok').addEventListener('click', () => {
          closeModal();
          if (onConfirm) onConfirm();
        });
      }
    });
  }

  function demoBanner(text) {
    return `
      <div class="demo-banner">
        <div class="demo-banner-left">
          <i data-lucide="flask-conical"></i>
          <span>${escapeHtml(text)}</span>
        </div>
        <span class="badge badge-warning">DEMO DATA</span>
      </div>
    `;
  }

  function tierBadge(tier) {
    if (tier === 'Outlier') return '<span class="badge badge-accent">Outlier</span>';
    if (tier === 'Strong') return '<span class="badge badge-success">Strong</span>';
    if (tier === 'Underperforming') return '<span class="badge badge-danger">Low</span>';
    return '<span class="badge badge-neutral">Average</span>';
  }

  return {
    escapeHtml,
    formatCompact,
    renderIcons,
    toast,
    copyText,
    openModal,
    closeModal,
    confirmDialog,
    demoBanner,
    tierBadge
  };
})();
