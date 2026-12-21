document.addEventListener('DOMContentLoaded', () => {
  RV.router.register('dashboard', el => RV.modules.dashboard.render(el));
  RV.router.register('recipes', el => RV.modules.recipes.render(el));
  RV.router.register('shopping', el => RV.modules.shopping.render(el));
  RV.router.register('settings', el => RV.modules.settings.render(el));
  RV.app.init();
});
