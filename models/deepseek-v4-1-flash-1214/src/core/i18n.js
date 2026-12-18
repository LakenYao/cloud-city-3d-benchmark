// AURELIA — bilingual interface (English / 简体中文).
// One-click language switching for every piece of visible content: static markup, live
// readouts, notifications, landmark field notes, cinematic tour captions and the
// lettering that is painted into the world's signs and clock dials.
//
// Usage:
//   initLanguage(urlLang)             resolve ?lang= → localStorage → 'en', apply to DOM
//   t('key', { var: value })          translate a UI string
//   setLang('zh' | 'en')              switch language everywhere and notify listeners
//   toggleLang() / getLang()
//   onLangChange((lang, meta) => {})  subscribe (main.js re-localizes world data & UI)
//   localizeSelectables(list, lang)   swap landmark title/subtitle/description in place
//   localizeShots(shots, lang)        swap cinematic tour captions in place

const STORE_KEY = 'aurelia.lang';
const listeners = new Set();
let currentLang = 'en';

// ---------------------------------------------------------------------------- UI strings
const EN = {
  'meta.title': 'AURELIA — The City Above the Clouds',
  'meta.desc': 'Aurelia: a living miniature civilization suspended above an endless sea of clouds, powered by a great mechanical heart.',
  'canvas.aria': 'Aurelia, the city above the clouds — interactive 3D world',

  'loader.kicker': 'An interactive world',
  'loader.title': 'Aurelia',
  'loader.sub': 'The City Above the Clouds',
  'loader.note': 'Forging brass gears and raising the island…',
  'loader.note1': 'Polishing brass and laying cobblestones…',
  'loader.note2': 'Forging gears and raising the Horologium…',
  'loader.note3': 'Hanging lanterns and waking the town…',
  'loader.ready': 'The city awaits.',
  'loader.failKicker': 'Unable to open Aurelia',
  'loader.failTitle': 'A cloud drifted across the lens',
  'loader.failHint': 'Requires a modern desktop browser with JavaScript and WebGL 2 enabled.',
  'loader.webgl': 'WebGL 2 could not be initialised on this device or browser.',
  'loader.webgl2': 'This experience needs WebGL 2, which this browser or GPU does not provide.',
  'loader.unexpected': 'Something unexpected interrupted the city’s construction. See the browser console for details.',

  'brand.name': 'Aurelia',
  'brand.sub': 'The City Above the Clouds',
  'top.primary': 'Primary',

  'btn.tour': 'Tour',
  'btn.tourStop': 'Stop Tour',
  'btn.tourTitle': 'Cinematic tour (Space)',
  'btn.tourTitleStop': 'Stop cinematic tour (Space)',
  'btn.tourAria': 'Start cinematic tour',
  'btn.discover': 'Discover',
  'btn.discoverTitle': 'Landmarks & field notes (L)',
  'btn.discoverAria': 'Open landmark index',
  'btn.stats': 'Stats',
  'btn.statsTitle': 'Performance statistics (P)',
  'btn.statsAria': 'Toggle performance statistics',
  'btn.audio': 'Sound',
  'btn.audioMuted': 'Muted',
  'btn.audioTitle': 'Sound on / off (M)',
  'btn.audioAria': 'Toggle sound',
  'btn.shot': 'Capture',
  'btn.shotTitle': 'Save a screenshot (C)',
  'btn.shotAria': 'Capture screenshot',
  'btn.hide': 'Hide UI',
  'btn.hideTitle': 'Hide interface (H)',
  'btn.hideAria': 'Hide interface',
  'btn.fullTitle': 'Fullscreen (F)',
  'btn.fullAria': 'Toggle fullscreen',
  'btn.lang': '中文',
  'btn.langTitle': '切换到中文 (G)',
  'btn.langAria': 'Switch language to Chinese',

  'controls.toggle': 'Controls',
  'controls.toggleAria': 'Toggle world controls',
  'panel.atelier': 'Atelier',
  'panel.controls': 'World Controls',
  'panel.seedTitle': 'Deterministic world seed',
  'panel.seed': 'Seed {seed}',

  'group.atmosphere': 'Atmosphere',
  'group.machines': 'Machines',
  'group.rendering': 'Rendering',
  'label.time': 'Time of day',
  'label.timeAria': 'Time of day',
  'label.cycle': 'Day–night cycle',
  'hint.cycle': 'Set to 0 to hold the light. At 0.15 the full day lasts about 2.5 minutes.',
  'label.cycleAria': 'Day night cycle speed',
  'unit.hps': 'h/s',
  'label.weather': 'Weather',
  'label.weatherAria': 'Weather',
  'weather.clear': 'Clear',
  'weather.overcast': 'Overcast',
  'weather.rain': 'Rain',
  'weather.snow': 'Snow',
  'weatherTitle.clear': 'Clear skies',
  'weatherTitle.overcast': 'Overcast skies',
  'weatherTitle.rain': 'Rain and mist',
  'weatherTitle.snow': 'Snowfall',
  'weatherLong.clear': 'Clear Skies',
  'weatherLong.overcast': 'Overcast',
  'weatherLong.rain': 'Rain & Mist',
  'weatherLong.snow': 'Snowfall',
  'label.wind': 'Wind strength',
  'label.windAria': 'Wind strength',
  'label.engine': 'Engine speed',
  'label.engineAria': 'Engine speed',
  'hint.engine': 'Main wheel {rpm} rpm · seven-cylinder radial',
  'label.anim': 'Animation speed',
  'label.animAria': 'Animation speed',
  'explode.title': 'Exploded view',
  'explode.sub': 'Separate gear train, crank bank, turbines & conduits',
  'explode.titleAttr': 'Separate the engine assemblies (E)',
  'label.exposure': 'Exposure',
  'label.exposureAria': 'Environment exposure',
  'label.quality': 'Graphics quality',
  'label.qualityAria': 'Graphics quality',
  'quality.0': 'Performance',
  'quality.1': 'Balanced',
  'quality.2': 'Cinematic',
  'label.volume': 'Sound volume',
  'label.volumeAria': 'Sound volume',
  'reset.text': 'Reset Experience',
  'reset.title': 'Reset the experience (R)',

  'info.selected': 'Selected',
  'info.closeAria': 'Close information panel',
  'info.back': 'Back to previous view',
  'info.focus': 'Refocus',
  'info.focusTitle': 'Refocus camera on this object',
  'info.panelAria': 'Selected object',

  'discover.eyebrow': 'Field Notes',
  'discover.title': 'Wonders of Aurelia',
  'discover.lead': 'Choose a landmark to fly to it, or click anything that catches your eye in the world.',
  'discover.aria': 'Landmark index',
  'discover.closeAria': 'Close landmark index',
  'discover.group.civic': 'Civic & Sky',
  'discover.group.town': 'The Town',
  'discover.group.engine': 'The Great Engine',
  'discover.group.mech': 'Mechanisms',

  'stats.eyebrow': 'Telemetry',
  'stats.title': 'Live Performance',
  'stats.live': 'Measured live from the renderer',
  'stats.fps': 'FPS',
  'stats.ms': 'Frame time',
  'stats.calls': 'Draw calls',
  'stats.tris': 'Triangles',
  'stats.objects': 'Active objects',
  'stats.geoms': 'Geometries',
  'stats.textures': 'Textures',
  'stats.preset': 'Preset',
  'stats.res': 'Resolution',
  'stats.renderer': 'Renderer',
  'stats.note': 'Values are read live from the WebGL renderer and frame timer.',
  'stats.aria': 'Performance statistics',
  'stats.rendererSoftware': 'SwiftShader (software)',

  'tour.eyebrow': 'Cinematic tour',
  'tour.hint1': 'Drag, scroll or press',
  'tour.hint2': 'to take the helm at any time',
  'tour.initTitle': 'Above the Clouds',
  'tour.initSub': 'Dawn breaks over the cloud sea',

  'foot.aria': 'Camera viewpoints',
  'foot.hint1': 'Drag to orbit · Scroll to zoom · Right-drag to pan · Click a landmark to inspect ·',
  'foot.hint2': 'hides the interface',
  'preset.hero': 'Overview',
  'preset.tower': 'Horologium',
  'preset.plaza': 'Plaza',
  'preset.lake': 'Lake & Falls',
  'preset.harbor': 'Sky Harbor',
  'preset.underside': 'Underside',
  'preset.aerial': 'Aerial',
  'preset.hero.title': 'Hero view (1)',
  'preset.tower.title': 'Clock tower (2)',
  'preset.plaza.title': 'Plaza (3)',
  'preset.lake.title': 'Lake and falls (4)',
  'preset.harbor.title': 'Sky harbor (5)',
  'preset.underside.title': 'Engine underside (6)',
  'preset.aerial.title': 'Aerial overview (7)',
  'bar.tour': 'Cinematic Tour',
  'bar.tourTitle': 'Cinematic tour (Space)',
  'reveal.text': 'Show interface',
  'reveal.title': 'Show interface (H)',
  'noscript': 'Aurelia needs JavaScript and WebGL 2 to render. Please enable JavaScript and open this page in a modern desktop browser.',

  'phase.midnight': 'Midnight',
  'phase.deepnight': 'Deep Night',
  'phase.earlydawn': 'Early Dawn',
  'phase.goldensunrise': 'Golden Sunrise',
  'phase.brightmorning': 'Bright Morning',
  'phase.midday': 'Midday',
  'phase.lateafternoon': 'Late Afternoon',
  'phase.goldenhour': 'Golden Hour',
  'phase.sunset': 'Sunset',
  'phase.bluehour': 'Blue Hour',
  'phase.moonlitnight': 'Moonlit Night',

  'toast.weather.clear': 'Weather drifting toward clear skies',
  'toast.weather.overcast': 'Weather drifting toward overcast skies',
  'toast.weather.rain': 'Weather drifting toward rain and mist',
  'toast.weather.snow': 'Weather drifting toward snowfall',
  'toast.quality': 'Graphics quality · {q}{bypass}',
  'toast.qualityBypass': ' (post-processing bypassed)',
  'toast.explode': 'Exploded view engaged — open Underside (6) for the full mechanism',
  'toast.soundOn': 'Sound on',
  'toast.soundMuted': 'Sound muted',
  'toast.tourComplete': 'Tour complete — the city is yours to explore.',
  'toast.tourStopped': 'Manual control restored.',
  'toast.noPrev': 'There is no earlier viewpoint to return to',
  'toast.reset': 'Aurelia returned to first light',
  'toast.fullscreen': 'Fullscreen is not available in this browser',
  'toast.shotOk': 'Screenshot captured — check your downloads',
  'toast.shotFail': 'Could not capture the screenshot',
  'toast.present': 'Presentation mode · press H or click the eye to bring the interface back',
  'toast.lang': 'Language switched to English',
};

