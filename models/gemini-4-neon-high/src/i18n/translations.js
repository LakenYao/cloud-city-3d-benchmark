/**
 * Complete bilingual (English / Simplified Chinese) localization dictionary
 * with one-click live switching across every HUD element, phase, weather state,
 * tour sequence, shortcut, and clickable landmark / mechanical assembly card.
 */

export const TRANSLATIONS = {
  en: {
    pageTitle: 'The City Above the Clouds — Aethelgard 3D Experience',
    brandTitle: 'THE CITY ABOVE THE CLOUDS',
    brandSub: 'Aethelgard Chrono-Aether Citadel',
    loadingDefault: 'Forging procedural world & chronometer engine…',
    showUi: 'Show UI',
    langBtn: '中文',
    langTip: 'Switch to Chinese (L)',

    // Quickbar labels & tooltips
    tour: 'Tour',
    tourTip: 'Toggle Cinematic Tour (T)',
    explode: 'Explode',
    explodeTip: 'Exploded Engine View (E)',
    sound: 'Sound',
    soundTip: 'Toggle Audio (M)',
    screenshotTip: 'Capture Screenshot (P)',
    statsTip: 'Performance Stats (F)',
    fullscreenTip: 'Fullscreen',
    hideUiTip: 'Presentation Mode / Hide UI (H)',
    controls: 'Controls',
    controlsTip: 'Toggle Controls Panel (C)',
    stopTour: 'Stop Tour',

    // Camera modes
    camOrbit: 'Orbit',
    camOrbitTip: 'Free Orbit (1)',
    camOverview: 'Overview',
    camOverviewTip: 'Aerial Overview (2)',
    camStreet: 'Street',
    camStreetTip: 'Street Level (3)',
    camEngine: 'Engine',
    camEngineTip: 'Underside Engine Inspection (4)',
    camAirship: 'Airship',
    camAirshipTip: 'Follow Airship (5)',
    camReset: '↺ Reset',
    camResetTip: 'Reset Camera (R)',

    // Time-of-day phases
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
      'Moonlit Night': 'Moonlit Night',
    },

    // Weather
    weatherLabels: {
      clear: 'Clear Skies',
      overcast: 'Overcast',
      rain: 'Rain & Mist',
      snow: 'Snowfall',
    },
    weatherBtnClear: 'Clear',
    weatherBtnOvercast: 'Overcast',
    weatherBtnRain: 'Rain',
    weatherBtnSnow: 'Snow',

    // Quality presets
    qualityLabels: {
      performance: 'Performance',
      balanced: 'Balanced',
      cinematic: 'Cinematic',
    },
    qualityBtnPerf: 'Perf',
    qualityBtnBalanced: 'Balanced',
    qualityBtnCinematic: 'Cinematic',

    // Control Drawer
    secAtmosphere: 'Atmosphere & Time',
    lblTimeOfDay: 'Time of Day',
    lblDayNightSpeed: 'Day-Night Speed',
    lblWeather: 'Weather',
    lblWind: 'Wind Strength',
    lblExposure: 'Lighting Exposure',
    secEngine: 'Chrono-Aether Engine',
    lblEngineSpeed: 'Engine Speed',
    lblExplode: 'Exploded Assembly',
    lblWorldSpeed: 'World Speed',
    secRenderSound: 'Rendering & Sound',
    lblQuality: 'Graphics Preset',
    lblVolume: 'Sound Volume',
    secShortcuts: 'Shortcuts & Actions',
    scCameras: 'Cameras',
    scTour: 'Tour',
    scExplode: 'Explode',
    scResetCam: 'Reset Cam',
    scMute: 'Mute',
    scStats: 'Stats',
    scHideUi: 'Hide UI',
    scPhoto: 'Photo',
    scLang: '中/EN',
    hintInteract: 'Click any landmark, airship, or underside engine assembly to inspect it up close.',
    btnResetAll: 'Reset Entire Experience',

    // Telemetry Panel
    statsTitle: 'TELEMETRY',
    statFps: 'FPS',
    statMs: 'Frame Time',
    statCalls: 'Draw Calls',
    statTris: 'Triangles',
    statMeshes: 'Active Meshes',
    statGeoms: 'Geometries',
    statTexs: 'Textures',

    // Selection Card
    selReturn: '← Return to Previous View',
    selCloseTip: 'Close (Esc)',

    // Tour sequences (indexed 0..5)
    tourSequences: [
      'Sequence 1/6 — Emerging Through the Clouds',
      'Sequence 2/6 — The Grand Horologium at Sunrise',
      'Sequence 3/6 — Across Terraced Lanes & River Viaduct',
      'Sequence 4/6 — Following an Airship Above the Waterfall',
      'Sequence 5/6 — Descending Into the Mechanical Heart',
      'Sequence 6/6 — Illuminated Sanctuary Beneath the Moon',
    ],

    // Dynamic Landmark & Engine Card Dictionary
    landmarks: {
      'clock-tower': {
        category: 'CENTRAL LANDMARK',
        title: 'The Grand Horologium',
        description:
          'A 34-meter stone, brass, and copper mechanical clock tower directly coupled to the underside Chrono-Aether Engine. Its four Roman-numeral faces track solar time while its bronze bell chimes each passing hour.',
        specs: (state) => {
          const hrs = Math.floor(state.timeOfDay) % 24;
          const mins = Math.floor((state.timeOfDay % 1) * 60);
          return [
            { label: 'Local Time', value: `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}` },
            { label: 'Escapement Ratio', value: '18 : 12 (1.50×)' },
            { label: 'Tower Height', value: '34.2 m' },
            { label: 'Pendulum Freq', value: `${(0.75 * Math.max(0.1, state.engineSpeed)).toFixed(2)} Hz` },
          ];
        },
      },
      'windmill-foundry': {
        category: 'INDUSTRIAL QUARTER',
        title: 'Westbluff Windmill & Foundry',
        description:
          'A stone-and-copper atmospheric turbine mill coupled to the artisans’ brass foundry. Its pitched canvas sails harness upper-altitude trade winds to power bellows and lathes.',
        specs: (state) => [
          { label: 'Sail Rotor RPM', value: `${(state.windStrength * 14.2).toFixed(1)} RPM` },
          { label: 'Wind Load', value: `${Math.round(state.windStrength * 50)}%` },
          { label: 'Blade Pitch', value: '12.6°' },
        ],
      },
      'satellite-observatory': {
        category: 'ORIGINAL LANDMARK',
        title: 'Satellite Observatory & Brass Orrery',
        description:
          'A tethered companion crag housing Aethelgard’s rotating slit-dome brass telescope and open-air heliocentric orrery. Connected to the main city via a swaying catenary suspension bridge.',
        specs: (state) => [
          { label: 'Dome Azimuth', value: `${Math.round((state.timeOfDay * 15) % 360)}°` },
          { label: 'Orrery Bodies', value: '3 Geared Orbits' },
          { label: 'Suspension Span', value: '19.4 m' },
        ],
      },
      'helio-lotus': {
        category: 'WEATHER-RESPONSIVE ARCHITECTURE',
        title: 'Helio-Lotus Weather Pavilion',
        description:
          'An adaptive brass-and-crystal atmospheric collector on the northern cliff. Its eight articulated petals unfurl wide to harvest clear sunlight and automatically fold inward to shield the aether core during rain or snowfall.',
        specs: (state) => {
          const closed = state.weather === 'rain' || state.weather === 'snow';
          return [
            { label: 'Canopy State', value: closed ? 'Sealed Shield' : state.weather === 'overcast' ? 'Half-Open' : 'Full Solar Bloom' },
            { label: 'Articulated Petals', value: '8 Hinged Copper Leaves' },
            { label: 'Core Charge', value: `${closed ? 62 : 96}%` },
          ];
        },
      },
      'hanging-workshop': {
        category: 'HIDDEN DISCOVERY',
        title: 'Clockmaker’s Hanging Workshop',
        description:
          'A secret hexagonal brass-and-glass studio suspended on iron chains beneath the western overhang. Here, Aethelgard’s chief horologist calibrates replacement gears right beside the roaring underside engine.',
        specs: (state) => [
          { label: 'Suspension Depth', value: '-6.8 m below Plaza' },
          { label: 'Test Rig Speed', value: `${(state.engineSpeed * 32).toFixed(0)} RPM` },
          { label: 'Anchor Chains', value: '4 Forged Iron Tensioners' },
        ],
      },
      'airship-dock': {
        category: 'TRANSPORTATION HUB',
        title: 'Eastbound Airship Mooring Dock',
        description:
          'A riveted iron cantilever pier extending beyond the eastern precipice, equipped with an illuminated brass mooring mast where sky-vessels dock to load mail and clockwork supplies.',
        specs: () => [
          { label: 'Cantilever Span', value: '9.6 m' },
          { label: 'Mooring Elevation', value: '+3.8 m Plaza Datum' },
          { label: 'Signal Beacon', value: 'Active Amber' },
        ],
      },
      'waterfall-cascade': {
        category: 'NATURAL WONDER',
        title: 'Cloudveil Waterfall Cascade',
        description:
          'Spring-fed waters flowing from the upper Mirror Reflecting Pond carve across the eastern canal before plunging 28 meters off the basalt cliff rim into billowing cloud mist.',
        specs: () => [
          { label: 'Plunge Drop', value: '28.0 m' },
          { label: 'Source Basin', value: 'Mirror Reflecting Pond' },
          { label: 'Flow Regime', value: 'Continuous Ballistic Veil' },
        ],
      },
      'hero-airship': {
        category: 'AERIAL TRANSPORT',
        title: 'HMS Cloudstrider (Flagship Dirigible)',
        description:
          'Aethelgard’s flagship mahogany-and-canvas dirigible patrolling the outer cloud currents with twin counter-rotating brass propellers and illuminated passenger saloon.',
        specs: (state) => [
          { label: 'Cruising Speed', value: `${(14.5 * state.animSpeed).toFixed(1)} kt` },
          { label: 'Envelope Lift', value: 'Heated Cloud-Aether' },
          { label: 'Propulsion', value: 'Twin 1.2 m Brass Props' },
        ],
      },
      'cliff-lift': {
        category: 'MECHANICAL TRANSPORT',
        title: 'Western Cliff Counterweight Sky-Lift',
        description:
          'A vertical riveted-iron cable lift shuttling engineers between the upper residential terrace and the underside engine maintenance deck, balanced by a strictly inverse cast-iron counterweight.',
        specs: () => [
          { label: 'Vertical Travel', value: '12.6 m' },
          { label: 'Sheave Radius', value: '0.85 m' },
          { label: 'Balance Mode', value: '1:1 Counterweight' },
        ],
      },
      'engine-core': {
        category: 'UNDERSIDE ENGINE — LAYER 1',
        title: 'Aether Pressure Core & Conduits',
        description:
          'A pressurized copper-and-glass containment chamber refining buoyant cloud-aether. Illuminated conduits route energy pulses radially to the four piston banks, downward to the lift turbine, and upward into the Clock Tower.',
        specs: (state) => [
          { label: 'Core Pressure', value: `${(4.2 + state.engineSpeed * 3.8).toFixed(1)} Bar` },
          { label: 'Conduit Velocity', value: `${(state.engineSpeed * 6.4).toFixed(1)} m/s` },
          { label: 'Active Conduits', value: '4 Radial + 1 Central Tower' },
        ],
      },
      'engine-gears': {
        category: 'UNDERSIDE ENGINE — LAYER 2',
        title: 'Primary Involute Spur Gear Train',
        description:
          'Seven precision-meshed brass, copper, and bronze spur gears sharing module 0.28. Every external gear pair counter-rotates with exact inverse tooth-count angular velocity ratios.',
        specs: (state) => {
          const sunRpm = state.engineSpeed * 14.3;
          return [
            { label: 'Sun Gear (24T)', value: `${sunRpm.toFixed(1)} RPM` },
            { label: 'East / N / S (16T)', value: `-${((sunRpm * 24) / 16).toFixed(1)} RPM` },
            { label: 'West Gear (18T)', value: `-${((sunRpm * 24) / 18).toFixed(1)} RPM` },
            { label: 'Outer Pinions (12T)', value: `+${((sunRpm * 24) / 12).toFixed(1)} RPM` },
          ];
        },
      },
      'engine-pistons': {
        category: 'UNDERSIDE ENGINE — LAYER 3',
        title: 'Quad Crank-Slider Piston Banks',
        description:
          'Four radially opposed brass-and-glass reciprocating cylinders driven directly by eccentric crankshafts. Each connecting rod and crosshead follows exact analytical crank-slider kinematics.',
        specs: (state) => [
          { label: 'Crank Throw (r)', value: '0.72 m' },
          { label: 'Con-Rod Length (L)', value: '2.65 m (L/r = 3.68)' },
          { label: 'Cycle Cadence', value: `${(state.engineSpeed * 21.5).toFixed(1)} strokes/min` },
        ],
      },
      'engine-turbine': {
        category: 'UNDERSIDE ENGINE — LAYER 5',
        title: 'Coaxial Lift Turbine & Stabilizers',
        description:
          'A shrouded coaxial pair of counter-rotating 8-blade brass and copper impellers cancelling rotational torque while generating continuous buoyant lift, trimmed by three perimeter gimbal propellers.',
        specs: (state) => [
          { label: 'Upper Impeller', value: `+${(state.engineSpeed * 42).toFixed(0)} RPM` },
          { label: 'Lower Impeller', value: `-${(state.engineSpeed * 49).toFixed(0)} RPM` },
          { label: 'Outrigger Props', value: '3 Gimbal Stabilizers' },
        ],
      },
    },
  },

  zh: {
    pageTitle: '云端之城 — 艾瑟加德实时 3D 奇观',
    brandTitle: '云端之城',
    brandSub: '艾瑟加德 · 时序以太浮空城',
    loadingDefault: '正在程序化铸造浮空世界与时序引擎…',
    showUi: '显示界面',
    langBtn: 'EN',
    langTip: '切换为英文 (L)',

    // Quickbar labels & tooltips
    tour: '巡游',
    tourTip: '开启 / 停止电影级自动巡游 (T)',
    explode: '爆炸图',
    explodeTip: '引擎机械结构爆炸拆解视图 (E)',
    sound: '音效',
    soundTip: '开启 / 静音空间环境音效 (M)',
    screenshotTip: '保存高清截图 PNG (P)',
    statsTip: '显示 / 隐藏实时性能监控 (F)',
    fullscreenTip: '全屏切换',
    hideUiTip: '纯净演示模式 / 隐藏全部界面 (H)',
    controls: '控制面板',
    controlsTip: '展开 / 收起参数控制面板 (C)',
    stopTour: '停止巡游',

    // Camera modes
    camOrbit: '自由环绕',
    camOrbitTip: '自由环绕视角 (1)',
    camOverview: '高空俯瞰',
    camOverviewTip: '全景高空俯瞰 (2)',
    camStreet: '街景漫游',
    camStreetTip: '广场地面街景视角 (3)',
    camEngine: '底部引擎',
    camEngineTip: '岛底机械引擎深度检视 (4)',
    camAirship: '飞艇追随',
    camAirshipTip: '实时追随旗舰飞艇航行 (5)',
    camReset: '↺ 重置',
    camResetTip: '重置默认英雄视角 (R)',

    // Time-of-day phases
    phases: {
      'Midnight': '午夜星穹',
      'Early Dawn': '破晓微明',
      'Golden Sunrise': '金色日出',
      'Bright Morning': '明媚清晨',
      'Midday': '晴朗正午',
      'Late Afternoon': '暖阳午后',
      'Golden Hour': '黄金时刻',
      'Sunset': '绯红日落',
      'Blue Hour': '蓝调暮色',
      'Moonlit Night': '皎洁月夜',
    },

    // Weather
    weatherLabels: {
      clear: '晴朗天空',
      overcast: '阴云密布',
      rain: '细雨迷雾',
      snow: '飞雪飘零',
    },
    weatherBtnClear: '晴朗',
    weatherBtnOvercast: '阴天',
    weatherBtnRain: '降雨',
    weatherBtnSnow: '降雪',

    // Quality presets
    qualityLabels: {
      performance: '性能优先',
      balanced: '均衡画质',
      cinematic: '电影级',
    },
    qualityBtnPerf: '性能',
    qualityBtnBalanced: '均衡',
    qualityBtnCinematic: '电影级',

    // Control Drawer
    secAtmosphere: '天气与昼夜时序',
    lblTimeOfDay: '当前时间',
    lblDayNightSpeed: '昼夜流速',
    lblWeather: '气象系统',
    lblWind: '高空风力',
    lblExposure: '环境光照曝光',
    secEngine: '时序以太机械引擎',
    lblEngineSpeed: '引擎运行转速',
    lblExplode: '爆炸拆解进度',
    lblWorldSpeed: '世界动画倍速',
    secRenderSound: '渲染画质与音频',
    lblQuality: '图形画质预设',
    lblVolume: '空间音效音量',
    secShortcuts: '快捷键与操作',
    scCameras: '视角切换',
    scTour: '自动巡游',
    scExplode: '爆炸拆解',
    scResetCam: '重置视角',
    scMute: '静音开关',
    scStats: '性能面板',
    scHideUi: '隐藏界面',
    scPhoto: '高清截图',
    scLang: '中英切换',
    hintInteract: '点击任意地标建筑、飞艇或岛底机械组件，即可平滑聚焦查看工程参数。',
    btnResetAll: '重置全部体验设置',

    // Telemetry Panel
    statsTitle: '实时性能监控',
    statFps: '当前帧率',
    statMs: '单帧耗时',
    statCalls: '绘制调用',
    statTris: '三角面数',
    statMeshes: '活跃网格',
    statGeoms: '几何体数',
    statTexs: '纹理数量',

    // Selection Card
    selReturn: '← 返回之前视角',
    selCloseTip: '关闭信息卡 (Esc)',

    // Tour sequences (indexed 0..5)
    tourSequences: [
      '序列 1/6 — 穿破云海，初见浮空之城',
      '序列 2/6 — 金色朝霞下的大时计钟楼',
      '序列 3/6 — 掠过阶梯街巷与拱桥高架轨',
      '序列 4/6 — 伴随飞艇飞越云瀑与卫星岛',
      '序列 5/6 — 潜入岛底，探秘机械心脏',
      '序列 6/6 — 月夜华灯，静谧璀璨的云端圣所',
    ],

    // Dynamic Landmark & Engine Card Dictionary
    landmarks: {
      'clock-tower': {
        category: '核心地标建筑',
        title: '大时计钟楼（Horologium）',
        description:
          '高达 34 米的石砌、黄铜与紫铜机械钟楼，其中心传动轴直连岛底时序以太引擎。四面罗马数字表盘精确指示昼夜时序，开放式钟楼内的青铜大钟每逢整点摇摆鸣响。',
        specs: (state) => {
          const hrs = Math.floor(state.timeOfDay) % 24;
          const mins = Math.floor((state.timeOfDay % 1) * 60);
          return [
            { label: '浮空城时序', value: `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}` },
            { label: '擒纵齿轮比', value: '18 : 12 (1.50×)' },
            { label: '钟楼总高', value: '34.2 米' },
            { label: '钟摆频率', value: `${(0.75 * Math.max(0.1, state.engineSpeed)).toFixed(2)} Hz` },
          ];
        },
      },
      'windmill-foundry': {
        category: '工匠工业区',
        title: '西崖风车与黄铜铸造厂',
        description:
          '矗立在西南悬崖风口的石砌紫铜风车磨坊，与工匠黄铜铸造坊相连。四片带气动攻角的帆布格栅翼片随高空信风旋转，为锻炉鼓风与车床提供源源不断的机械动力。',
        specs: (state) => [
          { label: '风轮转速', value: `${(state.windStrength * 14.2).toFixed(1)} RPM` },
          { label: '实时风载', value: `${Math.round(state.windStrength * 50)}%` },
          { label: '叶片桨距角', value: '12.6°' },
        ],
      },
      'satellite-observatory': {
        category: '原创特色地标',
        title: '卫星浮空天文台与黄铜太阳系仪',
        description:
          '通过悬索木桥与发光紫铜输能缆绳与主岛相连的卫星浮岛。岛上建有可旋转穹顶黄铜望远镜以及露天齿轮驱动日心说太阳系仪，昼夜追踪天体运行。',
        specs: (state) => [
          { label: '穹顶方位角', value: `${Math.round((state.timeOfDay * 15) % 360)}°` },
          { label: '星仪天体', value: '3 组齿轮行星轨道' },
          { label: '悬索桥跨度', value: '19.4 米' },
        ],
      },
      'helio-lotus': {
        category: '气象响应建筑',
        title: '逐光莲华气象采集亭',
        description:
          '坐落于北崖观景台的自适应黄铜水晶采集亭。晴空时八片铰接铜质花瓣优雅绽放以汇聚日光与大气以太；一旦降雨或降雪，花瓣便自动收拢为密封玻璃穹顶以保护核心。',
        specs: (state) => {
          const closed = state.weather === 'rain' || state.weather === 'snow';
          return [
            { label: '花瓣开合态', value: closed ? '密闭防护态' : state.weather === 'overcast' ? '半开蓄能态' : '全开盛放态' },
            { label: '铰接叶片', value: '8 片紫铜黄铜花瓣' },
            { label: '核心蓄能', value: `${closed ? 62 : 96}%` },
          ];
        },
      },
      'hanging-workshop': {
        category: '隐藏探索彩蛋',
        title: '钟表师的悬吊密室工坊',
        description:
          '由四条锻铁锚链悬吊在西侧岩壁之下的六边形黄铜玻璃秘室。艾瑟加德首席钟表师在此伴随轰鸣的岛底引擎，在温暖台灯下精密校准替换齿轮。',
        specs: (state) => [
          { label: '悬吊深度', value: '广场下方 6.8 米' },
          { label: '校准台转速', value: `${(state.engineSpeed * 32).toFixed(0)} RPM` },
          { label: '承重锚链', value: '4 根锻铁张力链' },
        ],
      },
      'airship-dock': {
        category: '空中交通枢纽',
        title: '东崖悬臂飞艇停泊港',
        description:
          '探出东侧峭壁的铆接钢铁悬臂栈桥，尽头矗立着带有琥珀信标的黄铜系泊桅杆，定期迎接邮务飞艇靠泊装卸信件与精密发条补给。',
        specs: () => [
          { label: '悬臂跨度', value: '9.6 米' },
          { label: '泊位高程', value: '广场基准 +3.8 米' },
          { label: '导航信标', value: '琥珀常亮信号' },
        ],
      },
      'waterfall-cascade': {
        category: '自然奇观',
        title: '云纱悬崖飞瀑',
        description:
          '源自上层镜湖的清泉沿着石砌运河穿城而过，最终从东南玄武岩崖口飞流直下 28 米，化作漫天水雾消散于下方无垠云海之中。',
        specs: () => [
          { label: '瀑布落差', value: '28.0 米' },
          { label: '水源湖泊', value: '上层镜湖泉眼' },
          { label: '水文形态', value: '抛物线连续水幕' },
        ],
      },
      'hero-airship': {
        category: '空中航运',
        title: '云行者号（旗舰飞艇）',
        description:
          '艾瑟加德的旗舰级红木帆布飞艇，由双侧反转黄铜螺旋桨推进，沿着三维平滑航线巡航于云端群岛之间，夜幕降临时客舱舷窗灯火温暖。',
        specs: (state) => [
          { label: '巡航航速', value: `${(14.5 * state.animSpeed).toFixed(1)} 节` },
          { label: '浮升介质', value: '热化云端以太气囊' },
          { label: '推进配置', value: '双 1.2 米黄铜螺旋桨' },
        ],
      },
      'cliff-lift': {
        category: '垂直机械交通',
        title: '西崖配重机械升降梯',
        description:
          '紧贴西侧崖壁架设的铆接钢铁竖井升降梯，往返于上层居民区与岛底引擎检修甲板，由顶部转轮钢缆与严格反向运动的铸铁配重块实现机械平衡。',
        specs: () => [
          { label: '垂直行程', value: '12.6 米' },
          { label: '天轮半径', value: '0.85 米' },
          { label: '平衡机构', value: '1:1 反向铸铁配重' },
        ],
      },
      'engine-core': {
        category: '岛底引擎 — 第 1 层',
        title: '以太压力核心与能量导管',
        description:
          '采用紫铜与透明玻璃构筑的高压约束舱，持续提炼浮力以太。四条弧形能量导管将脉冲光流精准输送至四组活塞缸、底部升力涡轮以及上方大钟楼中轴。',
        specs: (state) => [
          { label: '核心舱压', value: `${(4.2 + state.engineSpeed * 3.8).toFixed(1)} Bar` },
          { label: '脉冲流速', value: `${(state.engineSpeed * 6.4).toFixed(1)} 米/秒` },
          { label: '能量回路', value: '4 路径向 + 1 路通天主轴' },
        ],
      },
      'engine-gears': {
        category: '岛底引擎 — 第 2 层',
        title: '主渐开线直齿轮传动系',
        description:
          '由七枚模数严格统一为 0.28 的黄铜、紫铜与青铜齿轮精密啮合而成。每对外啮合齿轮严格反向旋转，角速度与齿数成精确反比，零穿模错齿。',
        specs: (state) => {
          const sunRpm = state.engineSpeed * 14.3;
          return [
            { label: '太阳轮 (24 齿)', value: `${sunRpm.toFixed(1)} RPM` },
            { label: '东/南/北轮 (16 齿)', value: `-${((sunRpm * 24) / 16).toFixed(1)} RPM` },
            { label: '西传动轮 (18 齿)', value: `-${((sunRpm * 24) / 18).toFixed(1)} RPM` },
            { label: '外侧小齿轮 (12 齿)', value: `+${((sunRpm * 24) / 12).toFixed(1)} RPM` },
          ];
        },
      },
      'engine-pistons': {
        category: '岛底引擎 — 第 3 层',
        title: '四缸曲柄滑块往复活塞组',
        description:
          '四组径向对置的剖视玻璃紫铜气缸，由偏心曲轴直接驱动。每一根连杆与十字头活塞严格遵循解析曲柄滑块运动学方程，行程平顺无干涉。',
        specs: (state) => [
          { label: '曲柄半径 (r)', value: '0.72 米' },
          { label: '连杆长度 (L)', value: '2.65 米 (L/r = 3.68)' },
          { label: '往复频率', value: `${(state.engineSpeed * 21.5).toFixed(1)} 冲程/分` },
        ],
      },
      'engine-turbine': {
        category: '岛底引擎 — 第 5 层',
        title: '共轴反转浮空涡轮与稳定器',
        description:
          '隐藏在铆接导流罩内的上下双层八叶反转涡轮，在抵消反作用扭矩的同时产生持续浮力，配合外围三组万向黄铜稳定螺旋桨保持浮空城平稳悬停。',
        specs: (state) => [
          { label: '上层叶轮', value: `+${(state.engineSpeed * 42).toFixed(0)} RPM` },
          { label: '下层叶轮', value: `-${(state.engineSpeed * 49).toFixed(0)} RPM` },
          { label: '姿态稳定器', value: '3 组外伸万向桨' },
        ],
      },
    },
  },
};

