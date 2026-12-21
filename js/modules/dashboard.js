const RV = window.RV || {}; RV.modules = RV.modules || {};
RV.modules.dashboard = {
  render(c) {
    const recipes = RV.storage.getRecipes();
    const shopping = RV.storage.getShopping().filter(s => !s.checked);
    c.innerHTML = `
      <div class="page-header"><h1>Dashboard</h1><p class="subtitle">Your kitchen at a glance</p></div>
      <div class="stats-grid">
        <div class="stat-card"><div class="stat-value">${recipes.length}</div><div class="stat-label">Recipes</div></div>
        <div class="stat-card"><div class="stat-value">${shopping.length}</div><div class="stat-label">Shopping items</div></div>
      </div>
      <div class="dashboard-grid">
        <section class="panel"><div class="panel-header"><h2>Recent Recipes</h2><a href="#recipes" class="text-link">All</a></div>
          <div class="panel-body">${recipes.length === 0 ? '<div class="empty-state"><p>No recipes.</p><button class="btn btn-primary btn-sm" id="ls">Load sample</button></div>' :
            `<ul class="mini-plant-list">${recipes.slice(0,5).map(r => `<li><strong>${RV.utils.escapeHtml(r.title)}</strong><span class="muted">${r.time || '?'} min · ${r.category || ''}</span></li>`).join('')}</ul>`}</div></section>
        <section class="panel"><div class="panel-header"><h2>Shopping List</h2><a href="#shopping" class="text-link">Full list</a></div>
          <div class="panel-body">${shopping.length === 0 ? '<p class="muted">List is clear.</p>' : `<ul class="task-list">${shopping.slice(0,6).map(s => `<li class="task-item"><div class="task-info"><div class="task-title">${RV.utils.escapeHtml(s.item)}</div><div class="task-meta">${RV.utils.escapeHtml(s.qty || '')}</div></div></li>`).join('')}</ul>`}</div></section>
      </div>`;
    c.querySelector('#ls')?.addEventListener('click', () => RV.app.loadSample());
  }
};
window.RV = RV;
