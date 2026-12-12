const LANGS = [
  { code: 'ar', label: 'العربية', dir: 'rtl' },
  { code: 'fr', label: 'Français', dir: 'ltr' },
  { code: 'en', label: 'English', dir: 'ltr' },
  { code: 'es', label: 'Español', dir: 'ltr' },
  { code: 'de', label: 'Deutsch', dir: 'ltr' },
  { code: 'it', label: 'Italiano', dir: 'ltr' },
  { code: 'pt', label: 'Português', dir: 'ltr' },
  { code: 'tr', label: 'Türkçe', dir: 'ltr' },
  { code: 'ru', label: 'Русский', dir: 'ltr' },
  { code: 'zh', label: '中文', dir: 'ltr' }
];

const I18N = {
  ar: {
    appName: 'Mariok m3ak',
    themeGreen: 'أخضر زمردي',
    themeLight: 'فاتح',
    themeDark: 'داكن',
    heroTitle: 'Mariok m3ak — خزانتك الذكية وتنسيق الستايلات',
    heroDesc: 'رتب ملابسك، اختر تيشيرت أو تريكو مع جاكيت اختياري، وولّد 5 تنسيقات كاملة بذكاء داخل غرفة الملابس مع حفظ ستايلات بلا حدود.',
    savedStyles: 'الستايلات المحفوظة',
    unlimited: '∞ بلا حدود',
    itemsCount: 'قطع الملابس',
    backHome: '← الصفحة الرئيسية',
    homeAddStyleDesc: 'اختر تيشيرت أو تريكو وأضف جاكيت اختياري أو تخطاه، ثم أنشئ 5 تنسيقات كاملة واحفظ ستايلات بلا حدود.',
    homeAddStyleBtn: 'إضافة ستايل وإنشاء 5 تنسيقات',
    homeSearchDesc: 'ابحث عن أي ستايل وطبّقه على ملابسك لتوليد 5 تنسيقات مرتبة داخل غرفة الملابس.',
    homeSearchBtn: 'البحث عن ستايل',
    homeSavedDesc: 'استعرض جميع الستايلات التي حفظتها بدون قيود أو حدود.',
    homeSavedBtn: 'الستايلات المحفوظة',
    chooseBaseType: 'اختر القطعة الأساسية أولاً:',
    tshirt: 'تيشيرت (T-Shirt)',
    tricot: 'تريكو (Tricot)',
    jacketStepTitle: 'خطوة الجاكيت (اختياري)',
    jacketStepDesc: 'يمكنك تخطي الجاكيت أو تصوير/إضافة جاكيت يلبس من الفوق.',
    skipJacket: 'تخطي الجاكيت',
    addJacketPhoto: '📷 إضافة / تصوير جاكيت',
    addPiece: '+ إضافة قطعة / صورة',
    selectPiecesHint: 'اختر القطع التي تريد اعتمادها في التوليد (إذا لم تحدد، سيتم استخدام جميع قطعك):',
    generate5Btn: '✨ إنشاء 5 تنسيقات (داخل الغرفة)',
    searchPlaceholder: 'ابحث عن ستايل (مثال: Old Money, Smart Casual, Streetwear...)',
    apply5OnWardrobe: 'تطبيق 5 تنسيقات على ملابسي',
    saveLook: 'حفظ',
    saved: 'تم الحفظ',
    regen5: '🔄 توليد 5 تنسيقات جديدة',
    switchRoomBg: '🏠 تبديل خلفية الغرفة والإضاءة',
    downloadPng: '⬇️ تحميل اللوحة PNG',
    noSavedStyles: 'لا توجد ستايلات محفوظة بعد.',
    savedToast: 'تم حفظ الستايل بنجاح!',
    roomWarm: 'غرفة ملابس دافئة — إضاءة ناعمة',
    roomSage: 'غرفة خزانة خضراء هادئة',
    roomStudio: 'غرفة قياس عصرية — إضاءة محايدة',
    roomWood: 'غرفة خشبية كلاسيكية — إضاءة دافئة'
  },
  fr: {
    appName: 'Mariok m3ak',
    themeGreen: 'Vert émeraude',
    themeLight: 'Clair',
    themeDark: 'Sombre',
    heroTitle: 'Mariok m3ak — Garde-robe & Styles intelligents',
    heroDesc: 'Choisissez T-shirt ou Tricot avec veste optionnelle, générez 5 tenues complètes dans un dressing et sauvegardez des styles illimités.',
    savedStyles: 'Styles enregistrés',
    unlimited: '∞ Illimité',
    itemsCount: 'Pièces',
    backHome: '← Accueil',
    homeAddStyleDesc: 'Choisissez T-shirt ou Tricot, ajoutez ou passez la veste, puis générez 5 tenues complètes avec styles illimités.',
    homeAddStyleBtn: 'Ajouter un style & générer 5 tenues',
    homeSearchDesc: 'Recherchez un style et appliquez-le à vos vêtements pour générer 5 tenues dans un dressing.',
    homeSearchBtn: 'Rechercher un style',
    homeSavedDesc: 'Consultez tous vos styles enregistrés sans aucune limite.',
    homeSavedBtn: 'Styles enregistrés',
    chooseBaseType: 'Choisissez d’abord la pièce principale :',
    tshirt: 'T-Shirt',
    tricot: 'Tricot',
    jacketStepTitle: 'Étape Veste (Optionnel)',
    jacketStepDesc: 'Passez cette étape ou ajoutez/photographiez une veste à porter par-dessus.',
    skipJacket: 'Passer la veste',
    addJacketPhoto: '📷 Ajouter / Photo veste',
    addPiece: '+ Ajouter pièce / photo',
    selectPiecesHint: 'Sélectionnez les pièces à utiliser (sinon toutes vos pièces seront utilisées) :',
    generate5Btn: '✨ Générer 5 tenues (Dressing)',
    searchPlaceholder: 'Rechercher un style (ex: Old Money, Smart Casual, Streetwear...)',
    apply5OnWardrobe: 'Appliquer 5 tenues à mes vêtements',
    saveLook: 'Enregistrer',
    saved: 'Enregistré',
    regen5: '🔄 Générer 5 nouvelles tenues',
    switchRoomBg: '🏠 Changer le décor & l’éclairage',
    downloadPng: '⬇️ Télécharger PNG',
    noSavedStyles: 'Aucun style enregistré pour le moment.',
    savedToast: 'Style enregistré !',
    roomWarm: 'Dressing chaleureux — lumière douce',
    roomSage: 'Dressing vert sauge apaisant',
    roomStudio: 'Cabine moderne — lumière neutre',
    roomWood: 'Dressing bois classique — lumière chaude'
  },
  en: {
    appName: 'Mariok m3ak',
    themeGreen: 'Emerald Green',
    themeLight: 'Light',
    themeDark: 'Dark',
    heroTitle: 'Mariok m3ak — Smart Wardrobe & Outfit Builder',
    heroDesc: 'Pick a T-shirt or Tricot with an optional jacket step, generate 5 complete outfits inside a room setting, and save unlimited styles.',
    savedStyles: 'Saved Styles',
    unlimited: '∞ Unlimited',
    itemsCount: 'Wardrobe Items',
    backHome: '← Home',
    homeAddStyleDesc: 'Choose T-shirt or Tricot, skip or add a jacket, then generate 5 full outfits with unlimited saved styles.',
    homeAddStyleBtn: 'Add Style & Generate 5 Outfits',
    homeSearchDesc: 'Search styles and apply them to your clothes to generate 5 room-styled outfits.',
    homeSearchBtn: 'Search Style',
    homeSavedDesc: 'Browse all your saved styles with no limits.',
    homeSavedBtn: 'Saved Styles',
    chooseBaseType: 'Choose your base top first:',
    tshirt: 'T-Shirt',
    tricot: 'Tricot',
    jacketStepTitle: 'Jacket Step (Optional)',
    jacketStepDesc: 'Skip the jacket or snap/add an outer jacket to wear over your top.',
    skipJacket: 'Skip Jacket',
    addJacketPhoto: '📷 Add / Photo Jacket',
    addPiece: '+ Add Item / Photo',
    selectPiecesHint: 'Select items to include (or leave unselected to use all wardrobe items):',
    generate5Btn: '✨ Generate 5 Outfits (Room View)',
    searchPlaceholder: 'Search style (e.g. Old Money, Smart Casual, Streetwear...)',
    apply5OnWardrobe: 'Apply 5 Outfits to My Clothes',
    saveLook: 'Save',
    saved: 'Saved',
    regen5: '🔄 Generate 5 New Outfits',
    switchRoomBg: '🏠 Switch Room & Lighting',
    downloadPng: '⬇️ Download PNG',
    noSavedStyles: 'No saved styles yet.',
    savedToast: 'Style saved!',
    roomWarm: 'Warm Dressing Room — Soft Light',
    roomSage: 'Calm Sage Closet Room',
    roomStudio: 'Modern Fitting Room — Balanced Light',
    roomWood: 'Classic Wood Room — Warm Light'
  }
};

