import { PROFILE, type ProfileConfig } from './profile';

export type Locale = 'zh' | 'en' | 'ko' | 'ja';

export interface LocaleOption {
  code: Locale;
  label: string;
  shortLabel: string;
  htmlLang: string;
}

export const LOCALES: ReadonlyArray<LocaleOption> = [
  { code: 'zh', label: '中文', shortLabel: '中', htmlLang: 'zh-CN' },
  { code: 'en', label: 'English', shortLabel: 'EN', htmlLang: 'en' },
  { code: 'ko', label: '한국어', shortLabel: '한', htmlLang: 'ko' },
  { code: 'ja', label: '日本語', shortLabel: '日', htmlLang: 'ja' },
];

export interface LocalizedChamberStrings {
  navLabel: string;
  localizedTitle: string;
  allegorySubtitle: string;
  cameoCaption: string;
  sillText: string;
  artAlt: string;
}

export interface LocalizedBundle {
  locale: Locale;
  htmlLang: string;
  meta: { title: string; description: string };
  hud: {
    brand: string;
    layerExplode: string;
    layerFront: string;
    layerTitle: string;
    autoTour: string;
    stopTour: string;
    tourTitle: string;
    pauseMotion: string;
    resumeMotion: string;
    prevChamber: string;
    nextChamber: string;
    controlsAria: string;
    navAria: string;
    langSwitcherAria: string;
    hintDesktop: string;
    hintMobile: string;
  };
  planes: {
    sunburst: string;
    halo: string;
    lithograph: string;
    proscenium: string;
    cartouche: string;
    botanical: string;
  };
  chambers: [
    LocalizedChamberStrings,
    LocalizedChamberStrings,
    LocalizedChamberStrings,
    LocalizedChamberStrings,
    LocalizedChamberStrings,
  ];
  origin: { enterCta: string; exhibitionCta: string };
  skills: { eyebrow: string; heading: string; tablistAria: string; motifs: [string, string, string, string] };
  projects: { eyebrow: string; heading: string; inspectCta: string };
  folio: { platePrefix: string; notesHeading: string; viewSourceCta: string; closeAria: string };
  contact: {
    heading: string;
    subtitle: string;
    copiedLabel: string;
    githubLabel: string;
    sourceLabel: string;
    bellLabel: string;
    ringHint: string;
    resonanceSent: (count: number) => string;
  };
  srOnly: {
    aboutHeading: string;
    experienceHeading: string;
    projectsHeading: string;
    contactHeading: string;
    atLabel: string;
    emailLabel: string;
    githubLabel: string;
  };
  profile: ProfileConfig;
}

const LOCALE_STORAGE_KEY = 'mucha-atelier-locale';

function normalizeLocale(value: string | null | undefined): Locale | null {
  if (!value) return null;
  const lower = value.trim().toLowerCase();
  if (lower === 'zh' || lower.startsWith('zh-')) return 'zh';
  if (lower === 'en' || lower.startsWith('en-')) return 'en';
  if (lower === 'ko' || lower.startsWith('ko-')) return 'ko';
  if (lower === 'ja' || lower.startsWith('ja-')) return 'ja';
  return null;
}

export function detectInitialLocale(): Locale {
  if (typeof window !== 'undefined') {
    try {
      const params = new URLSearchParams(window.location.search);
      const fromQuery = normalizeLocale(params.get('lang'));
      if (fromQuery) return fromQuery;
    } catch {
      // Ignore malformed query strings
    }

    try {
      const fromStorage = normalizeLocale(window.localStorage.getItem(LOCALE_STORAGE_KEY));
      if (fromStorage) return fromStorage;
    } catch {
      // Ignore storage access errors (private browsing / sandboxed iframes)
    }
  }

  if (typeof navigator !== 'undefined') {
    const candidates = Array.isArray(navigator.languages) && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language];
    for (const lang of candidates) {
      const matched = normalizeLocale(lang);
      if (matched) return matched;
    }
  }

  return 'zh';
}

export function getLocaleOption(locale: Locale): LocaleOption {
  return LOCALES.find((item) => item.code === locale) ?? LOCALES[0];
}

