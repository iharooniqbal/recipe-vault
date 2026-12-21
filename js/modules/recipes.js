const RV = window.RV || {}; RV.modules = RV.modules || {};
RV.modules.recipes = {
  render(c) {
    const recipes = RV.storage.getRecipes();
    c.innerHTML = `
      <div class="page-header flex-between"><div><h1>Recipes</h1><p class="subtitle">${recipes.length} saved</p></div>
      <button class="btn btn-primary" id="add">+ Add Recipe</button></div>
      <div class="card-grid">${recipes.length === 0 ? '<div class="empty-state full"><p>No recipes yet.</p></div>' :
        recipes.map(r => `<article class="card"><div class="card-header"><h3>${RV.utils.escapeHtml(r.title)}</h3>
          <span class="badge">${RV.utils.escapeHtml(r.category || '')}</span></div>
          <div class="card-body"><p>${r.time || '?'} min · Serves ${r.servings || '?'}</p>
            <p class="muted">${(r.ingredients || []).slice(0,4).join(', ')}${(r.ingredients||[]).length > 4 ? '…' : ''}</p></div>
          <div class="card-actions"><button class="btn btn-ghost btn-sm" data-view="${r.id}">View</button>
            <button class="btn btn-danger btn-sm" data-del="${r.id}">Delete</button></div></article>`).join('')}</div>
      <div id="modal" class="modal hidden"><div class="modal-backdrop"></div><div class="modal-content">
        <h2 id="mt">Add Recipe</h2>
        <form id="form">
          <input type="hidden" id="rid">
          <div class="form-row"><label>Title *</label><input class="input" id="title" required></div>
          <div class="form-row two-col"><div><label>Category</label><input class="input" id="cat" placeholder="main, breakfast…"></div>
            <div><label>Time (min)</label><input type="number" class="input" id="time" min="1"></div></div>
          <div class="form-row"><label>Servings</label><input type="number" class="input" id="serv" min="1"></div>
          <div class="form-row"><label>Ingredients (comma separated)</label><input class="input" id="ing"></div>
          <div class="form-row"><label>Steps</label><textarea class="input" id="steps" rows="3"></textarea></div>
          <div class="form-actions"><button type="button" class="btn btn-ghost" id="cancel">Cancel</button><button type="submit" class="btn btn-primary">Save</button></div>
        </form></div></div>`;
    const modal = c.querySelector('#modal');
    const open = (r = null) => {
      c.querySelector('#mt').textContent = r ? 'Edit Recipe' : 'Add Recipe';
      c.querySelector('#rid').value = r?.id || '';
      c.querySelector('#title').value = r?.title || '';
      c.querySelector('#cat').value = r?.category || '';
      c.querySelector('#time').value = r?.time || '';
      c.querySelector('#serv').value = r?.servings || '';
      c.querySelector('#ing').value = (r?.ingredients || []).join(', ');
      c.querySelector('#steps').value = r?.steps || '';
      modal.classList.remove('hidden');
    };
    c.querySelector('#add').onclick = () => open();
    c.querySelector('#cancel').onclick = () => modal.classList.add('hidden');
    modal.querySelector('.modal-backdrop').onclick = () => modal.classList.add('hidden');
    c.querySelector('#form').onsubmit = e => {
      e.preventDefault();
      const id = c.querySelector('#rid').value;
      const data = {
        title: c.querySelector('#title').value.trim(),
        category: c.querySelector('#cat').value.trim(),
        time: parseInt(c.querySelector('#time').value) || null,
        servings: parseInt(c.querySelector('#serv').value) || null,
        ingredients: c.querySelector('#ing').value.split(',').map(s => s.trim()).filter(Boolean),
        steps: c.querySelector('#steps').value.trim()
      };
      if (!data.title) return;
      if (id) RV.storage.updateRecipe(id, data); else RV.storage.addRecipe({ id: RV.utils.uid('r'), ...data });
      RV.utils.toast('Saved', 'success'); modal.classList.add('hidden'); this.render(c);
    };
    c.querySelector('.card-grid').onclick = e => {
      const del = e.target.closest('[data-del]')?.dataset.del;
      const view = e.target.closest('[data-view]')?.dataset.view;
      if (del && confirm('Delete recipe?')) { RV.storage.deleteRecipe(del); this.render(c); }
      if (view) {
        const r = RV.storage.getRecipes().find(x => x.id === view);
        if (r) alert(`${r.title}\n\nIngredients:\n${(r.ingredients||[]).join('\n')}\n\nSteps:\n${r.steps || ''}`);
      }
    };
  }
};
window.RV = RV;