const STYLES_CATALOG = [
  { id: 'old-money', name: 'Old Money', desc: 'كلاسيكي راقٍ بألوان هادئة ومنسجمة داخل الغرفة.' },
  { id: 'smart-casual', name: 'Smart Casual', desc: 'توازن أنيق بين الكاجوال والمرتب.' },
  { id: 'streetwear', name: 'Streetwear', desc: 'ستايل عصري مريح مع طبقات وجاكيت/تيشيرت.' },
  { id: 'minimalist', name: 'Minimalist', desc: 'بساطة وألوان نظيفة ومتناسقة.' },
  { id: 'autumn-layer', name: 'Autumn Layers', desc: 'طبقات خريفية بتريكو أو جاكيت خفيف.' }
];

const ROOM_THEMES = [
  { key: 'roomWarm', bgTop: '#efe9df', bgBot: '#dfd6c7', wallAccent: '#cbbba4', floor: '#c5b49b', trim: '#7c6750' },
  { key: 'roomSage', bgTop: '#e4ece6', bgBot: '#cfdcd3', wallAccent: '#b4c7ba', floor: '#b8c4b9', trim: '#3f5e4d' },
  { key: 'roomStudio', bgTop: '#eceff2', bgBot: '#d9dfe6', wallAccent: '#c2cbd4', floor: '#c8cfd6', trim: '#4b5563' },
  { key: 'roomWood', bgTop: '#eee4d8', bgBot: '#d8c5b0', wallAccent: '#c3ab90', floor: '#b89876', trim: '#5c4028' }
];