const BUNDLE_ZH: LocalizedBundle = {
  locale: 'zh',
  htmlLang: 'zh-CN',
  meta: {
    title: 'Jimmy Lee | 空间工坊 — 阿尔丰斯·穆夏典藏版',
    description:
      'Jimmy Lee（李建明）阿尔丰斯·穆夏新艺术风格三维空间作品集：以五幕石版画剧场呈现自主 AI 智能体系统、WebGL 空间交互与全栈工程架构。',
  },
  hud: {
    brand: "L'ATELIER // 李建明工坊",
    layerExplode: '三维层析',
    layerFront: '剧场正视',
    layerTitle: '切换六层纸艺剧场三维拆解视图 (L)',
    autoTour: '自动巡游',
    stopTour: '停止巡游',
    tourTitle: '沿五幕展厅自动漫游巡礼',
    pauseMotion: '暂停动效',
    resumeMotion: '恢复动效',
    prevChamber: '上一展厅',
    nextChamber: '下一展厅',
    controlsAria: '工坊剧场控制栏',
    navAria: '展厅星盘导航',
    langSwitcherAria: '选择界面语言',
    hintDesktop: '滚轮漫游 · 数字键 1–5 · L：三维层析 · Esc：合上画册',
    hintMobile: '左右滑动切换展厅 · 轻触卡片阅览详情',
  },
  planes: {
    sunburst: 'Z -320mm · 羊皮旭日背景',
    halo: 'Z -180mm · 拜占庭光环',
    lithograph: 'Z -60mm · 穆夏石版画',
    proscenium: 'Z 0mm · 拱门与主内容',
    cartouche: 'Z +90mm · 鎏金铭牌',
    botanical: 'Z +170mm · 花卉前景',
  },
  chambers: [
    {
      navLabel: '序章',
      localizedTitle: '序章 · 晨曦',
      allegorySubtitle: 'Éveil du Matin · 空间智能与启幕',
      cameoCaption: '晨曦缪斯 · 浑天星仪',
      sillText: '版画 I · 序章 · 1898',
      artAlt: '阿尔丰斯·穆夏风格晨曦缪斯石版画：手执鎏金浑天星仪，环绕圣母百合与拜占庭旭日马赛克光环',
    },
    {
      navLabel: '生平',
      localizedTitle: '生平 · 昼光',
      allegorySubtitle: 'Éclat du Jour · 架构师编年史',
      cameoCaption: '昼光缪斯 · 规尺长卷',
      sillText: '编年 II · 生平',
      artAlt: '阿尔丰斯·穆夏风格昼光缪斯石版画：手持黄铜分规与羊皮长卷，缀以橄榄月桂花环与赭金玫瑰窗光环',
    },
    {
      navLabel: '四艺',
      localizedTitle: '四艺 · 造物',
      allegorySubtitle: 'Les Arts · 计算与造形技艺',
      cameoCaption: '四艺缪斯 · 十二面棱镜',
      sillText: '多联画 III · 四艺',
      artAlt: '阿尔丰斯·穆夏风格四艺缪斯石版画：托起鎏金十二面星盘棱镜，映衬紫鸢尾与青金拜占庭马赛克',
    },
    {
      navLabel: '博览',
      localizedTitle: '博览 · 暮梦',
      allegorySubtitle: 'Rêverie du Soir · 精选工程典藏',
      cameoCaption: '暮梦缪斯 · 彩绘提灯',
      sillText: '博览 IV · 作品 · 巴黎 1900',
      artAlt: '阿尔丰斯·穆夏风格暮梦缪斯石版画：高举彩绘玻璃建筑提灯，盛开绯红罂粟与暖琥珀拱形光环',
    },
    {
      navLabel: '通信',
      localizedTitle: '星盘 · 通信',
      allegorySubtitle: 'Repos de la Nuit · 天穹书简',
      cameoCaption: '星夜缪斯 · 黄道月轮',
      sillText: '圣所 V · 通信 · 星盘',
      artAlt: '阿尔丰斯·穆夏风格星夜缪斯石版画：轻触新月与黄道铜环，环绕银叶夜百合与星辉马赛克光环',
    },
  ],
  origin: {
    enterCta: '步入工坊',
    exhibitionCta: '阅览博览',
  },
  skills: {
    eyebrow: '第三展厅 // 计算四艺',
    heading: '四艺造物',
    tablistAria: '选择技术艺术门类',
    motifs: ['智识', '空间', '全栈', '云构'],
  },
  projects: {
    eyebrow: '第四展厅 // 精选工程博览',
    heading: '大博览会',
    inspectCta: '展开图录',
  },
  folio: {
    platePrefix: '图版',
    notesHeading: '架构手记',
    viewSourceCta: '查阅源码',
    closeAria: '合上作品图录',
  },
  contact: {
    heading: '天穹通信',
    subtitle: '以诚相邀，静候回音 · 深圳 / 全球',
    copiedLabel: '已拓印至剪贴板',
    githubLabel: 'GitHub 主页',
    sourceLabel: '工坊源码',
    bellLabel: '叩响星钟',
    ringHint: '轻触叩响星盘，荡开金色共鸣涟漪',
    resonanceSent: (count) => `已传星讯 ${count} 次共鸣`,
  },
  srOnly: {
    aboutHeading: '关于',
    experienceHeading: '履历',
    projectsHeading: '精选项目',
    contactHeading: '联系方式',
    atLabel: '于',
    emailLabel: '电子邮箱',
    githubLabel: 'GitHub',
  },
  profile: {
    ...PROFILE,
    identity: {
      name: 'JIMMY LEE',
      fullName: '李建明',
      role: 'AI · 3D · 全栈系统工程师',
      tagline: '构筑自主 AI 智能体系统、WebGL 空间交互世界与云原生基础设施',
      status: '工坊启幕 · 欢迎交流合作',
      location: '深圳 / 全球',
      hudBrand: "L'ATELIER // 李建明工坊",
    },
    about: {
      heading: '架构师志',
      eyebrow: '第二展厅 // 身份与理念',
      summaryLines: [
        '专注于多智能体 AI 编排、实时 WebGL / Three.js 空间交互界面，',
        '以及高吞吐分布式全栈服务的系统架构师。',
        '以建筑学的秩序与诗意，连接神经推理管线与可触达的三维人机体验。',
      ],
      philosophy: '代码即空间建筑 · 每一帧皆具匠心精度',
      pillars: [
        { value: '5+ 年', label: '工程深耕', accentColor: '#C4745D', heightScale: 0.78 },
        { value: '20+ 系统', label: '生产交付', accentColor: '#768C63', heightScale: 0.94 },
        { value: 'AI × 3D', label: '空间核心', accentColor: '#CC9744', heightScale: 0.86 },
      ],
    },
    experience: [
      {
        id: 'exp-1',
        period: '2024 - 至今',
        role: '高级 AI 与空间系统工程师',
        organization: '自主智能体与 3D 实验室',
        summary: '主导多智能体协同编排引擎与 GPU 加速空间界面的架构设计。',
        highlights: ['LLM 工具调用运行时', 'WebGL / R3F 空间系统', '亚 50ms 流式接口'],
        accentColor: '#C4745D',
      },
      {
        id: 'exp-2',
        period: '2022 - 2024',
        role: '全栈与 3D 图形工程师',
        organization: '互动云视觉工坊',
        summary: '交付实时三维可视化平台与 TypeScript 微服务后端架构。',
        highlights: ['自定义 GLSL 着色器', 'React + Node.js 核心', '分布式边缘遥测'],
        accentColor: '#768C63',
      },
      {
        id: 'exp-3',
        period: '2020 - 2022',
        role: '软件系统工程师',
        organization: '企业级平台工程部',
        summary: '构建高可用 API 服务、自动化 CI/CD 流水线与全链路可观测体系。',
        highlights: ['云原生容器化', 'PostgreSQL & Redis', '零停机发布'],
        accentColor: '#CC9744',
      },
    ],
    skillDomains: [
      {
        ...PROFILE.skillDomains[0],
        title: 'AI 与智能体',
        code: '艺门-01',
        skills: [
          { name: 'LLM 协同编排', level: 0.96 },
          { name: '多智能体系统', level: 0.94 },
          { name: 'RAG 与向量索引', level: 0.91 },
          { name: '推理性能优化', level: 0.88 },
        ],
      },
      {
        ...PROFILE.skillDomains[1],
        title: '3D 与空间 Web',
        code: '艺门-02',
        skills: [
          { name: 'Three.js / WebGL2', level: 0.95 },
          { name: 'React Three Fiber', level: 0.96 },
          { name: 'GLSL 着色器与 PBR', level: 0.89 },
          { name: '空间运镜与交互', level: 0.93 },
        ],
      },
      {
        ...PROFILE.skillDomains[2],
        title: '全栈核心架构',
        code: '艺门-03',
        skills: [
          { name: 'TypeScript / React 19', level: 0.96 },
          { name: 'Node.js / Python', level: 0.93 },
          { name: '实时 WebSocket', level: 0.91 },
          { name: '状态管理与设计系统', level: 0.92 },
        ],
      },
      {
        ...PROFILE.skillDomains[3],
        title: '云端与基础设施',
        code: '艺门-04',
        skills: [
          { name: 'Docker & Kubernetes', level: 0.88 },
          { name: 'GitHub Actions CI/CD', level: 0.94 },
          { name: 'Postgres / Redis', level: 0.90 },
          { name: '边缘遥测与性能调优', level: 0.89 },
        ],
      },
    ],
    projects: [
      {
        ...PROFILE.projects[0],
        category: '空间 AI 引擎',
        summary: '基于 WebGL2 实例化网格的文本生成体素程序化几何合成器。',
        architectureNotes: [
          '将多模态大模型规划器输出的词元化空间潜变量，实时流式写入 60fps 实例化体素缓冲。',
          '采用双通道 PBR 清漆材质与空间八叉树裁剪，保障高密度场景流畅渲染。',
          '零外部运行时几何资源依赖，全链路纯程序化 GPU 合成。',
        ],
        metrics: ['5 万体素 @ 60 FPS', '流式延迟 < 120ms', 'WEBGL2 + GLSL'],
      },
      {
        ...PROFILE.projects[1],
        category: '多智能体运行时',
        summary: '配备实时 3D 执行拓扑视图的分布式自主智能体蜂群协调器。',
        architectureNotes: [
          '通过强类型消息板编排并行工具调用工作节点，支持确定性重试机制。',
          '在实时三维空间中可视化智能体交接、吞吐量与任务依赖有向无环图。',
          '内建沙盒执行守卫与完整轨迹审计日志，确保可控运行。',
        ],
        metrics: ['16× 并行蜂群', '99.4% 任务恢复率', '零轮询唤醒'],
      },
      {
        ...PROFILE.projects[2],
        category: '量化遥测 3D',
        summary: '搭载立体 3D 晶柱矩阵的高频行情与系统遥测可视化平台。',
        architectureNotes: [
          '经由二进制 WebSocket 通道每秒吞吐逾万条事件，并写入环形缓冲存储。',
          '以确定性晶柱数据渲染避免 GC 停顿与主线程阻塞。',
          '支持跨容器化边缘节点与云原生存储的模块化部署。',
        ],
        metrics: ['10K+ 事件 / 秒', '亚 10ms 管线延迟', '零 GC 停顿'],
      },
      {
        ...PROFILE.projects[3],
        category: '图形与 PBR 材质',
        summary: '交互式物理玻璃、虹彩折射与体积辉光着色器实验工坊。',
        architectureNotes: [
          '探索基于物理的清漆透射、菲涅尔边缘谐波与程序化摄影棚光场。',
          '零外部 HDRI 贴图依赖，以纯 Lightformer 环境反射矩阵构建高光。',
          '为整座空间作品集中的雕塑性光感与层次细节提供技术积淀。',
        ],
        metrics: ['100% 程序化 IBL', 'PBR 物理清漆', '零外部 HDRI'],
      },
    ],
    contact: {
      ...PROFILE.contact,
      availability: '开放 AI 与空间系统架构咨询合作',
    },
  },
};