const ZH = {
  'meta.title': '奥蕾莉亚 — 云上之城',
  'meta.desc': '奥蕾莉亚：一座悬浮于无垠云海之上的微缩文明，由云底深处的巨型机械心脏驱动。',
  'canvas.aria': '奥蕾莉亚，云上之城——可交互的 3D 世界',

  'loader.kicker': '一座可交互的微缩世界',
  'loader.title': '奥蕾莉亚',
  'loader.sub': '云上之城',
  'loader.note': '正在锻造黄铜齿轮，升起浮空岛……',
  'loader.note1': '正在擦亮黄铜、铺设鹅卵石街道……',
  'loader.note2': '正在锻造齿轮、竖起时辰钟楼……',
  'loader.note3': '正在挂起灯笼，唤醒整座小城……',
  'loader.ready': '云上之城，静候光临。',
  'loader.failKicker': '无法开启奥蕾莉亚',
  'loader.failTitle': '一片云遮住了镜头',
  'loader.failHint': '需要启用 JavaScript 与 WebGL 2 的现代桌面浏览器。',
  'loader.webgl': '此设备或浏览器无法初始化 WebGL 2。',
  'loader.webgl2': '本体验需要 WebGL 2，但当前浏览器或显卡未能提供。',
  'loader.unexpected': '意外打断了小城的建造。详情请查看浏览器控制台。',

  'brand.name': '奥蕾莉亚',
  'brand.sub': '云上之城',
  'top.primary': '主导航',

  'btn.tour': '导览',
  'btn.tourStop': '结束导览',
  'btn.tourTitle': '电影感导览（空格键）',
  'btn.tourTitleStop': '结束电影感导览（空格键）',
  'btn.tourAria': '开始电影感导览',
  'btn.discover': '发现',
  'btn.discoverTitle': '地标与风物志（L）',
  'btn.discoverAria': '打开地标索引',
  'btn.stats': '统计',
  'btn.statsTitle': '性能统计（P）',
  'btn.statsAria': '切换性能统计面板',
  'btn.audio': '声音',
  'btn.audioMuted': '静音',
  'btn.audioTitle': '声音开 / 关（M）',
  'btn.audioAria': '切换声音',
  'btn.shot': '截图',
  'btn.shotTitle': '保存截图（C）',
  'btn.shotAria': '截取当前画面',
  'btn.hide': '隐藏界面',
  'btn.hideTitle': '隐藏界面（H）',
  'btn.hideAria': '隐藏用户界面',
  'btn.fullTitle': '全屏（F）',
  'btn.fullAria': '切换全屏',
  'btn.lang': 'EN',
  'btn.langTitle': 'Switch to English (G)',
  'btn.langAria': '切换界面语言为英文',

  'controls.toggle': '控制台',
  'controls.toggleAria': '展开或收起世界控制台',
  'panel.atelier': '工坊',
  'panel.controls': '世界控制',
  'panel.seedTitle': '确定性世界种子',
  'panel.seed': '种子 {seed}',

  'group.atmosphere': '天象',
  'group.machines': '机械',
  'group.rendering': '渲染',
  'label.time': '时刻',
  'label.timeAria': '一天中的时刻',
  'label.cycle': '昼夜循环',
  'hint.cycle': '设为 0 可定格时光；0.15 时完整一天约 2.5 分钟。',
  'label.cycleAria': '昼夜循环速度',
  'unit.hps': '时/秒',
  'label.weather': '天气',
  'label.weatherAria': '天气',
  'weather.clear': '晴朗',
  'weather.overcast': '阴天',
  'weather.rain': '细雨',
  'weather.snow': '落雪',
  'weatherTitle.clear': '晴空万里',
  'weatherTitle.overcast': '阴云低垂',
  'weatherTitle.rain': '细雨与薄雾',
  'weatherTitle.snow': '飞雪漫天',
  'weatherLong.clear': '晴空万里',
  'weatherLong.overcast': '阴云密布',
  'weatherLong.rain': '烟雨迷蒙',
  'weatherLong.snow': '飞雪漫天',
  'label.wind': '风力',
  'label.windAria': '风力强度',
  'label.engine': '引擎转速',
  'label.engineAria': '引擎转速',
  'hint.engine': '主齿轮 {rpm} 转/分 · 七缸星型引擎',
  'label.anim': '动画速度',
  'label.animAria': '动画速度',
  'explode.title': '爆炸视图',
  'explode.sub': '拆解齿轮组、曲柄组、涡轮与能量导管',
  'explode.titleAttr': '分离引擎各组件（E）',
  'label.exposure': '曝光',
  'label.exposureAria': '环境曝光',
  'label.quality': '画面质量',
  'label.qualityAria': '画面质量',
  'quality.0': '性能',
  'quality.1': '均衡',
  'quality.2': '电影',
  'label.volume': '音量',
  'label.volumeAria': '音量',
  'reset.text': '重置体验',
  'reset.title': '重置整段体验（R）',

  'info.selected': '已选对象',
  'info.closeAria': '关闭信息面板',
  'info.back': '返回上一视角',
  'info.focus': '重新聚焦',
  'info.focusTitle': '将镜头重新对准该对象',
  'info.panelAria': '已选对象',

  'discover.eyebrow': '风物手记',
  'discover.title': '奥蕾莉亚奇观',
  'discover.lead': '选择一处地标，镜头将带你飞临其境；也可以直接点击世界中任何吸引你的景物。',
  'discover.aria': '地标索引',
  'discover.closeAria': '关闭地标索引',
  'discover.group.civic': '市政与天空',
  'discover.group.town': '城镇街巷',
  'discover.group.engine': '以太引擎',
  'discover.group.mech': '精密机构',

  'stats.eyebrow': '实时遥测',
  'stats.title': '实时性能',
  'stats.live': '直接采自渲染器',
  'stats.fps': '帧率',
  'stats.ms': '帧耗时',
  'stats.calls': '绘制调用',
  'stats.tris': '三角面',
  'stats.objects': '活动对象',
  'stats.geoms': '几何体',
  'stats.textures': '纹理',
  'stats.preset': '画质预设',
  'stats.res': '分辨率',
  'stats.renderer': '渲染器',
  'stats.note': '以上数值实时读取自 WebGL 渲染器与帧计时器。',
  'stats.aria': '性能统计',
  'stats.rendererSoftware': 'SwiftShader（软件渲染）',

  'tour.eyebrow': '电影感导览',
  'tour.hint1': '随时拖动、滚动滚轮或按',
  'tour.hint2': '即可亲自掌镜',
  'tour.initTitle': '云海之上',
  'tour.initSub': '晨曦洒落无垠云海',

  'foot.aria': '镜头视角',
  'foot.hint1': '拖动环绕 · 滚轮缩放 · 右键拖动平移 · 点击地标查看详情 ·',
  'foot.hint2': '隐藏界面',
  'preset.hero': '全景',
  'preset.tower': '时辰钟楼',
  'preset.plaza': '中央广场',
  'preset.lake': '镜湖与瀑布',
  'preset.harbor': '天空港',
  'preset.underside': '机械底部',
  'preset.aerial': '鸟瞰',
  'preset.hero.title': '主视角（1）',
  'preset.tower.title': '时辰钟楼（2）',
  'preset.plaza.title': '中央广场（3）',
  'preset.lake.title': '镜湖与瀑布（4）',
  'preset.harbor.title': '天空港（5）',
  'preset.underside.title': '引擎底部（6）',
  'preset.aerial.title': '空中鸟瞰（7）',
  'bar.tour': '开始导览',
  'bar.tourTitle': '电影感导览（空格键）',
  'reveal.text': '显示界面',
  'reveal.title': '显示界面（H）',
  'noscript': '奥蕾莉亚需要 JavaScript 与 WebGL 2 才能渲染。请启用 JavaScript，并使用现代桌面浏览器打开本页面。',

  'phase.midnight': '午夜',
  'phase.deepnight': '夜深',
  'phase.earlydawn': '拂晓',
  'phase.goldensunrise': '金色日出',
  'phase.brightmorning': '明媚清晨',
  'phase.midday': '正午',
  'phase.lateafternoon': '午后',
  'phase.goldenhour': '黄金时刻',
  'phase.sunset': '日落',
  'phase.bluehour': '蓝调时刻',
  'phase.moonlitnight': '月夜',

  'toast.weather.clear': '天气正在转为晴空万里',
  'toast.weather.overcast': '天气正在转为阴云密布',
  'toast.weather.rain': '天气正在转为烟雨迷蒙',
  'toast.weather.snow': '天气正在转为飞雪漫天',
  'toast.quality': '画面质量 · {q}{bypass}',
  'toast.qualityBypass': '（已跳过后期处理）',
  'toast.explode': '爆炸视图已开启 —— 按 6 切换至机械底部查看完整机构',
  'toast.soundOn': '声音已开启',
  'toast.soundMuted': '已静音',
  'toast.tourComplete': '导览结束 —— 这座云上之城任你探索。',
  'toast.tourStopped': '已恢复手动操控。',
  'toast.noPrev': '没有可返回的上一视角',
  'toast.reset': '奥蕾莉亚已回到初始时光',
  'toast.fullscreen': '此浏览器不支持全屏模式',
  'toast.shotOk': '截图已保存 —— 请查看下载文件夹',
  'toast.shotFail': '截取截图失败',
  'toast.present': '沉浸模式 · 按 H 或点击眼睛图标恢复界面',
  'toast.lang': '界面语言已切换为中文',
};