const SAMPLE_ITEMS = [
  { id: 's-tee-1', cat: 'tshirt', label: 'تيشيرت أبيض', color: '#f8fafc', accent: '#cbd5e1', src: '' },
  { id: 's-tee-2', cat: 'tshirt', label: 'تيشيرت أخضر', color: '#2d6a4f', accent: '#1b4332', src: '' },
  { id: 's-tri-1', cat: 'tricot', label: 'تريكو بيج', color: '#d4b483', accent: '#a68052', src: '' },
  { id: 's-tri-2', cat: 'tricot', label: 'تريكو رمادي', color: '#9ca3af', accent: '#4b5563', src: '' },
  { id: 's-jac-1', cat: 'jacket', label: 'جاكيت زيتي', color: '#556b2f', accent: '#3b4d20', src: '' },
  { id: 's-jac-2', cat: 'jacket', label: 'جاكيت كحلي', color: '#1e3a5f', accent: '#10233b', src: '' },
  { id: 's-pan-1', cat: 'pants', label: 'سروال رمادي', color: '#4b5563', accent: '#374151', src: '' },
  { id: 's-pan-2', cat: 'pants', label: 'سروال بيج', color: '#c8b89d', accent: '#9e8c6c', src: '' },
  { id: 's-sho-1', cat: 'shoes', label: 'حذاء أبيض', color: '#f3f4f6', accent: '#9ca3af', src: '' },
  { id: 's-acc-1', cat: 'accessories', label: 'قبعة', color: '#334155', accent: '#1e293b', src: '' }
];