const BUNDLE_EN: LocalizedBundle = {
  locale: 'en',
  htmlLang: 'en',
  meta: {
    title: "Jimmy Lee | L'Atelier Spatial — Alphonse Mucha Edition",
    description:
      "Jimmy Lee (Li Jianming) — L'Atelier Spatial: An 1898 Alphonse Mucha Art Nouveau spatial portfolio presenting autonomous AI systems, WebGL worlds, and full-stack architecture as a five-chamber lithograph theatre.",
  },
  hud: {
    brand: "L'ATELIER DE JIMMY LEE",
    layerExplode: '3D Layers',
    layerFront: 'Stage View',
    layerTitle: 'Toggle 6-plane paper-theatre exploded view (L)',
    autoTour: 'Auto-Tour',
    stopTour: 'Stop Tour',
    tourTitle: 'Automatically glide across all five chambers',
    pauseMotion: 'Pause Motion',
    resumeMotion: 'Resume Motion',
    prevChamber: 'Previous chamber',
    nextChamber: 'Next chamber',
    controlsAria: 'Atelier theatre controls',
    navAria: 'Chamber astrolabe navigation',
    langSwitcherAria: 'Choose interface language',
    hintDesktop: 'Scroll · Keys 1–5 · L: 3D Layers · Esc: Close Folio',
    hintMobile: 'Swipe left or right to travel chambers',
  },
  planes: {
    sunburst: 'Z -320mm · VELLUM SUNBURST',
    halo: 'Z -180mm · BYZANTINE HALO',
    lithograph: 'Z -60mm · LITHOGRAPH PLATE',
    proscenium: 'Z 0mm · PROSCENIUM & CONTENT',
    cartouche: 'Z +90mm · GILDED CARTOUCHE',
    botanical: 'Z +170mm · BOTANICAL FRAME',
  },
  chambers: [
    {
      navLabel: 'ORIGIN',
      localizedTitle: 'ORIGIN',
      allegorySubtitle: 'Éveil du Matin · Spatial Intelligence',
      cameoCaption: 'ÉVEIL · ARMILLARY MUSE',
      sillText: 'PLATE I · ORIGIN · 1898',
      artAlt: 'Alphonse Mucha style Dawn Muse lithograph holding a gilded brass armillary sphere framed by white Madonna lilies and a Byzantine sunburst halo',
    },
    {
      navLabel: 'ABOUT',
      localizedTitle: 'ABOUT',
      allegorySubtitle: 'Éclat du Jour · Architectural Chronicle',
      cameoCaption: 'CHRONICLE · COMPASS MUSE',
      sillText: 'CHRONICLE II · ABOUT',
      artAlt: 'Alphonse Mucha style Day Muse lithograph holding brass compass dividers and a parchment scroll with olive laurel garlands',
    },
    {
      navLabel: 'SKILLS',
      localizedTitle: 'SKILLS',
      allegorySubtitle: 'Les Arts · Craft of Computation',
      cameoCaption: 'LES ARTS · PRISM MUSE',
      sillText: 'POLYPTYCH III · SKILLS',
      artAlt: 'Alphonse Mucha style Muse of the Four Arts holding a gilded dodecahedron prism surrounded by purple irises and teal mosaic tesserae',
    },
    {
      navLabel: 'PROJECTS',
      localizedTitle: 'PROJECTS',
      allegorySubtitle: 'Rêverie du Soir · Selected Works',
      cameoCaption: 'EXPOSITION · LANTERN MUSE',
      sillText: 'EXPOSITION IV · PROJECTS · PARIS 1900',
      artAlt: 'Alphonse Mucha style Evening Exposition Muse lifting a glowing stained-glass cathedral lantern amidst mauve poppies',
    },
    {
      navLabel: 'CONTACT',
      localizedTitle: 'CONTACT',
      allegorySubtitle: 'Repos de la Nuit · Celestial Dispatch',
      cameoCaption: 'ZODIAC · ASTRAL MUSE',
      sillText: 'SANCTUARY V · CONTACT · ZODIAC',
      artAlt: 'Alphonse Mucha style Astral Muse reaching toward a golden crescent moon and brass zodiac rings with night lilies',
    },
  ],
  origin: {
    enterCta: 'ENTER ATELIER',
    exhibitionCta: 'EXHIBITION',
  },
  skills: {
    eyebrow: 'STATION 03 // FOUR SACRED ARTS',
    heading: 'LES QUATRE ARTS',
    tablistAria: 'Select technical craft domain',
    motifs: ['I · MIND', 'II · SPACE', 'III · CORE', 'IV · CLOUD'],
  },
  projects: {
    eyebrow: 'STATION 04 // SELECTED WORKS',
    heading: 'EXPOSITION 1900',
    inspectCta: 'INSPECT FOLIO',
  },
  folio: {
    platePrefix: 'PLATE',
    notesHeading: 'ARCHITECTURAL NOTES',
    viewSourceCta: 'VIEW SOURCE',
    closeAria: 'Close project folio',
  },
  contact: {
    heading: 'CELESTIAL DISPATCH',
    subtitle: 'Correspondence & Commissions · Shenzhen / Global',
    copiedLabel: 'COPIED TO FOLIO',
    githubLabel: 'GITHUB PROFILE',
    sourceLabel: 'ATELIER SOURCE',
    bellLabel: 'ASTRAL BELL',
    ringHint: 'Ring the astrolabe bell to ripple golden resonance',
    resonanceSent: (count) => `Astral pulse transmitted (${count})`,
  },
  srOnly: {
    aboutHeading: 'About',
    experienceHeading: 'Experience',
    projectsHeading: 'Projects',
    contactHeading: 'Contact',
    atLabel: 'at',
    emailLabel: 'Email',
    githubLabel: 'GitHub',
  },
  profile: {
    ...PROFILE,
    identity: {
      ...PROFILE.identity,
      hudBrand: "L'ATELIER DE JIMMY LEE",
    },
  },
};