const STRINGS = { en: EN, zh: ZH };

// ---------------------------------------------------------------------------- canonical → key helpers
export const PHASE_KEYS = {
  Midnight: 'phase.midnight', 'Deep Night': 'phase.deepnight', 'Early Dawn': 'phase.earlydawn',
  'Golden Sunrise': 'phase.goldensunrise', 'Bright Morning': 'phase.brightmorning', Midday: 'phase.midday',
  'Late Afternoon': 'phase.lateafternoon', 'Golden Hour': 'phase.goldenhour', Sunset: 'phase.sunset',
  'Blue Hour': 'phase.bluehour', 'Moonlit Night': 'phase.moonlitnight',
};

// ---------------------------------------------------------------------------- language state
function normalizeLang(lang) {
  if (!lang) return null;
  const s = String(lang).toLowerCase();
  if (s === 'zh' || s === 'zh-cn' || s === 'zh_cn' || s === 'cn' || s === 'chinese') return 'zh';
  if (s === 'en' || s === 'en-us' || s === 'en_us' || s === 'english') return 'en';
  return null;
}

export function getLang() { return currentLang; }
export function isZh() { return currentLang === 'zh'; }

/** Subscribe to language changes. The callback receives (lang, meta). */
export function onLangChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** Translate a key. Falls back to English and then to the key itself. */
export function t(key, vars) {
  const table = STRINGS[currentLang] || EN;
  let str = table[key];
  if (str === undefined) str = EN[key];
  if (str === undefined) return key;
  if (vars) {
    str = str.replace(/\{(\w+)\}/g, (m, name) => (vars[name] !== undefined ? String(vars[name]) : m));
  }
  return str;
}