const state = {
  route: 'home',
  lang: localStorage.getItem('lang') || 'ar',
  theme: localStorage.getItem('theme') || 'theme-green',
  plan: 'unlimited',
  libs: JSON.parse(localStorage.getItem('libs') || 'null') || SAMPLE_ITEMS,
  styles: JSON.parse(localStorage.getItem('styles') || '[]'),
  baseChoice: 'tshirt',
  skipJacket: false,
  selectedIds: [],
  generated5: [],
  roomIdx: 0,
  activeStyleQuery: '',
  pendingCategory: 'tshirt'
};

function t(key) {
  const dict = I18N[state.lang] || I18N.ar;
  return dict[key] || I18N.en[key] || I18N.ar[key] || key;
}

function saveStorage() {
  localStorage.setItem('libs', JSON.stringify(state.libs));
  localStorage.setItem('styles', JSON.stringify(state.styles));
  localStorage.setItem('plan', 'unlimited');
  localStorage.setItem('lang', state.lang);
  localStorage.setItem('theme', state.theme);
}

function showToast(msg) {
  const old = document.querySelector('.toast');
  if (old) old.remove();
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2200);
}

function applyLangAndTheme() {
  const langMeta = LANGS.find(l => l.code === state.lang) || LANGS[0];
  document.documentElement.lang = langMeta.code;
  document.documentElement.dir = langMeta.dir;
  document.body.className = state.theme;

  const langSel = document.getElementById('langSelect');
  langSel.innerHTML = LANGS.map(l =>
    `<option value="${l.code}" ${l.code === state.lang ? 'selected' : ''}>${l.label}</option>`
  ).join('');

  const themeSel = document.getElementById('themeSelect');
  themeSel.value = state.theme;
  themeSel.querySelectorAll('[data-i18n]').forEach(opt => {
    opt.textContent = t(opt.getAttribute('data-i18n'));
  });

  document.getElementById('appName').textContent = t('appName');
}

function byCat(cat, pool) {
  const list = (pool || state.libs).filter(x => x.cat === cat);
  return list.length ? list : SAMPLE_ITEMS.filter(x => x.cat === cat);
}

function pick(list, idx, offset = 0) {
  return list[(idx + offset) % list.length];
}

function buildFiveOutfits(styleLabel = '') {
  const pool = state.selectedIds.length
    ? state.libs.filter(i => state.selectedIds.includes(i.id))
    : state.libs;

  const tops = byCat(state.baseChoice, pool);
  const altTops = byCat(state.baseChoice === 'tshirt' ? 'tricot' : 'tshirt', pool);
  const jackets = state.skipJacket ? [] : byCat('jacket', pool);
  const pants = byCat('pants', pool);
  const shoes = byCat('shoes', pool);
  const accs = byCat('accessories', pool);

  const out = [];
  for (let i = 0; i < 5; i++) {
    const mainTop = i % 3 === 2 ? pick(altTops, i, 1) : pick(tops, i, 0);
    const jacketItem = state.skipJacket ? null : pick(jackets, i, 1);
    const pantItem = pick(pants, i, 2);
    const shoeItem = pick(shoes, i, 0);
    const accItem = pick(accs, i, 1);
    out.push({
      id: `${Date.now()}-${i}-${Math.random().toString(36).slice(2, 6)}`,
      number: i + 1,
      styleName: styleLabel || `${t(state.baseChoice)} #${i + 1}`,
      baseType: state.baseChoice,
      jacketSkipped: state.skipJacket,
      acc: accItem,
      jacket: jacketItem,
      top: mainTop,
      pants: pantItem,
      shoes: shoeItem
    });
  }
  state.generated5 = out;
  state.roomIdx = (state.roomIdx + 1) % ROOM_THEMES.length;
  return out;
}

