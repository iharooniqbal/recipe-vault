const RV = window.RV || {};
RV.app = {
  init() {
    this.applyTheme();
    document.addEventListener('click', e => {
      if (e.target.closest('#nav-toggle')) document.body.classList.toggle('nav-open');
      if (e.target.closest('.nav-link')) document.body.classList.remove('nav-open');
    });
    RV.router.init();
  },
  applyTheme() {
    let t = RV.storage.getSettings().theme || 'system';
    if (t === 'system') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
  },
  setTheme(theme) {
    const s = RV.storage.getSettings(); s.theme = theme; RV.storage.saveSettings(s); this.applyTheme();
  },
  loadSample() {
    RV.storage.saveRecipes([
      {id:'r1', title:'Classic Tomato Pasta', category:'main', time:25, servings:4, ingredients:['pasta','tomatoes','garlic','olive oil','basil'], steps:'Cook pasta. Sauté garlic and tomatoes. Combine.', notes:''},
      {id:'r2', title:'Avocado Toast', category:'breakfast', time:10, servings:1, ingredients:['bread','avocado','salt','pepper','lemon'], steps:'Toast bread. Mash avocado. Season.', notes:''},
      {id:'r3', title:'Chicken Stir Fry', category:'main', time:30, servings:3, ingredients:['chicken','broccoli','soy sauce','ginger','rice'], steps:'Stir fry chicken. Add vegetables. Serve over rice.', notes:''}
    ]);
    RV.storage.saveShopping([
      {id:'s1', item:'Pasta', qty:'500g', checked:false},
      {id:'s2', item:'Avocados', qty:'3', checked:false},
      {id:'s3', item:'Chicken breast', qty:'600g', checked:true}
    ]);
    RV.utils.toast('Sample recipes loaded', 'success');
    RV.router.navigate('dashboard');
  }
};
window.RV = RV;
