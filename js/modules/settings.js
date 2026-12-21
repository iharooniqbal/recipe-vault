const RV = window.RV || {}; RV.modules = RV.modules || {};
RV.modules.settings = {
  render(c) {
    const s = RV.storage.getSettings();
    c.innerHTML = `
      <div class="page-header"><h1>Settings</h1></div>
      <div class="settings-grid">
        <section class="panel"><div class="panel-header"><h2>Theme</h2></div><div class="panel-body">
          <select class="input" id="theme"><option value="system" ${s.theme==='system'?'selected':''}>System</option>
          <option value="light" ${s.theme==='light'?'selected':''}>Light</option><option value="dark" ${s.theme==='dark'?'selected':''}>Dark</option></select>
        </div></section>
        <section class="panel"><div class="panel-header"><h2>Sample</h2></div><div class="panel-body">
          <button class="btn btn-primary" id="sample">Load Sample Recipes</button>
        </div></section>
        <section class="panel"><div class="panel-header"><h2>Backup</h2></div><div class="panel-body">
          <div class="btn-row"><button class="btn btn-primary" id="export">Export</button>
            <label class="btn btn-ghost">Import<input type="file" id="import" accept=".json" hidden></label></div>
        </div></section>
        <section class="panel"><div class="panel-header"><h2>Reset</h2></div><div class="panel-body">
          <button class="btn btn-danger" id="clear">Clear All</button>
        </div></section>
      </div>`;
    c.querySelector('#theme').onchange = e => { RV.app.setTheme(e.target.value); RV.utils.toast('Theme updated', 'success'); };
    c.querySelector('#sample').onclick = () => RV.app.loadSample();
    c.querySelector('#export').onclick = () => { RV.utils.downloadJSON(RV.storage.exportAll(), 'recipevault-backup.json'); RV.utils.toast('Exported', 'success'); };
    c.querySelector('#import').onchange = async e => {
      try { const d = JSON.parse(await e.target.files[0].text()); if (confirm('Overwrite?')) { RV.storage.importAll(d); RV.utils.toast('Imported', 'success'); RV.router.navigate('dashboard'); } } catch { RV.utils.toast('Invalid', 'error'); }
      e.target.value = '';
    };
    c.querySelector('#clear').onclick = () => { if (confirm('Delete all?')) { RV.storage.clearAll(); RV.utils.toast('Cleared', 'info'); this.render(c); } };
  }
};
window.RV = RV;