function drawGarmentSlot(ctx, item, x, y, w, h, label) {
  ctx.save();
  ctx.fillStyle = 'rgba(255,255,255,0.72)';
  ctx.strokeStyle = 'rgba(27,67,50,0.16)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 12);
  ctx.fill();
  ctx.stroke();

  if (item && item.src && item._img) {
    const pad = 6;
    ctx.drawImage(item._img, x + pad, y + pad, w - pad * 2, h - pad * 2);
  } else {
    const color = (item && item.color) || '#94a3b8';
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x + 18, y + 12, w - 36, h - 32, 10);
    ctx.fill();

    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 11px Cairo, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText((item && item.label) || label, x + w / 2, y + h - 7);
  }
  ctx.restore();
}

async function renderFiveSheetCanvas() {
  const canvas = document.getElementById('fiveSheetCanvas');
  if (!canvas || !state.generated5.length) return;

  const room = ROOM_THEMES[state.roomIdx % ROOM_THEMES.length];
  const W = 1200;
  const H = 980;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // Preload user images
  const allItems = state.generated5.flatMap(o => [o.acc, o.jacket, o.top, o.pants, o.shoes]).filter(Boolean);
  await Promise.all(allItems.map(it => new Promise(res => {
    if (!it.src) return res();
    const img = new Image();
    img.onload = () => { it._img = img; res(); };
    img.onerror = () => res();
    img.src = it.src;
  })));

  // Room background & indoor wardrobe architecture
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, room.bgTop);
  grad.addColorStop(0.72, room.bgBot);
  grad.addColorStop(0.72, room.floor);
  grad.addColorStop(1, room.floor);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Indoor closet shelves & warm light accents
  ctx.fillStyle = 'rgba(255,255,255,0.25)';
  ctx.fillRect(36, 118, W - 72, 600);

  ctx.fillStyle = room.trim;
  ctx.fillRect(54, 134, 16, 560);
  ctx.fillRect(W - 70, 134, 16, 560);
  ctx.fillRect(54, 134, W - 108, 14);

  // Header text inside room sheet
  ctx.fillStyle = '#12211a';
  ctx.font = '800 32px Cairo, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Mariok m3ak — 5 تنسيقات داخل الغرفة', W / 2, 64);

  ctx.fillStyle = '#3f5249';
  ctx.font = '600 18px Cairo, sans-serif';
  ctx.fillText(t(room.key), W / 2, 96);

  // 5 columns vertically stacked (Accessory -> Jacket? -> Top -> Pants -> Shoes)
  const colGap = 18;
  const marginX = 78;
  const colW = (W - marginX * 2 - colGap * 4) / 5;
  const startY = 156;

  state.generated5.forEach((look, idx) => {
    const cx = marginX + idx * (colW + colGap);

    ctx.fillStyle = 'rgba(255,255,255,0.84)';
    ctx.beginPath();
    ctx.roundRect(cx, startY, colW, 520, 18);
    ctx.fill();

    ctx.fillStyle = '#1b4332';
    ctx.font = '800 22px Cairo, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${look.number}`, cx + colW / 2, startY + 32);

    let cursorY = startY + 46;
    drawGarmentSlot(ctx, look.acc, cx + 12, cursorY, colW - 24, 72, 'إكسسوار');
    cursorY += 80;

    if (look.jacket) {
      drawGarmentSlot(ctx, look.jacket, cx + 12, cursorY, colW - 24, 105, 'جاكيت');
      cursorY += 113;
    }

    drawGarmentSlot(ctx, look.top, cx + 12, cursorY, colW - 24, look.jacket ? 105 : 145, t(look.baseType));
    cursorY += look.jacket ? 113 : 153;

    drawGarmentSlot(ctx, look.pants, cx + 12, cursorY, colW - 24, 115, 'سروال');
    cursorY += 123;

    drawGarmentSlot(ctx, look.shoes, cx + 12, cursorY, colW - 24, 74, 'حذاء');
  });

  // Floor caption
  ctx.fillStyle = '#12211a';
  ctx.font = '700 18px Cairo, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('الستايلات المحفوظة: بلا حدود (∞) • Mariok m3ak', W / 2, H - 36);
}

