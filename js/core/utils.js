const RV = window.RV || {};
RV.utils = {
  uid(prefix = 'id') {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  },
  formatDate(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    return isNaN(d) ? iso : d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
  },
  daysUntil(dateStr) {
    if (!dateStr) return null;
    const t = new Date(dateStr); const today = new Date();
    today.setHours(0,0,0,0); t.setHours(0,0,0,0);
    return Math.round((t - today) / 86400000);
  },
  relativeDue(dateStr) {
    const d = this.daysUntil(dateStr);
    if (d === null) return '—';
    if (d < 0) return `${Math.abs(d)}d overdue`;
    if (d === 0) return 'Today';
    if (d === 1) return 'Tomorrow';
    return `In ${d}d`;
  },
  escapeHtml(str) {
    if (str == null) return '';
    const div = document.createElement('div');
    div.textContent = String(str);
    return div.innerHTML;
  },
  capitalize(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : ''; },
  toast(msg, type = 'info', ms = 3000) {
    const el = document.createElement('div');
    el.className = `gg-toast gg-toast-${type}`;
    el.textContent = msg;
    document.body.appendChild(el);
    requestAnimationFrame(() => el.classList.add('show'));
    setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 300); }, ms);
  },
  downloadJSON(data, filename) {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
    URL.revokeObjectURL(a.href);
  }
};
window.RV = RV;