/** Apply all static markup translations (text nodes, attributes, document metadata). */
export function applyI18nDOM(root = document) {
  if (!root || !root.querySelectorAll) return;
  root.querySelectorAll('[data-i18n]').forEach((node) => {
    const val = t(node.getAttribute('data-i18n'));
    if (val !== undefined) node.textContent = val;
  });
  root.querySelectorAll('[data-i18n-attr]').forEach((node) => {
    node.getAttribute('data-i18n-attr').split(';').forEach((pair) => {
      const idx = pair.indexOf(':');
      if (idx < 0) return;
      const attr = pair.slice(0, idx).trim();
      const key = pair.slice(idx + 1).trim();
      if (attr && key) node.setAttribute(attr, t(key));
    });
  });
  if (root === document || root === document.documentElement) {
    document.title = t('meta.title');
    const md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', t('meta.desc'));
    const cv = document.getElementById('scene');
    if (cv) cv.setAttribute('aria-label', t('canvas.aria'));
    const ns = document.querySelector('.noscript');
    if (ns) ns.textContent = t('noscript');
  }
}

function reflectDocumentLang(lang) {
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.documentElement.dataset.lang = lang;
  document.body?.classList.toggle('lang-zh', lang === 'zh');
}

/**
 * Resolve the initial language (?lang= → localStorage → 'en'), reflect it on <html>
 * and apply the static markup translations. Safe to call once at startup.
 */
