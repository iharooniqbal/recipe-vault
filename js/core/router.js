const RV = window.RV || {};
RV.router = {
  routes: {},
  register(p, h) { this.routes[p] = h; },
  navigate(p) { if (location.hash.slice(1) !== p) location.hash = p; else this._r(p); },
  _r(p) {
    const h = this.routes[p] || this.routes.dashboard;
    if (!h) return;
    document.querySelectorAll('.nav-link').forEach(el => el.classList.toggle('active', el.dataset.route === p));
    const m = document.getElementById('main-content'); if (m) { m.innerHTML = ''; h(m); }
  },
  init() {
    window.addEventListener('hashchange', () => this._r(location.hash.slice(1) || 'dashboard'));
    this._r(location.hash.slice(1) || 'dashboard');
  }
};
window.RV = RV;