const STORAGE_KEY = 'aethelgard_lang';

let currentLang = 'en';
try {
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === 'zh' || saved === 'en') {
    currentLang = saved;
  } else if (navigator.language && navigator.language.toLowerCase().startsWith('zh')) {
    currentLang = 'zh';
  }
} catch {
  // Ignore storage access restrictions
}

const listeners = new Set();

export function getLang() {
  return currentLang;
}

export function getDict(lang = currentLang) {
  return TRANSLATIONS[lang] || TRANSLATIONS.en;
}

export function setLang(lang) {
  if (lang !== 'en' && lang !== 'zh') return;
  currentLang = lang;
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Ignore storage error
  }
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.title = getDict().pageTitle;
  for (const fn of listeners) fn(currentLang);
}

export function toggleLang() {
  setLang(currentLang === 'en' ? 'zh' : 'en');
  return currentLang;
}

export function onLangChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/**
 * Applies translations to all DOM elements annotated with data-i18n / data-i18n-title.
 */
export function applyDomTranslations() {
  const dict = getDict();
  document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
  document.title = dict.pageTitle;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key && typeof dict[key] === 'string') {
      el.textContent = dict[key];
    }
  });
  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    const key = el.getAttribute('data-i18n-title');
    if (key && typeof dict[key] === 'string') {
      el.setAttribute('title', dict[key]);
    }
  });
}