export function initLanguage(urlLang) {
  let stored = null;
  try { stored = localStorage.getItem(STORE_KEY); } catch { /* storage unavailable */ }
  currentLang = normalizeLang(urlLang) || normalizeLang(stored) || 'en';
  reflectDocumentLang(currentLang);
  applyI18nDOM();
  return currentLang;
}

/**
 * Switch language. Updates <html lang>, the URL (?lang=zh), localStorage, static markup
 * and notifies listeners (meta.announce tells the app to show a confirmation toast).
 */
export function setLang(lang, { announce = true } = {}) {
  const next = normalizeLang(lang) || 'en';
  const changed = next !== currentLang;
  currentLang = next;
  try { localStorage.setItem(STORE_KEY, next); } catch { /* ignore */ }
  try {
    const url = new URL(location.href);
    if (next === 'zh') url.searchParams.set('lang', 'zh'); else url.searchParams.delete('lang');
    history.replaceState(history.state, '', url);
  } catch { /* history may be unavailable in sandboxed frames */ }
  reflectDocumentLang(next);
  applyI18nDOM();
  const meta = { announce: announce && changed, changed };
  listeners.forEach((fn) => { try { fn(next, meta); } catch (err) { console.warn('[i18n] listener failed', err); } });
  return next;
}

export function toggleLang(opts) {
  return setLang(currentLang === 'zh' ? 'en' : 'zh', opts);
}

