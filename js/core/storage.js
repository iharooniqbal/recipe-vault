const RV = window.RV || {};
RV.storage = {
  KEYS: { recipes: 'rv_recipes', meals: 'rv_meals', shopping: 'rv_shopping', settings: 'rv_settings' },
  get(k, fb = []) { try { const r = localStorage.getItem(k); return r === null ? fb : JSON.parse(r); } catch { return fb; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } },
  getRecipes() { return this.get(this.KEYS.recipes); }, saveRecipes(l) { return this.set(this.KEYS.recipes, l); },
  addRecipe(r) { const l = this.getRecipes(); l.push(r); this.saveRecipes(l); return r; },
  updateRecipe(id, p) { const l = this.getRecipes(); const i = l.findIndex(x => x.id === id); if (i < 0) return null; l[i] = {...l[i], ...p}; this.saveRecipes(l); return l[i]; },
  deleteRecipe(id) { this.saveRecipes(this.getRecipes().filter(r => r.id !== id)); },
  getMeals() { return this.get(this.KEYS.meals); }, saveMeals(l) { return this.set(this.KEYS.meals, l); },
  addMeal(m) { const l = this.getMeals(); l.push(m); this.saveMeals(l); return m; },
  deleteMeal(id) { this.saveMeals(this.getMeals().filter(m => m.id !== id)); },
  getShopping() { return this.get(this.KEYS.shopping); }, saveShopping(l) { return this.set(this.KEYS.shopping, l); },
  addShopping(s) { const l = this.getShopping(); l.push(s); this.saveShopping(l); return s; },
  updateShopping(id, p) { const l = this.getShopping(); const i = l.findIndex(x => x.id === id); if (i < 0) return null; l[i] = {...l[i], ...p}; this.saveShopping(l); return l[i]; },
  deleteShopping(id) { this.saveShopping(this.getShopping().filter(s => s.id !== id)); },
  getSettings() { return this.get(this.KEYS.settings, { theme: 'system' }); },
  saveSettings(s) { return this.set(this.KEYS.settings, s); },
  exportAll() { return { version: '1.0', recipes: this.getRecipes(), meals: this.getMeals(), shopping: this.getShopping(), settings: this.getSettings() }; },
  importAll(d) { if (d.recipes) this.saveRecipes(d.recipes); if (d.meals) this.saveMeals(d.meals); if (d.shopping) this.saveShopping(d.shopping); if (d.settings) this.saveSettings(d.settings); },
  clearAll() { Object.values(this.KEYS).forEach(k => localStorage.removeItem(k)); }
};
window.RV = RV;