const BUNDLE_KO: LocalizedBundle = {
  locale: 'ko',
  htmlLang: 'ko',
  meta: {
    title: "Jimmy Lee | 라틀리에 스페이셜 — 알폰스 무하 에디션",
    description:
      'Jimmy Lee (리젠밍) 알폰스 무하 아르누보 3D 공간 포트폴리오: 5막 석판화 극장으로 선보이는 자율 AI 에이전트 시스템, WebGL 공간 인터페이스, 풀스택 아키텍처.',
  },
  hud: {
    brand: "L'ATELIER // 리젠밍 아틀리에",
    layerExplode: '3D 단층 보기',
    layerFront: '정면 무대',
    layerTitle: '6층 페이퍼 시어터 3D 분해 뷰 전환 (L)',
    autoTour: '자동 순회',
    stopTour: '순회 중지',
    tourTitle: '다섯 전시실을 따라 자동으로 감상합니다',
    pauseMotion: '모션 정지',
    resumeMotion: '모션 재개',
    prevChamber: '이전 전시실',
    nextChamber: '다음 전시실',
    controlsAria: '아틀리에 극장 제어',
    navAria: '전시실 아스트롤라베 탐색',
    langSwitcherAria: '인터페이스 언어 선택',
    hintDesktop: '스크롤 · 숫자키 1–5 · L: 3D 단층 보기 · Esc: 도록 닫기',
    hintMobile: '좌우로 스와이프하여 전시실을 이동하세요',
  },
  planes: {
    sunburst: 'Z -320mm · 양피지 햇살 배경',
    halo: 'Z -180mm · 비잔틴 광배',
    lithograph: 'Z -60mm · 무하 석판화',
    proscenium: 'Z 0mm · 아치 및 본문',
    cartouche: 'Z +90mm · 금박 명패',
    botanical: 'Z +170mm · 화훼 전경',
  },
  chambers: [
    {
      navLabel: '서장',
      localizedTitle: '서장 · 새벽빛',
      allegorySubtitle: 'Éveil du Matin · 공간 지능의 여명',
      cameoCaption: '새벽의 뮤즈 · 혼천의',
      sillText: '판화 I · 서장 · 1898',
      artAlt: '금도금 혼천의를 든 알폰스 무하 스타일의 새벽 뮤즈 석판화와 백합·비잔틴 광배',
    },
    {
      navLabel: '연대기',
      localizedTitle: '연대기 · 주광',
      allegorySubtitle: 'Éclat du Jour · 아키텍처 연대기',
      cameoCaption: '주광의 뮤즈 · 콤파스와 두루마리',
      sillText: '연대기 II · 소개',
      artAlt: '황동 콤파스와 양피지 두루마리를 든 알폰스 무하 스타일의 주광 뮤즈와 월계수 화환',
    },
    {
      navLabel: '사예',
      localizedTitle: '사예 · 조형',
      allegorySubtitle: 'Les Arts · 연산과 조형의 기술',
      cameoCaption: '사예의 뮤즈 · 십이면체 프리즘',
      sillText: '다폭화 III · 기술',
      artAlt: '황금 십이면체 프리즘을 든 무하 스타일의 사예 뮤즈와 보라빛 붓꽃·모자이크',
    },
    {
      navLabel: '박람회',
      localizedTitle: '박람회 · 석양',
      allegorySubtitle: 'Rêverie du Soir · 엄선된 작품전',
      cameoCaption: '석양의 뮤즈 · 스테인드글라스 등불',
      sillText: '박람회 IV · 프로젝트 · 파리 1900',
      artAlt: '빛나는 스테인드글라스 랜턴을 높이 든 무하 스타일의 석양 뮤즈와 양귀비 꽃',
    },
    {
      navLabel: '통신',
      localizedTitle: '성반 · 통신',
      allegorySubtitle: 'Repos de la Nuit · 천상의 서신',
      cameoCaption: '밤하늘의 뮤즈 · 황도 월륜',
      sillText: '성소 V · 연락처 · 황도',
      artAlt: '황금 초승달과 황도 고리를 향한 무하 스타일의 천상 뮤즈와 밤의 백합',
    },
  ],
  origin: {
    enterCta: '아틀리에 입장',
    exhibitionCta: '작품 박람회',
  },
  skills: {
    eyebrow: '제3전시실 // 네 가지 기예',
    heading: '네 가지 기예',
    tablistAria: '기술 영역 선택',
    motifs: ['지능', '공간', '코어', '클라우드'],
  },
  projects: {
    eyebrow: '제4전시실 // 대표 작업 엄선',
    heading: '대박람회 1900',
    inspectCta: '도록 펼치기',
  },
  folio: {
    platePrefix: '도판',
    notesHeading: '아키텍처 노트',
    viewSourceCta: '소스 보기',
    closeAria: '작품 도록 닫기',
  },
  contact: {
    heading: '천상의 서신',
    subtitle: '협업 및 자문 문의 · 선전 / 글로벌',
    copiedLabel: '클립보드에 복사됨',
    githubLabel: 'GitHub 프로필',
    sourceLabel: '아틀리에 소스',
    bellLabel: '성종 울리기',
    ringHint: '성반을 울려 황금빛 공명 파동을 전하세요',
    resonanceSent: (count) => `천상의 공명 신호 ${count}회 전송됨`,
  },
  srOnly: {
    aboutHeading: '소개',
    experienceHeading: '경력',
    projectsHeading: '프로젝트',
    contactHeading: '연락처',
    atLabel: '소속',
    emailLabel: '이메일',
    githubLabel: 'GitHub',
  },
  profile: {
    ...PROFILE,
    identity: {
      name: 'JIMMY LEE',
      fullName: '리젠밍 (LI JIANMING)',
      role: 'AI · 3D · 풀스택 시스템 엔지니어',
      tagline: '자율 AI 에이전트 시스템, WebGL 공간 인터페이스 및 클라우드 네이티브 아키텍처 설계',
      status: '아틀리에 오픈 · 협업 및 자문 환영',
      location: '선전 / 글로벌',
      hudBrand: "L'ATELIER // 리젠밍 아틀리에",
    },
    about: {
      heading: '아키텍트 소개',
      eyebrow: '제2전시실 // 정체성과 철학',
      summaryLines: [
        '멀티 에이전트 AI 오케스트레이션, 실시간 WebGL / Three.js 공간 인터페이스,',
        '그리고 고처리량 분산 풀스택 시스템을 설계하는 아키텍트입니다.',
        '신경 추론 파이프라인과 촉각적인 3D 인간-컴퓨터 상호작용을 건축적 미감으로 잇습니다.',
      ],
      philosophy: '코드는 공간 건축이다 · 모든 프레임에 정밀함을 담다',
      pillars: [
        { value: '5+ 년', label: '엔지니어링', accentColor: '#C4745D', heightScale: 0.78 },
        { value: '20+ 시스템', label: '프로덕션 배포', accentColor: '#768C63', heightScale: 0.94 },
        { value: 'AI × 3D', label: '공간 코어', accentColor: '#CC9744', heightScale: 0.86 },
      ],
    },
    experience: [
      {
        id: 'exp-1',
        period: '2024 - 현재',
        role: '시니어 AI 및 공간 시스템 엔지니어',
        organization: '자율 에이전트 & 3D 랩',
        summary: '멀티 에이전트 오케스트레이션 엔진과 GPU 가속 공간 UI를 설계합니다.',
        highlights: ['LLM 툴-유즈 런타임', 'WebGL / R3F 공간 시스템', '50ms 미만 스트리밍 API'],
        accentColor: '#C4745D',
      },
      {
        id: 'exp-2',
        period: '2022 - 2024',
        role: '풀스택 & 3D 그래픽스 엔지니어',
        organization: '인터랙티브 클라우드 스튜디오',
        summary: '실시간 3D 시각화 플랫폼과 TypeScript 마이크로서비스 백엔드를 구축했습니다.',
        highlights: ['커스텀 GLSL 셰이더', 'React + Node.js 코어', '분산 엣지 텔레메트리'],
        accentColor: '#768C63',
      },
      {
        id: 'exp-3',
        period: '2020 - 2022',
        role: '소프트웨어 시스템 엔지니어',
        organization: '엔터프라이즈 플랫폼 엔지니어링',
        summary: '고가용성 API, 자동화 CI/CD 파이프라인, 관측성 도구를 개발했습니다.',
        highlights: ['클라우드 네이티브 컨테이너', 'PostgreSQL & Redis', '무중단 배포'],
        accentColor: '#CC9744',
      },
    ],
    skillDomains: [
      {
        ...PROFILE.skillDomains[0],
        title: 'AI & 에이전트',
        code: '기예-01',
        skills: [
          { name: 'LLM 오케스트레이션', level: 0.96 },
          { name: '멀티 에이전트 시스템', level: 0.94 },
          { name: 'RAG 및 벡터 색인', level: 0.91 },
          { name: '추론 최적화', level: 0.88 },
        ],
      },
      {
        ...PROFILE.skillDomains[1],
        title: '3D & 공간 웹',
        code: '기예-02',
        skills: [
          { name: 'Three.js / WebGL2', level: 0.95 },
          { name: 'React Three Fiber', level: 0.96 },
          { name: 'GLSL 셰이더 & PBR', level: 0.89 },
          { name: '공간 카메라 UX', level: 0.93 },
        ],
      },
      {
        ...PROFILE.skillDomains[2],
        title: '풀스택 코어',
        code: '기예-03',
        skills: [
          { name: 'TypeScript / React 19', level: 0.96 },
          { name: 'Node.js / Python', level: 0.93 },
          { name: '실시간 WebSockets', level: 0.91 },
          { name: '상태 & 디자인 시스템', level: 0.92 },
        ],
      },
      {
        ...PROFILE.skillDomains[3],
        title: '클라우드 & 인프라',
        code: '기예-04',
        skills: [
          { name: 'Docker & Kubernetes', level: 0.88 },
          { name: 'GitHub Actions CI/CD', level: 0.94 },
          { name: 'Postgres / Redis', level: 0.90 },
          { name: '엣지 텔레메트리 & 성능', level: 0.89 },
        ],
      },
    ],
    projects: [
      {
        ...PROFILE.projects[0],
        category: '공간 AI 엔진',
        summary: 'WebGL2 인스턴스드 메시로 구동되는 텍스트-투-복셀 절차적 지오메트리 합성기.',
        architectureNotes: [
          '멀티모달 LLM 플래너의 토큰화된 공간 잠재 벡터를 60fps 인스턴스드 복셀 버퍼로 스트리밍.',
          '듀얼 패스 PBR 클리어코트 재질과 공간 옥트리 컬링으로 고밀도 장면 유지.',
          '외부 런타임 지오메트리 자산 없이 순수 GPU 절차적 합성 구현.',
        ],
        metrics: ['5만 복셀 @ 60 FPS', '스트림 지연 < 120ms', 'WEBGL2 + GLSL'],
      },
      {
        ...PROFILE.projects[1],
        category: '멀티 에이전트 런타임',
        summary: '실시간 3D 실행 토폴로지를 갖춘 분산 자율 에이전트 스웜 코디네이터.',
        architectureNotes: [
          '타입드 메시지 보드 위에서 병렬 툴 호출 워커를 결정론적 재시도로 조율.',
          '실시간 3D로 에이전트 핸드오프, 토큰 처리량, 의존성 DAG 시각화.',
          '샌드박스 실행 가드와 전체 궤적 감사 로그 기본 내장.',
        ],
        metrics: ['16× 병렬 스웜', '99.4% 작업 복구율', '제로 폴링 웨이크업'],
      },
      {
        ...PROFILE.projects[2],
        category: '퀀트 텔레메트리 3D',
        summary: '입체 3D 크리스탈 바 매트릭스를 탑재한 고빈도 시세·시스템 텔레메트리 플랫폼.',
        architectureNotes: [
          '바이너리 WebSocket 채널로 초당 1만+ 이벤트를 링 버퍼 저장소에 수집.',
          'GC 일시 정지나 메인 스레드 지연 없는 결정론적 크리스탈 막대 렌더링.',
          '컨테이너화된 엣지 워커 및 클라우드 네이티브 스토리지 모듈 배포 지원.',
        ],
        metrics: ['10K+ 이벤트 / 초', '10ms 미만 파이프라인', '제로 GC 지연'],
      },
      {
        ...PROFILE.projects[3],
        category: '그래픽스 & PBR',
        summary: '인터랙티브 물리 유리, 무지개빛 반사, 볼류메트릭 블룸 셰이더 워크벤치.',
        architectureNotes: [
          '물리 기반 클리어코트 투과, 프레넬 림 조화, 절차적 스튜디오 조명 탐구.',
          '외부 HDRI 없이 순수 Lightformer 환경 반사 리그로 구성.',
          '본 포트폴리오의 모든 조형적 광택과 재질 감각의 토대.',
        ],
        metrics: ['100% 절차적 IBL', 'PBR 클리어코트', '제로 외부 HDRI'],
      },
    ],
    contact: {
      ...PROFILE.contact,
      availability: 'AI 및 공간 시스템 아키텍처 협업 가능',
    },
  },
};