// ---------------------------------------------------------------------------- landmark field notes (中文)
const WINDMILL_DESC_ZH = '奥蕾莉亚的风车将岛上稳定的西风化为扭矩，用以磨谷、锯木与泵送以太。天气骤变时，磨坊主便会收卷帆布；内部的大制动轮与磨石轴上的灯笼小齿轮相互啮合。';
const WINDMILL_SUB_ZH = '风力磨坊与锯木坊';

export const SELECTABLES_ZH = {
  meridian: {
    title: '子午线旅馆',
    subtitle: '酒馆与驿站 · 始建于 1851 年',
    description: '三层悬挑木构楼阁，灯火温润。自第一艘飞艇发现奥蕾莉亚以来，子午线旅馆便一直款待往来的旅人。转角塔楼饰有鎏金子午线，酒窖则直接凿入浮岛岩层。不妨尝尝云莓利口酒与机械烤肉。',
  },
  wayfarer: {
    title: '旅人装备铺',
    subtitle: '云路行装专家',
    description: '上蜡帆布外套、黄铜望远镜、绳索、罗盘与防云靴——每一支离开奥蕾莉亚的探险队都曾在此整装。店主一边留意着港口天色，一边让水壶在炉上咕嘟作响。',
  },
  factory: {
    title: '以太铜器工坊',
    subtitle: '钟表机械与以太引擎制造厂',
    description: '岛上规模最大的工厂：车床、切齿机与蒸汽锤齐聚于同一片石板屋顶之下。子午线钟楼的驱动齿轮由以太公司铸造，港口起重机是他们的锻件，商运飞艇的耐压艇壳也出自这里。高大的砖砌烟囱为下方机舱排气，铜质主管则将浮岛底部涡轮产生的以太输往全城。',
  },
  workshop: {
    title: '黄铜工匠合作社',
    subtitle: '仪器匠人行会工坊',
    description: '十多位独立匠人共用这间工坊：钟表匠、磨镜师、气压计与自动机械制作师。临街的店面常亮至深夜，那根铜罩高烟囱则昭示着工作台上又有了新的精密零件订单。',
  },
  kettle: {
    title: '整洁茶壶',
    subtitle: '茶室与法式甜点',
    description: '铜壶的鸣唱整日回荡在这座歪斜小茶室的菱格窗后。条纹遮阳篷下供应云莓挞、蜂蜜蛋糕，以及十余种采自植物园温室的香茗。镇上人都说，里间那口钟一秒也不会走慢。',
  },
  books: {
    title: '莫罗书店',
    subtitle: '书商、制图师与文具铺',
    description: '一间狭长高挑的小店，弥漫着纸张、油墨与烟斗的气息。莫罗书店印制岛上的海图与云海潮汐表，装订天文台的年鉴，里间还锁着一柜所谓“从天而降”的奇书。',
  },
  botanica: {
    title: '植物园温室',
    subtitle: '玻璃花房与植物园',
    description: '一座由铸铁、黄铜与玻璃筑成的殿堂，冬日里由浮岛引擎引来的铜管暖气加温。岛上的园丁在此培育云兰、灯笼棕与茶树；每年春天，温室都会为“种子节”敞开大门。',
  },
  windward: {
    title: '风向船具杂货铺',
    subtitle: '船舶物料与飞艇舾装',
    description: '藏身于港口路旁，风向杂货铺售卖飞艇所需的一切：上漆的囊体丝绸、黄铜阀门、压力表、防风提灯与一罐罐以太。店主还乐意替你缝补破损的囊布或调校升降机引擎——报酬只消一个精彩的故事。',
  },
  clocktower: {
    title: '奥蕾莉亚时辰钟楼',
    subtitle: '城市计时器 · 始建于 1887 年',
    description: '矗立于奥蕾莉亚正中心的天空钟楼。四面珐琅表盘由同一套黄铜机芯驱动，每日由城镇的以太引擎上弦。',
  },
  station: {
    title: '云线车站',
    subtitle: '齿轨铁路 · 天空港线',
    description: '每隔一刻钟，小巧的齿轨列车便会从云线车站出发，沿岛缘攀升，在中央广场与外缘街区之间运送邮件、钟表零件与旅客。铸铁与玻璃雨棚由以太公司于 1887 年铸成。',
  },
  observatory: {
    title: '时辰之殿',
    subtitle: '天文学家观测台与太阳系仪',
    description: '坐落在西侧小丘上的天文台掌管着奥蕾莉亚的历法。铜质穹顶追随日月运行，黄铜太阳系仪则描绘着漫游星漫长的轨道。这座精巧的动态模型，与驱动钟楼表盘的是同一套齿轮。',
  },
  dock: {
    title: '天空港',
    subtitle: '高空飞艇停泊坞',
    description: '由铁柱悬挑于西侧草甸之上，天空港是货运飞艇系泊于巨大桁架桅杆的地方。黄铜起重机将补给吊上甲板，再由升降机送往下方城镇。以太补给船则从铜质储罐中加注燃料。',
  },
  beacon: {
    title: '以太灯塔',
    subtitle: '高空航标灯塔',
    description: '奥蕾莉亚最东端的塔楼。灯塔的菲涅耳透镜由来自浮岛引擎的皮带驱动，入夜后向云海扫出两道琥珀色光束，指引飞艇归航。守塔人的小屋与塔基的小型以太机，是旅人们望见的第一缕灯火。',
  },
  windmill0: { title: '以太风车 A', subtitle: WINDMILL_SUB_ZH, description: WINDMILL_DESC_ZH },
  windmill1: { title: '老磨坊', subtitle: WINDMILL_SUB_ZH, description: WINDMILL_DESC_ZH },
  windmill2: { title: '以太风车 C', subtitle: WINDMILL_SUB_ZH, description: WINDMILL_DESC_ZH },
  windmill3: { title: '以太风车 D', subtitle: WINDMILL_SUB_ZH, description: WINDMILL_DESC_ZH },
  train: {
    title: '云线特快',
    subtitle: '齿轨铁路 · 奥蕾莉亚环岛线',
    description: '一列窄轨蒸汽机车沿齿轨环线绕岛而行，在铸铁与玻璃雨棚下的云线车站稍作停靠。煤仓与水箱由以太公司铜器工坊制造；锅炉压力则由以太调节器保持恒定。',
  },
  airship: {
    title: '云端飞艇队',
    subtitle: '天空港 · 客运与货运航线',
    description: '奥蕾莉亚的空中航道上飞翔着三艘以太飞艇：旗舰“奥蕾莉亚天际号”、绯红货艇“旅人号”，以及灵巧的港务小艇“微光号”。囊体以漆布覆于黄铜骨架之上；双螺旋桨由以太引擎驱动，发光环则标示着尾流的痕迹。',
  },
  lift: {
    title: '观光升降机',
    subtitle: '广场玻璃升降机 · 14.6 米',
    description: '一部铸铁与玻璃的观景升降机从广场鹅卵石地面升起，直达屋顶之上的青绿葱头穹顶亭。黄铜卷筒与配重使轿厢保持平衡；它会在两端停靠片刻，再缓缓滑回地面。',
  },
  engine: {
    title: '巨型以太引擎',
    subtitle: '奥蕾莉亚的底部心脏 · 七缸星型',
    description: '悬挂于中空龙骨之中，巨型引擎将岛上的以太化为升力。一只 44 齿黄铜主轮通过七个相互啮合的齿轮传递动力，带动两台皮带驱动的涡轮、一对反转升力旋翼，以及由七个活塞组成的星型缸组——其连杆严格遵循曲柄滑块运动规律。青绿色的以太脉冲沿着攀入岩层的导管奔流。',
  },
  turbines: {
    title: '以太涡轮',
    subtitle: '皮带驱动压缩机 · G1 与 G4',
    description: '两台九叶与八叶的涡轮由主齿轮组上的带轮驱动。G4（18 齿）通过交叉皮带带动左舷涡轮，G1（14 齿）则通过开口皮带带动右舷涡轮。黄铜扣件以真实轮缘线速度沿皮带环运行，每台涡轮的转速严格按其带轮直径之比运转。',
  },
  pistons: {
    title: '星型活塞组',
    subtitle: '七缸 · 曲柄半径 1.5 米',
    description: '七个气缸环绕曲轴依次做功。曲柄销、连杆与活塞腕销均按精确的曲柄滑块运动学计算：ρ(θ) = r·cos θ + √(L² − r²·sin² θ)。连杆在每一转中始终保持 4.2 米长度，飞轮则在做功冲程之间储存能量。',
  },
  clockwork: {
    title: '钟楼机芯',
    subtitle: '黄铜、精钢与紫铜齿轮组',
    description: '钟楼机芯龛的玻璃之后，一只 20 齿黄铜轮驱动 10 齿钢质小齿轮，后者再带动 14 齿紫铜轮。这套轮系展示了奥蕾莉亚一切机械的根本法则：相邻齿轮反向旋转，转速严格遵循齿数比。',
  },
};

