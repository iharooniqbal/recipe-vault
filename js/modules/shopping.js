const RV = window.RV || {}; RV.modules = RV.modules || {};
RV.modules.shopping = {
  render(c) {
    const items = RV.storage.getShopping();
    c.innerHTML = `
      <div class="page-header flex-between"><div><h1>Shopping List</h1><p class="subtitle">${items.filter(i => !i.checked).length} remaining</p></div>
      <button class="btn btn-primary" id="add">+ Add Item</button></div>
      <ul class="task-list detailed" id="list">
        ${items.length === 0 ? '<div class="empty-state full"><p>List is empty.</p></div>' :
          items.map(i => `<li class="task-item ${i.checked ? 'completed' : ''}">
            <div class="task-info"><div class="task-title">${RV.utils.escapeHtml(i.item)}</div>
            <div class="task-meta">${RV.utils.escapeHtml(i.qty || '')}</div></div>
            <div class="task-actions">
              <button class="btn btn-ghost btn-sm" data-toggle="${i.id}">${i.checked ? '↩' : '✓'}</button>
              <button class="btn btn-danger btn-sm" data-del="${i.id}">✕</button>
            </div></li>`).join('')}
      </ul>
      <div id="modal" class="modal hidden"><div class="modal-backdrop"></div><div class="modal-content">
        <h2>Add Item</h2>
        <form id="form">
          <div class="form-row"><label>Item *</label><input class="input" id="item" required></div>
          <div class="form-row"><label>Quantity</label><input class="input" id="qty"></div>
          <div class="form-actions"><button type="button" class="btn btn-ghost" id="cancel">Cancel</button><button type="submit" class="btn btn-primary">Add</button></div>
        </form></div></div>`;
    const modal = c.querySelector('#modal');
    c.querySelector('#add').onclick = () => modal.classList.remove('hidden');
    c.querySelector('#cancel').onclick = () => modal.classList.add('hidden');
    modal.querySelector('.modal-backdrop').onclick = () => modal.classList.add('hidden');
    c.querySelector('#form').onsubmit = e => {
      e.preventDefault();
      RV.storage.addShopping({ id: RV.utils.uid('s'), item: c.querySelector('#item').value.trim(), qty: c.querySelector('#qty').value.trim(), checked: false });
      RV.utils.toast('Added', 'success'); modal.classList.add('hidden'); this.render(c);
    };
    c.querySelector('#list').onclick = e => {
      const tog = e.target.closest('[data-toggle]')?.dataset.toggle;
      const del = e.target.closest('[data-del]')?.dataset.del;
      if (tog) {
        const item = RV.storage.getShopping().find(x => x.id === tog);
        if (item) RV.storage.updateShopping(tog, { checked: !item.checked });
        this.render(c);
      }
      if (del) { RV.storage.deleteShopping(del); this.render(c); }
    };
  }
};
window.RV = RV;