const BUNDLE_JA: LocalizedBundle = {
  locale: 'ja',
  htmlLang: 'ja',
  meta: {
    title: "Jimmy Lee | ラトリエ・スパシアル — アルフォンス・ミュシャ版",
    description:
      'Jimmy Lee（李建明）アルフォンス・ミュシャ アール・ヌーヴォー 3D 空間ポートフォリオ：五幕のリトグラフ劇場で表現する自律型 AI エージェント、WebGL 空間体験、フルスタック設計。',
  },
  hud: {
    brand: "L'ATELIER // 李建明アトリエ",
    layerExplode: '3D 層構造',
    layerFront: '正面舞台',
    layerTitle: '6層ペーパーシアター 3D 分解表示を切替 (L)',
    autoTour: '自動巡回',
    stopTour: '巡回停止',
    tourTitle: '五つの展示室を自動で巡覧します',
    pauseMotion: '動きを停止',
    resumeMotion: '動きを再開',
    prevChamber: '前の展示室',
    nextChamber: '次の展示室',
    controlsAria: 'アトリエ劇場コントロール',
    navAria: '展示室アストロラーベ案内',
    langSwitcherAria: '表示言語を選択',
    hintDesktop: 'スクロール · 数字キー 1–5 · L：3D 層構造 · Esc：図録を閉じる',
    hintMobile: '左右にスワイプして展示室を移動',
  },
  planes: {
    sunburst: 'Z -320mm · 羊皮紙の旭日背景',
    halo: 'Z -180mm · ビザンチン光背',
    lithograph: 'Z -60mm · ミュシャ石版画',
    proscenium: 'Z 0mm · アーチと本文',
    cartouche: 'Z +90mm · 金箔カルトゥーシュ',
    botanical: 'Z +170mm · 花卉前景',
  },
  chambers: [
    {
      navLabel: '序章',
      localizedTitle: '序章 · 暁',
      allegorySubtitle: 'Éveil du Matin · 空間知能の幕開け',
      cameoCaption: '暁のミューズ · 渾天儀',
      sillText: '版画 I · 序章 · 1898',
      artAlt: '金箔の渾天儀を手にしたアルフォンス・ミュシャ風の暁のミューズ石版画、白百合とビザンチン光背',
    },
    {
      navLabel: '略歴',
      localizedTitle: '略歴 · 昼光',
      allegorySubtitle: 'Éclat du Jour · 建築年代記',
      cameoCaption: '昼光のミューズ · コンパスと巻物',
      sillText: '年代記 II · 略歴',
      artAlt: '真鍮のコンパスと羊皮紙の巻物を持つアルフォンス・ミュシャ風の昼光のミューズと月桂樹の花輪',
    },
    {
      navLabel: '四芸',
      localizedTitle: '四芸 · 造形',
      allegorySubtitle: 'Les Arts · 計算と造形の技',
      cameoCaption: '四芸のミューズ · 十二面プリズム',
      sillText: '多幅画 III · 技術',
      artAlt: '黄金の十二面体プリズムを掲げるミュシャ風の四芸のミューズ、紫のアイリスとモザイク装飾',
    },
    {
      navLabel: '博覧',
      localizedTitle: '博覧 · 夕映え',
      allegorySubtitle: 'Rêverie du Soir · 厳選作品展',
      cameoCaption: '夕暮れのミューズ · 彩光ランタン',
      sillText: '博覧 IV · 作品 · パリ 1900',
      artAlt: '輝くステンドグラスのランタンを掲げるミュシャ風の夕映えのミューズとヒナゲシの花々',
    },
    {
      navLabel: '通信',
      localizedTitle: '星盤 · 通信',
      allegorySubtitle: 'Repos de la Nuit · 天球書簡',
      cameoCaption: '星夜のミューズ · 黄道月輪',
      sillText: '聖所 V · 連絡先 · 星盤',
      artAlt: '黄金の三日月と黄道の環へ手を伸ばすミュシャ風の星夜のミューズと夜の百合',
    },
  ],
  origin: {
    enterCta: 'アトリエへ入る',
    exhibitionCta: '作品博覧会',
  },
  skills: {
    eyebrow: '第三展示室 // 四つの聖芸',
    heading: '四つの技芸',
    tablistAria: '技術領域を選択',
    motifs: ['知性', '空間', '基盤', '雲構'],
  },
  projects: {
    eyebrow: '第四展示室 // 厳選プロジェクト',
    heading: '大博覧会 1900',
    inspectCta: '図録を開く',
  },
  folio: {
    platePrefix: '図版',
    notesHeading: 'アーキテクチャノート',
    viewSourceCta: 'ソースを見る',
    closeAria: '作品図録を閉じる',
  },
  contact: {
    heading: '天球書簡',
    subtitle: '協業・設計相談 · 深セン / グローバル',
    copiedLabel: 'クリップボードに複写',
    githubLabel: 'GitHub プロフィール',
    sourceLabel: 'アトリエのソース',
    bellLabel: '星鐘を鳴らす',
    ringHint: 'アストロラーベを鳴らして金色の共鳴波紋を広げる',
    resonanceSent: (count) => `星盤の共鳴信号を ${count} 回送信`,
  },
  srOnly: {
    aboutHeading: '略歴',
    experienceHeading: '経歴',
    projectsHeading: 'プロジェクト',
    contactHeading: '連絡先',
    atLabel: '所属',
    emailLabel: 'メール',
    githubLabel: 'GitHub',
  },
  profile: {
    ...PROFILE,
    identity: {
      name: 'JIMMY LEE',
      fullName: '李 建明（LI JIANMING）',
      role: 'AI · 3D · フルスタックエンジニア',
      tagline: '自律型 AI エージェント基盤、WebGL 空間世界、クラウドネイティブ設計を構築',
      status: 'アトリエ開館中 · 協業のご相談歓迎',
      location: '深セン / グローバル',
      hudBrand: "L'ATELIER // 李建明アトリエ",
    },
    about: {
      heading: '建築的略歴',
      eyebrow: '第二展示室 // 理念と歩み',
      summaryLines: [
        'マルチエージェント AI オーケストレーション、リアルタイム WebGL / Three.js 空間 UI、',
        '高スループット分散バックエンドを専門とするシステムアーキテクト。',
        '神経推論パイプラインと手触りのある 3D インタラクションを建築の秩序で結びます。',
      ],
      philosophy: 'コードは空間建築である · 一フレームごとに精密さを',
      pillars: [
        { value: '5+ 年', label: '開発経験', accentColor: '#C4745D', heightScale: 0.78 },
        { value: '20+ 基盤', label: '本番稼働', accentColor: '#768C63', heightScale: 0.94 },
        { value: 'AI × 3D', label: '空間中核', accentColor: '#CC9744', heightScale: 0.86 },
      ],
    },
    experience: [
      {
        id: 'exp-1',
        period: '2024 - 現在',
        role: 'シニア AI・空間システムエンジニア',
        organization: '自律エージェント & 3D ラボ',
        summary: 'マルチエージェント協調エンジンと GPU 加速空間 UI の設計を主導。',
        highlights: ['LLM ツール実行基盤', 'WebGL / R3F 空間設計', '50ms 未満ストリーミング API'],
        accentColor: '#C4745D',
      },
      {
        id: 'exp-2',
        period: '2022 - 2024',
        role: 'フルスタック & 3D グラフィックスエンジニア',
        organization: 'インタラクティブクラウドスタジオ',
        summary: 'リアルタイム 3D 可視化基盤と TypeScript マイクロサービスを開発。',
        highlights: ['独自 GLSL シェーダー', 'React + Node.js コア', '分散エッジテレメトリ'],
        accentColor: '#768C63',
      },
      {
        id: 'exp-3',
        period: '2020 - 2022',
        role: 'ソフトウェアシステムエンジニア',
        organization: 'エンタープライズ基盤開発部',
        summary: '高可用性 API、自動 CI/CD パイプライン、可観測性基盤を構築。',
        highlights: ['クラウドネイティブ', 'PostgreSQL & Redis', '無停止デプロイ'],
        accentColor: '#CC9744',
      },
    ],
    skillDomains: [
      {
        ...PROFILE.skillDomains[0],
        title: 'AI・エージェント',
        code: '芸門-01',
        skills: [
          { name: 'LLM オーケストレーション', level: 0.96 },
          { name: 'マルチエージェント基盤', level: 0.94 },
          { name: 'RAG・ベクトル検索', level: 0.91 },
          { name: '推論最適化', level: 0.88 },
        ],
      },
      {
        ...PROFILE.skillDomains[1],
        title: '3D・空間 Web',
        code: '芸門-02',
        skills: [
          { name: 'Three.js / WebGL2', level: 0.95 },
          { name: 'React Three Fiber', level: 0.96 },
          { name: 'GLSL シェーダー・PBR', level: 0.89 },
          { name: '空間カメラ UX', level: 0.93 },
        ],
      },
      {
        ...PROFILE.skillDomains[2],
        title: 'フルスタック中核',
        code: '芸門-03',
        skills: [
          { name: 'TypeScript / React 19', level: 0.96 },
          { name: 'Node.js / Python', level: 0.93 },
          { name: 'リアルタイム WebSocket', level: 0.91 },
          { name: '状態設計・UI 基盤', level: 0.92 },
        ],
      },
      {
        ...PROFILE.skillDomains[3],
        title: 'クラウド・基盤',
        code: '芸門-04',
        skills: [
          { name: 'Docker & Kubernetes', level: 0.88 },
          { name: 'GitHub Actions CI/CD', level: 0.94 },
          { name: 'Postgres / Redis', level: 0.90 },
          { name: 'エッジ計測・性能改善', level: 0.89 },
        ],
      },
    ],
    projects: [
      {
        ...PROFILE.projects[0],
        category: '空間 AI エンジン',
        summary: 'WebGL2 インスタンス描画で動作するテキスト生成ボクセル幾何合成器。',
        architectureNotes: [
          'マルチモーダル LLM プランナーの空間潜在表現を 60fps ボクセルバッファへ逐次配信。',
          '二段階 PBR クリアコートと八分木カリングにより高密度シーンを軽快に描画。',
          '外部ジオメトリ資産に頼らず、純粋な GPU 手続き型合成を実現。',
        ],
        metrics: ['5万ボクセル @ 60 FPS', '遅延 < 120ms', 'WEBGL2 + GLSL'],
      },
      {
        ...PROFILE.projects[1],
        category: 'マルチエージェント基盤',
        summary: 'リアルタイム 3D 実行トポロジーを備えた分散自律エージェント協調基盤。',
        architectureNotes: [
          '型付きメッセージボード上で並列ツール実行ワーカーを確実に再試行制御。',
          'エージェント連携、トークン流量、依存 DAG を 3D 空間へリアルタイム投影。',
          'サンドボックス実行ガードと完全な軌跡監査ログを標準搭載。',
        ],
        metrics: ['16× 並列スウォーム', '復旧率 99.4%', 'ゼロポーリング起床'],
      },
      {
        ...PROFILE.projects[2],
        category: 'クオンツ計測 3D',
        summary: '立体 3D クリスタル柱行列で描画する高頻度市場・システム計測基盤。',
        architectureNotes: [
          'バイナリ WebSocket 経由で毎秒 1 万件超のイベントをリングバッファへ取り込み。',
          'GC 停止やメインスレッド負荷を抑えた決定論的バー描画を実現。',
          'コンテナ化エッジワーカーとクラウドストレージへの柔軟な配備に対応。',
        ],
        metrics: ['10K+ イベント / 秒', '10ms 未満パイプライン', 'ゼロ GC 停止'],
      },
      {
        ...PROFILE.projects[3],
        category: 'グラフィックス・PBR',
        summary: '物理ガラス・玉虫色反射・ブルーム表現の対話型シェーダー研究基盤。',
        architectureNotes: [
          '物理ベース透過、フレネル縁光、手続き型スタジオ環境光を緻密に探求。',
          '外部 HDRI に依存せず、純粋な Lightformer 反射リグのみで構築。',
          '本ポートフォリオにおける質感表現と光の造形設計の礎。',
        ],
        metrics: ['100% 手続き型 IBL', 'PBR クリアコート', '外部 HDRI 不要'],
      },
    ],
    contact: {
      ...PROFILE.contact,
      availability: 'AI・空間システム設計のご相談受付中',
    },
  },
};

const BUNDLES: Record<Locale, LocalizedBundle> = {
  zh: BUNDLE_ZH,
  en: BUNDLE_EN,
  ko: BUNDLE_KO,
  ja: BUNDLE_JA,
};

export function getLocalizedContent(locale: Locale): LocalizedBundle {
  return BUNDLES[locale] ?? BUNDLE_ZH;
}