// English corrections kept in sync with the translated copy (factual fixes only).
const SELECTABLES_EN_FIX = {
  turbines: {
    title: 'Aether Turbines',
    subtitle: 'Belt-driven compressors · G1 & G4',
    description: 'Two belt-driven turbines (nine and eight blades) draw their motion from pulleys on the main train. G4 (18 teeth) drives the port turbine through a crossed belt, while G1 (14 teeth) drives the starboard one with an open belt. Brass fasteners ride the belt loop at true rim speed, and each turbine spins at the ratio of its pulley diameters.',
  },
  pistons: {
    title: 'Radial Piston Bank',
    subtitle: 'Seven cylinders · 1.5 m crank radius',
    description: 'Seven cylinders fire around the crankshaft. The crank pin, connecting rods and piston wrists are computed with exact crank–slider kinematics: rho(θ) = r·cos θ + √(L² − r²·sin² θ). The con-rods keep constant length 4.2 m through every revolution, and the flywheel stores energy between power strokes.',
  },
};

/** Localize the landmark registry in place, remembering the original English copy. */
export function localizeSelectables(list, lang) {
  if (!Array.isArray(list)) return;
  for (const s of list) {
    if (!s || !s.id) continue;
    if (!s._i18nEn) {
      const fix = SELECTABLES_EN_FIX[s.id];
      s._i18nEn = fix
        ? { title: fix.title, subtitle: fix.subtitle, description: fix.description }
        : { title: s.title, subtitle: s.subtitle, description: s.description };
    }
    const base = s._i18nEn;
    const tr = lang === 'zh' ? SELECTABLES_ZH[s.id] : null;
    s.title = tr ? tr.title : base.title;
    s.subtitle = tr ? tr.subtitle : base.subtitle;
    s.description = tr ? tr.description : base.description;
  }
}