function saveLookItem(look) {
  state.styles.unshift({
    id: look.id,
    name: look.styleName,
    createdAt: new Date().toLocaleDateString(),
    pieces: [look.acc, look.jacket, look.top, look.pants, look.shoes]
      .filter(Boolean)
      .map(p => p.label || p.cat)
  });
  saveStorage();
  showToast(t('savedToast'));
  render();
}

function handlePhotoUpload(category, afterUpload) {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/*';
  input.capture = 'environment';
  input.onchange = () => {
    const file = input.files && input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const item = {
        id: `u-${Date.now()}`,
        cat: category,
        label: file.name.replace(/\.[^.]+$/, '').slice(0, 18) || category,
        color: '#2d6a4f',
        accent: '#1b4332',
        src: reader.result
      };
      state.libs.unshift(item);
      if (!state.selectedIds.includes(item.id)) state.selectedIds.push(item.id);
      saveStorage();
      showToast(t('savedToast'));
      if (afterUpload) afterUpload(item);
      render();
    };
    reader.readAsDataURL(file);
  };
  input.click();
}

function renderFiveSection(styleLabel = '') {
  if (!state.generated5.length) return '';
  return `
    <div class="sheet-wrap">
      <canvas id="fiveSheetCanvas" class="sheet-canvas"></canvas>
      <div class="five-actions">
        ${state.generated5.map(look => `
          <button class="btn sm" data-save-look="${look.id}">${t('saveLook')} #${look.number}</button>
        `).join('')}
      </div>
      <div class="toolbar">
        <button class="btn warm sm" id="regen5Btn">${t('regen5')}</button>
        <button class="btn alt sm" id="switchRoomBtn">${t('switchRoomBg')}</button>
        <button class="btn alt sm" id="downloadSheetBtn">${t('downloadPng')}</button>
      </div>
    </div>
  `;
}

function renderHome() {
  return `
    <section class="page">
      <div class="hero-card">
        <div class="hero-brand">
          <img src="icon.svg" alt="Mariok m3ak" class="hero-logo">
          <h1 class="hero-title">${t('heroTitle')}</h1>
        </div>
        <p class="hero-desc">${t('heroDesc')}</p>
      </div>

      <div class="stats-row">
        <div class="stat-box"><span>${t('savedStyles')}</span><b>${t('unlimited')} (${state.styles.length})</b></div>
        <div class="stat-box"><span>${t('itemsCount')}</span><b>${state.libs.length}</b></div>
      </div>

      <div class="feature-sections">
        <div class="feature-block">
          <p class="feature-desc">${t('homeAddStyleDesc')}</p>
          <button class="feature-action-card" data-nav="add-style">
            <span class="feature-left">
              <span class="feature-badge-ico">✨</span>
              <span>${t('homeAddStyleBtn')}</span>
            </span>
            <span class="feature-arrow">←</span>
          </button>
        </div>

        <div class="feature-block">
          <p class="feature-desc">${t('homeSearchDesc')}</p>
          <button class="feature-action-card" data-nav="search-style">
            <span class="feature-left">
              <span class="feature-badge-ico">🔎</span>
              <span>${t('homeSearchBtn')}</span>
            </span>
            <span class="feature-arrow">←</span>
          </button>
        </div>

        <div class="feature-block">
          <p class="feature-desc">${t('homeSavedDesc')}</p>
          <button class="feature-action-card" data-nav="saved-styles">
            <span class="feature-left">
              <span class="feature-badge-ico">∞</span>
              <span>${t('homeSavedBtn')}</span>
            </span>
            <span class="feature-arrow">←</span>
          </button>
        </div>
      </div>
    </section>
  `;
}

function renderAddStyle() {
  return `
    <section class="page">
      <button class="btn alt sm" data-nav="home">${t('backHome')}</button>
      <div class="panel" style="margin-top:12px">
        <h2 class="section-heading">${t('homeAddStyleBtn')}</h2>
        <p class="sub">${t('chooseBaseType')}</p>

        <div class="choice-row">
          <button class="choice-btn ${state.baseChoice === 'tshirt' ? 'active' : ''}" data-base="tshirt">${t('tshirt')}</button>
          <button class="choice-btn ${state.baseChoice === 'tricot' ? 'active' : ''}" data-base="tricot">${t('tricot')}</button>
        </div>

        <div class="jacket-box">
          <strong>${t('jacketStepTitle')}</strong>
          <p class="sub" style="margin:4px 0 0">${t('jacketStepDesc')}</p>
          <div class="jacket-actions">
            <button class="btn sm ${state.skipJacket ? '' : 'alt'}" id="skipJacketBtn">${t('skipJacket')}</button>
            <button class="btn sm warm" id="addJacketBtn">${t('addJacketPhoto')}</button>
          </div>
        </div>

        <p class="sub">${t('selectPiecesHint')}</p>
        <div class="grid">
          ${state.libs.map(item => {
            const sel = state.selectedIds.includes(item.id);
            return `
              <div class="item-card ${sel ? 'selected' : ''}" data-toggle-id="${item.id}">
                ${item.src
                  ? `<img src="${item.src}" alt="${item.label}">`
                  : `<div style="height:112px;border-radius:10px;background:${item.color};display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700">${item.label}</div>`
                }
                <div class="item-tag">${item.label}</div>
              </div>
            `;
          }).join('')}
          <div class="add-slot" id="addGeneralPieceBtn">${t('addPiece')}</div>
        </div>

        <button class="btn" style="width:100%;margin-top:8px" id="gen5AddBtn">${t('generate5Btn')}</button>
      </div>

      ${renderFiveSection()}
    </section>
  `;
}

function renderSearchStyle() {
  const q = state.activeStyleQuery.trim().toLowerCase();
  const matches = STYLES_CATALOG.filter(s =>
    !q || s.name.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q)
  );

  return `
    <section class="page">
      <button class="btn alt sm" data-nav="home">${t('backHome')}</button>
      <div class="panel" style="margin-top:12px">
        <h2 class="section-heading">${t('homeSearchBtn')}</h2>
        <p class="sub">${t('homeSearchDesc')}</p>
        <input id="styleSearchInput" type="search" value="${state.activeStyleQuery}" placeholder="${t('searchPlaceholder')}">
        <div style="margin-top:12px">
          ${matches.map(st => `
            <div class="style-row">
              <strong>${st.name}</strong>
              <p class="sub" style="margin:4px 0 10px">${st.desc}</p>
              <button class="btn sm" data-apply-style="${st.name}">${t('apply5OnWardrobe')}</button>
            </div>
          `).join('')}
        </div>
      </div>

      ${renderFiveSection(state.activeStyleQuery || 'Style Match')}
    </section>
  `;
}

function renderSavedStyles() {
  return `
    <section class="page">
      <button class="btn alt sm" data-nav="home">${t('backHome')}</button>
      <div class="panel" style="margin-top:12px">
        <h2 class="section-heading">${t('homeSavedBtn')} (${t('unlimited')})</h2>
        ${state.styles.length
          ? state.styles.map(s => `
              <div class="style-row">
                <strong>${s.name}</strong>
                <div class="sub" style="margin:4px 0 0">${s.pieces.join(' • ')} — ${s.createdAt}</div>
              </div>
            `).join('')
          : `<p class="sub">${t('noSavedStyles')}</p>`
        }
      </div>
    </section>
  `;
}

function bindEvents() {
  document.querySelectorAll('[data-nav]').forEach(btn => {
    btn.onclick = () => {
      state.route = btn.getAttribute('data-nav');
      render();
    };
  });

  document.querySelectorAll('[data-base]').forEach(btn => {
    btn.onclick = () => {
      state.baseChoice = btn.getAttribute('data-base');
      render();
    };
  });

  const skipBtn = document.getElementById('skipJacketBtn');
  if (skipBtn) {
    skipBtn.onclick = () => {
      state.skipJacket = !state.skipJacket;
      render();
    };
  }

  const addJacBtn = document.getElementById('addJacketBtn');
  if (addJacBtn) {
    addJacBtn.onclick = () => {
      state.skipJacket = false;
      handlePhotoUpload('jacket');
    };
  }

  const addGenBtn = document.getElementById('addGeneralPieceBtn');
  if (addGenBtn) {
    addGenBtn.onclick = () => handlePhotoUpload(state.baseChoice);
  }

  document.querySelectorAll('[data-toggle-id]').forEach(card => {
    card.onclick = () => {
      const id = card.getAttribute('data-toggle-id');
      if (state.selectedIds.includes(id)) {
        state.selectedIds = state.selectedIds.filter(x => x !== id);
      } else {
        state.selectedIds.push(id);
      }
      render();
    };
  });

  const gen5AddBtn = document.getElementById('gen5AddBtn');
  if (gen5AddBtn) {
    gen5AddBtn.onclick = () => {
      buildFiveOutfits();
      render();
    };
  }

  const searchInput = document.getElementById('styleSearchInput');
  if (searchInput) {
    searchInput.oninput = e => {
      state.activeStyleQuery = e.target.value;
      render();
      const restored = document.getElementById('styleSearchInput');
      if (restored) {
        restored.focus();
        restored.setSelectionRange(restored.value.length, restored.value.length);
      }
    };
  }

  document.querySelectorAll('[data-apply-style]').forEach(btn => {
    btn.onclick = () => {
      const styleName = btn.getAttribute('data-apply-style');
      buildFiveOutfits(styleName);
      render();
    };
  });

  document.querySelectorAll('[data-save-look]').forEach(btn => {
    btn.onclick = () => {
      const id = btn.getAttribute('data-save-look');
      const look = state.generated5.find(x => x.id === id);
      if (look) saveLookItem(look);
    };
  });

  const regen5Btn = document.getElementById('regen5Btn');
  if (regen5Btn) {
    regen5Btn.onclick = () => {
      buildFiveOutfits(state.activeStyleQuery);
      render();
    };
  }

  const switchRoomBtn = document.getElementById('switchRoomBtn');
  if (switchRoomBtn) {
    switchRoomBtn.onclick = () => {
      state.roomIdx = (state.roomIdx + 1) % ROOM_THEMES.length;
      renderFiveSheetCanvas();
      showToast(t(ROOM_THEMES[state.roomIdx].key));
    };
  }

  const downloadSheetBtn = document.getElementById('downloadSheetBtn');
  if (downloadSheetBtn) {
    downloadSheetBtn.onclick = () => {
      const canvas = document.getElementById('fiveSheetCanvas');
      if (!canvas) return;
      const a = document.createElement('a');
      a.download = 'mariok-m3ak-5-outfits.png';
      a.href = canvas.toDataURL('image/png');
      a.click();
    };
  }
}

function render() {
  applyLangAndTheme();
  const view = document.getElementById('view');
  if (state.route === 'add-style') view.innerHTML = renderAddStyle();
  else if (state.route === 'search-style') view.innerHTML = renderSearchStyle();
  else if (state.route === 'saved-styles') view.innerHTML = renderSavedStyles();
  else view.innerHTML = renderHome();

  bindEvents();
  renderFiveSheetCanvas();
}

document.getElementById('langSelect').onchange = e => {
  state.lang = e.target.value;
  saveStorage();
  render();
};

document.getElementById('themeSelect').onchange = e => {
  state.theme = e.target.value;
  saveStorage();
  render();
};

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

render();