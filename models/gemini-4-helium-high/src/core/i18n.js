// Complete English / Simplified Chinese localization dictionary & reactive store

const STORAGE_KEY = 'aurelia-lang';

function detectInitialLang() {
  try {
    const params = new URLSearchParams(window.location.search);
    const qp = params.get('lang');
    if (qp === 'zh' || qp === 'en') return qp;
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'zh' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  return (navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en';
}

let currentLang = detectInitialLang();
const listeners = new Set();

export const I18N = {
  en: {
    pageTitle: 'The City Above the Clouds',
    brandTitle: 'THE CITY ABOVE THE CLOUDS',
    loadingTitle: 'THE CITY ABOVE THE CLOUDS',
    loadingDefault: 'Calibrating chronometer & assembling floating archipelago…',
    loading1: 'Initializing WebGL 2 renderer & metallic IBL environment…',
    loading2: 'Synthesizing procedural PBR textures & materials…',
    loading3: 'Sculpting floating rock strata, river & waterfalls…',
    loading4: 'Raising Grand Chronos Tower & terraced districts…',
    loading5: 'Engineering underside Aetherial Perpetual Engine…',
    loading6: 'Deploying airships, viaduct railway & living world…',
    loading7: 'Calibrating atmospheric scattering, clouds & weather…',
    loadingDone: 'Welcome to Aurelia.',

    langBtn: '中文',
    langTitle: 'Switch Language / 切换语言 (L)',

    tour: 'Tour',
    tourTitle: 'Cinematic Tour (T)',
    stop: 'Stop',
    explode: 'Explode',
    explodeTitle: 'Exploded Engine View (E)',
    audioTitle: 'Toggle Audio (M)',
    screenshotTitle: 'Capture Screenshot (P)',
    statsTitle: 'Developer Stats (S)',
    fullscreenTitle: 'Fullscreen (F)',
    hideUITitle: 'Presentation Mode (H)',
    controls: 'Controls',
    controlsTitle: 'Toggle Controls (C)',
    close: 'Close',
    showUI: 'Show UI (H)',

    panelHeader: 'OBSERVATORY CONTROLS',
    secAtmosphere: 'Atmosphere & Time',
    lblTime: 'Time of Day',
    lblCycle: 'Cycle Speed',
    lblWeather: 'Weather',
    lblWind: 'Wind Strength',
    lblExposure: 'Exposure / Light',

    secMechanics: 'Mechanics & Simulation',
    lblEngine: 'Engine Speed',
    lblAnim: 'World Anim Speed',
    lblExplode: 'Exploded Engine View',

    secGraphics: 'Graphics & Audio',
    lblQuality: 'Quality Preset',
    lblVolume: 'Sound Volume',

    secExperience: 'Experience',
    btnChime: 'Ring Clock Bell',
    btnResetAll: 'Reset All (R)',
    hintText: 'Click landmarks, airships, train, or engine parts to inspect. Drag to orbit · Scroll to zoom · Right-drag to pan.',

    weather: {
      clear: 'Clear',
      overcast: 'Overcast',
      rain: 'Rain',
      snow: 'Snow'
    },
    quality: {
      performance: 'Perf',
      balanced: 'Balanced',
      cinematic: 'Cinematic'
    },
    qualityFull: {
      performance: 'Performance',
      balanced: 'Balanced',
      cinematic: 'Cinematic'
    },
    phases: {
      'Midnight': 'Midnight',
      'Early Dawn': 'Early Dawn',
      'Golden Sunrise': 'Golden Sunrise',
      'Bright Morning': 'Bright Morning',
      'Midday': 'Midday',
      'Late Afternoon': 'Late Afternoon',
      'Golden Hour': 'Golden Hour',
      'Sunset': 'Sunset',
      'Blue Hour': 'Blue Hour',
      'Moonlit Night': 'Moonlit Night'
    },
    cams: {
      hero: 'Hero',
      aerial: 'Aerial',
      clock: 'Clock Tower',
      street: 'Street',
      engine: 'Engine Heart',
      underside: 'Underside',
      observatory: 'Orrery Islet',
      reset: 'Reset'
    },
    camResetTitle: 'Reset Camera (R)',

    statsHeading: 'LIVE TELEMETRY',
    stats: {
      fps: 'FPS',
      ms: 'Frame Time',
      calls: 'Draw Calls',
      tris: 'Triangles',
      objs: 'Active Objects',
      geos: 'Geometries',
      texs: 'Textures',
      preset: 'Preset',
      rpm: 'Engine RPM'
    },

    selBack: '← Return View',
    selExplode: 'Inspect Exploded',
    selCloseTitle: 'Close & Return',

    tourSeq: [
      'Sequence 1 / 6 — Emerging Through the Clouds',
      'Sequence 2 / 6 — Grand Chronos Clock Tower at Sunrise',
      'Sequence 3 / 6 — Gliding Across Plaza & Stone Bridge',
      'Sequence 4 / 6 — Following Royal Mail Brig "Helios"',
      'Sequence 5 / 6 — Revealing the Mechanical Heart',
      'Sequence 6 / 6 — Illuminated Aurelia at Night'
    ],

    selectables: {
      'clock-tower': {
        title: 'Grand Chronos Clock Tower',
        category: 'Central Landmark',
        description:
          'Anchored directly to the primary vertical drive shaft of the underside engine, the Chronos Tower synchronizes every timepiece, turbine valve, and resonance chime across Aurelia.',
        specs: {
          Height: '34.5 m',
          Clockwork: '4-Face Escapement',
          Dome: 'Aged Verdigris Bronze',
          Chimes: '4 Resonance Spires'
        }
      },
      'cliff-workshop': {
        title: "Engineer's Cliff Workshop",
        category: 'Secret Alcove',
        description:
          'Carved into the south-eastern limestone shelf beneath the plaza, this forge maintains spare brass pinions, pressure seals, and wind-vane calibrators for the Aetherial Engine.',
        specs: {
          Elevation: '-2.5 m',
          Access: 'Cliffside Railing',
          Primary: 'Furnace & Lathe Bench'
        }
      },
      'conservatory': {
        title: 'Aetherial Glass Conservatory',
        category: 'Botanical Landmark',
        description:
          'A vaulted brass-and-glass dome nurturing rare cloud-alpine flora and bioluminescent sky-ferns that shimmer brightly after Blue Hour.',
        specs: {
          Diameter: '8.2 m',
          Flora: 'Sky-Ferns & Nectar Pods',
          Frame: 'Riveted Brass Ribbing'
        }
      },
      'orrery-islet': {
        title: 'Celestial Orrery Islet',
        category: 'Satellite Island',
        description:
          'A tethered satellite spire housing Aurelia’s astronomical observatory and a rotating Keplerian armillary instrument. Connected by the brass catenary sky-gondola.',
        specs: {
          Elevation: '+8.5 m above plaza',
          Mechanism: 'Nested Armillary Rings',
          Link: 'Catenary Sky Gondola'
        }
      },
      'airship-helios': {
        title: 'Airship "Helios"',
        category: 'Aerial Transport',
        description:
          'Flagship passenger dirigible navigating the trade ring above Aurelia. Powered by a rear brass ducted rotor and heated buoyancy gas.',
        specs: {
          Length: '10.4 m',
          Hull: 'Reinforced Cream Canvas',
          Propulsion: '4-Blade Brass Pusher'
        }
      },
      'viaduct-train': {
        title: 'Cloud-Line Express',
        category: 'Miniature Railway',
        description:
          'A narrow-gauge clockwork locomotive encircling Aurelia’s terraced rim over 24 masonry viaduct piers.',
        specs: {
          Route: 'Perimeter Elevated Loop',
          Power: 'Pressurized Brass Boiler',
          Piers: '24 Ashlar Columns'
        }
      },
      'engine-core': {
        title: 'Aetherial Pressure Core',
        category: 'Mechanical Heart',
        description:
          'Pressurized turquoise aether circulates through helical brass coils, feeding steam-light pressure up four copper conduits into the city above.',
        specs: {
          Output: 'Continuous Lift Drive',
          Conduits: '4 Radial Copper Mains',
          Frame: 'Octagonal Forged Iron'
        }
      },
      'engine-gears': {
        title: 'Involute Spur Gear Train',
        category: 'Transmission Assembly',
        description:
          'A 6-gear meshing transmission (module 0.42) driving the spoked flywheel and leather belt generator. Neighboring gears counter-rotate at exact tooth-count ratios.',
        specs: {
          'Drive / Ratios': '24T : 16T : 12T : 20T : 14T : 18T',
          Module: '0.42 m',
          Belt: 'Dual Grooved Pulleys'
        }
      },
      'engine-pistons': {
        title: 'Radial Crank-Slider Pistons',
        category: 'Kinematics Assembly',
        description:
          'Four radial reciprocating cylinders driven by exact analytical crank-slider kinematics from the shared central eccentric journal.',
        specs: {
          'Crank Radius r': '1.22 m',
          'Rod Length L': '3.65 m (L/r = 2.99)',
          Cylinders: '4 Copper Finned Banks'
        }
      },
      'engine-turbine': {
        title: 'Venturi Lift Turbine Array',
        category: 'Propulsion Assembly',
        description:
          'Dual counter-rotating 8-blade helical fans nestled in an aged-bronze Venturi shroud, flanked by four coil-spring suspended lift rotors.',
        specs: {
          Turbine: 'Counter-Rotating 8+8',
          Outriggers: '4 Coil-Spring Rotors',
          Shroud: 'Verdigris Bronze'
        }
      }
    }
  },

  zh: {
    pageTitle: '云端之城 · 奥蕾莉亚',
    brandTitle: '云端之城 · 奥蕾莉亚',
    loadingTitle: '云端之城',
    loadingDefault: '正在校准精密时计并构建悬浮群岛…',
    loading1: '正在初始化 WebGL 2 渲染器与金属环境反射…',
    loading2: '正在合成程序化 PBR 材质与表面纹理…',
    loading3: '正在雕刻分层浮岛岩体、河流与双瀑布…',
    loading4: '正在竖立大时光塔与层叠街区建筑…',
    loading5: '正在装配岛底以太永动机械引擎…',
    loading6: '正在部署飞艇、高架环岛铁路与生态模拟…',
    loading7: '正在校准大气散射、云海与天气系统…',
    loadingDone: '欢迎来到奥蕾莉亚。',

    langBtn: 'EN',
    langTitle: '切换语言 / Switch Language (L)',

    tour: '巡游',
    tourTitle: '电影镜头巡游 (T)',
    stop: '停止',
    explode: '爆炸图',
    explodeTitle: '引擎爆炸拆解视图 (E)',
    audioTitle: '开关环境音效 (M)',
    screenshotTitle: '截取画面 (P)',
    statsTitle: '实时性能监测 (S)',
    fullscreenTitle: '全屏模式 (F)',
    hideUITitle: '纯净展示模式 (H)',
    controls: '控制',
    controlsTitle: '展开/收起控制面板 (C)',
    close: '关闭',
    showUI: '显示界面 (H)',

    panelHeader: '观象台控制台',
    secAtmosphere: '大气与时间',
    lblTime: '当前时刻',
    lblCycle: '昼夜流速',
    lblWeather: '天气状态',
    lblWind: '风力强度',
    lblExposure: '曝光 / 光照',

    secMechanics: '机械与物理模拟',
    lblEngine: '引擎转速',
    lblAnim: '世界动画速度',
    lblExplode: '引擎爆炸拆解',

    secGraphics: '画质与音效',
    lblQuality: '画质预设',
    lblVolume: '音效音量',

    secExperience: '互动体验',
    btnChime: '敲响钟塔古钟',
    btnResetAll: '全部重置 (R)',
    hintText: '点击地标、飞艇、火车或引擎部件可聚焦查看详情。左键拖动旋转 · 滚轮缩放 · 右键拖动平移。',

    weather: {
      clear: '晴朗',
      overcast: '阴天',
      rain: '雨雾',
      snow: '降雪'
    },
    quality: {
      performance: '流畅',
      balanced: '均衡',
      cinematic: '电影'
    },
    qualityFull: {
      performance: '流畅',
      balanced: '均衡',
      cinematic: '电影'
    },
    phases: {
      'Midnight': '午夜',
      'Early Dawn': '破晓',
      'Golden Sunrise': '金色日出',
      'Bright Morning': '晴朗清晨',
      'Midday': '正午',
      'Late Afternoon': '午后',
      'Golden Hour': '黄金时刻',
      'Sunset': '日落',
      'Blue Hour': '蓝调时刻',
      'Moonlit Night': '月夜'
    },
    cams: {
      hero: '主视角',
      aerial: '高空俯瞰',
      clock: '时钟塔',
      street: '街景',
      engine: '引擎核心',
      underside: '底部仰视',
      observatory: '天文浮岛',
      reset: '重置'
    },
    camResetTitle: '重置视角 (R)',

    statsHeading: '实时性能监测',
    stats: {
      fps: '帧率 FPS',
      ms: '帧耗时',
      calls: '绘制调用',
      tris: '三角形数',
      objs: '场景对象',
      geos: '几何体数',
      texs: '纹理数',
      preset: '画质预设',
      rpm: '引擎转速'
    },

    selBack: '← 返回视角',
    selExplode: '查看爆炸拆解',
    selCloseTitle: '关闭并返回',

    tourSeq: [
      '镜头 1 / 6 — 穿透云海初见奥蕾莉亚',
      '镜头 2 / 6 — 日出时分的大时光塔',
      '镜头 3 / 6 — 掠过广场与拱形石桥',
      '镜头 4 / 6 — 伴飞皇家邮船“赫利俄斯”号',
      '镜头 5 / 6 — 下潜揭秘岛底机械心脏',
      '镜头 6 / 6 — 回望灯火璀璨的云端之夜'
    ],

    selectables: {
      'clock-tower': {
        title: '大时光塔',
        category: '核心地标',
        description:
          '直连岛底永动引擎主竖轴，同步驱动整座奥蕾莉亚浮城的四面时钟、涡轮气阀与共鸣钟塔。',
        specs: {
          建筑高度: '34.5 米',
          机芯结构: '四面联动擒纵',
          穹顶材质: '铜绿做旧青铜',
          共鸣装置: '4 座音叉尖塔'
        }
      },
      'cliff-workshop': {
        title: '工程师崖壁工坊',
        category: '隐秘角落',
        description:
          '凿嵌在东南侧广场下方的石灰岩架上，负责维护以太引擎的备用黄铜齿轮、密封圈与风向仪校准。',
        specs: {
          海拔高度: '-2.5 米',
          通行方式: '悬崖栈道栏杆',
          核心设施: '熔炉与精密车床'
        }
      },
      'conservatory': {
        title: '以太玻璃温室',
        category: '植物地标',
        description:
          '拱形黄铜玻璃穹顶培育着稀有云山植物与发光天空蕨类，在蓝调时刻过后会绽放柔和荧光。',
        specs: {
          穹顶直径: '8.2 米',
          珍稀植物: '天空蕨与花蜜苞',
          框架结构: '铆接黄铜肋骨'
        }
      },
      'orrery-islet': {
        title: '天体浑仪卫星岛',
        category: '伴生浮岛',
        description:
          '通过钢缆与主岛相连的独立天文台浮岛，顶部运转着遵循开普勒比例的嵌套浑天仪，并有悬索缆车往返通行。',
        specs: {
          相对高度: '高于广场 +8.5 米',
          天文装置: '嵌套开普勒浑仪',
          交通连接: '悬链线空中缆车'
        }
      },
      'airship-helios': {
        title: '飞艇“赫利俄斯”号',
        category: '空中交通',
        description:
          '巡航在奥蕾莉亚外围航线上的旗舰客运飞艇，依靠尾部黄铜推进螺旋桨与加热浮力气囊平稳航行。',
        specs: {
          船体长度: '10.4 米',
          气囊蒙皮: '加固米白帆布',
          推进方式: '4 叶黄铜推进桨'
        }
      },
      'viaduct-train': {
        title: '云线特快列车',
        category: '微型环岛铁路',
        description:
          '沿着浮岛边缘架空的窄轨发条蒸汽列车，横跨 24 座石砌高架桥墩环绕全城运行。',
        specs: {
          运行线路: '边缘高架闭环',
          动力来源: '高压黄铜锅炉',
          支撑结构: '24 座方石桥墩'
        }
      },
      'engine-core': {
        title: '以太高压核心',
        category: '机械心脏',
        description:
          '高压青色以太能量在螺旋黄铜线圈内循环涌动，经由四根粗大铜管向地面城市持续输送升力与动力。',
        specs: {
          输出类型: '持续浮空驱动',
          主输能管: '4 条径向紫铜管',
          承力框架: '八角锻铁底盘'
        }
      },
      'engine-gears': {
        title: '渐开线正齿轮传动组',
        category: '传动总成',
        description:
          '模数 0.42 的 6 齿轮精确啮合传动组，驱动铸铁飞轮与双槽皮带发电机，相邻齿轮严格按齿数比反向旋转。',
        specs: {
          '齿数 / 传动': '24T : 16T : 12T : 20T : 14T : 18T',
          齿轮模数: '0.42 米',
          皮带传动: '双槽黄铜皮带轮'
        }
      },
      'engine-pistons': {
        title: '径向曲柄滑块活塞组',
        category: '运动学总成',
        description:
          '四组沿水平十字排布的散热铜缸活塞，由中央偏心曲柄轴驱动，严格遵循解析曲柄滑块运动学方程。',
        specs: {
          '曲柄半径 r': '1.22 米',
          '连杆长度 L': '3.65 米 (L/r = 2.99)',
          气缸布局: '4 组散热铜缸'
        }
      },
      'engine-turbine': {
        title: '文丘里升力涡轮阵列',
        category: '推进总成',
        description:
          '青铜文丘里导流罩内安装上下两组反向旋转的 8 叶螺旋涡轮，四周配有四组螺旋弹簧减震升力旋翼。',
        specs: {
          主涡轮: '双层 8+8 反转叶片',
          外伸旋翼: '4 组弹簧减震桨',
          导流外壳: '铜绿做旧青铜'
        }
      }
    }
  }
};

export function getLang() {
  return currentLang;
}

export function getDict() {
  return I18N[currentLang];
}

export function setLang(lang) {
  if (lang !== 'en' && lang !== 'zh') return;
  if (lang === currentLang) return;
  currentLang = lang;
  try { localStorage.setItem(STORAGE_KEY, lang); } catch {}
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.title = I18N[lang].pageTitle;
  listeners.forEach((cb) => cb(lang, I18N[lang]));
}

export function toggleLang() {
  setLang(currentLang === 'zh' ? 'en' : 'zh');
  return currentLang;
}

export function onLangChange(cb) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}