// ---------------------------------------------------------------------------- cinematic tour captions (中文)
export const TOUR_ZH = {
  ascend: { title: '云海之上', subtitle: '晨曦洒落无垠云海' },
  tower: { title: '奥蕾莉亚时辰钟楼', subtitle: '第一缕晨光映上巍峨钟楼' },
  plaza: { title: '广场之晨', subtitle: '小城在钟声下苏醒' },
  airship: { title: '天际号', subtitle: '追随晨间飞艇掠过空中航道' },
  engine: { title: '伟大的引擎', subtitle: '深入奥蕾莉亚的机械心脏' },
  waterfall: { title: '河与天空相接之处', subtitle: '日落时分的飞瀑' },
  bluehour: { title: '蓝调时刻', subtitle: '灯火次第点亮整座浮岛' },
  night: { title: '灯火之城', subtitle: '奥蕾莉亚在无尽云海之上熠熠生辉' },
};

/** Localize the tour captions in place, remembering the original English copy. */
export function localizeShots(shots, lang) {
  if (!Array.isArray(shots)) return;
  for (const s of shots) {
    if (!s || !s.id) continue;
    if (!s._i18nEn) s._i18nEn = { title: s.title, subtitle: s.subtitle };
    const tr = lang === 'zh' ? TOUR_ZH[s.id] : null;
    s.title = tr ? tr.title : s._i18nEn.title;
    s.subtitle = tr ? tr.subtitle : s._i18nEn.subtitle;
  }
}
