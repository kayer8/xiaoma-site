export type IndustryKey = 'architecture' | 'energy' | 'manufacturing' | 'biopharma' | 'global';

export interface IndustryModuleItem {
  id: string;
  label: string;
  summary: string;
  detail: string;
  meta: string;
}

export interface IndustryProfile {
  key: IndustryKey;
  name: string;
  shortDesc: string;
  accentHex: string;
  accentSoftBg: string;
  accentBorder: string;
  headerBg: string;
  coverImage: string;
  person: {
    name: string;
    initials: string;
    role: string;
    company: string;
    phone: string;
    wechat: string;
    email: string;
    city: string;
    motto: string;
  };
  modules: IndustryModuleItem[];
}

export const INDUSTRIES: IndustryProfile[] = [
  {
    key: 'architecture',
    name: '建筑行业',
    shortDesc: '突出工程资质、代表项目与方案手册',
    accentHex: '#1447E6',
    accentSoftBg: '#EFF4FF',
    accentBorder: '#BFDBFE',
    headerBg: '#0F2B6B',
    coverImage: '/images/industry-architecture-cover.webp',
    person: {
      name: '林致远',
      initials: '林',
      role: '工程项目总监',
      company: '中建华筑幕墙工程有限公司',
      phone: '138-0013-8420',
      wechat: 'linzy_arch',
      email: 'lin.zy@huazhu-eng.cn',
      city: '上海 · 徐汇区',
      motto: '专注大型商业综合体幕墙深化设计与全周期施工交付。',
    },
    modules: [
      {
        id: 'company',
        label: '公司介绍',
        summary: '建筑幕墙工程专业承包壹级资质',
        detail: '涵盖方案深化、结构计算、工厂预制与现场安装一体化交付流程。',
        meta: '图文资质展示',
      },
      {
        id: 'products',
        label: '产品与服务',
        summary: '单元式玻璃幕墙 / 金属铝板系统',
        detail: '展示常用型材节点图、隔热节能参数与标准化维护手册。',
        meta: '3 项核心服务',
      },
      {
        id: 'cases',
        label: '项目案例',
        summary: '陆家嘴中心办公楼幕墙工程（示例）',
        detail: '按竣工年份与建筑类型分组展示实景图及工程概况。',
        meta: '实景图集',
      },
      {
        id: 'video',
        label: '视频介绍',
        summary: '装配式幕墙吊装工艺实拍短片',
        detail: '支持在小程序内直接播放企业宣传片或施工现场演示视频。',
        meta: '时长 01:45',
      },
    ],
  },
  {
    key: 'energy',
    name: '能源行业',
    shortDesc: '清晰呈现装机方案、设备参数与电站实景',
    accentHex: '#0F766E',
    accentSoftBg: '#F0FDFA',
    accentBorder: '#99F6E4',
    headerBg: '#0B3B38',
    coverImage: '/images/industry-energy-cover.webp',
    person: {
      name: '周明轩',
      initials: '周',
      role: '工商业储能解决方案经理',
      company: '启源清洁能源科技有限公司',
      phone: '139-1820-6511',
      wechat: 'zhou_energy',
      email: 'zhou.mx@qiyuan-energy.cn',
      city: '苏州 · 工业园区',
      motto: '为园区及高耗能企业提供光储充一体化勘测与并网方案。',
    },
    modules: [
      {
        id: 'company',
        label: '公司介绍',
        summary: '光储系统集成与运维服务商',
        detail: '介绍企业研发基地、并网验收规范与本地化运维响应体系。',
        meta: '企业概况',
      },
      {
        id: 'products',
        label: '产品与服务',
        summary: '215kWh 液冷储能一体柜方案',
        detail: '支持展示电池选型说明、安全防护等级及适配场景对比。',
        meta: '技术参数表',
      },
      {
        id: 'cases',
        label: '项目案例',
        summary: '工业园区屋顶分布式光伏项目（示例）',
        detail: '呈现电站装机容量、并网方式及现场航拍建设成果。',
        meta: '园区实景',
      },
      {
        id: 'video',
        label: '视频介绍',
        summary: '智慧储能站热管理测试演示',
        detail: '直观展示设备出厂检测流程与电站日常巡检工作流。',
        meta: '时长 02:10',
      },
    ],
  },
  {
    key: 'manufacturing',
    name: '制造业',
    shortDesc: '集中展示产线实力、品控标准与产品目录',
    accentHex: '#1D4ED8',
    accentSoftBg: '#EFF6FF',
    accentBorder: '#BFDBFE',
    headerBg: '#162957',
    coverImage: '/images/industry-manufacturing-cover.webp',
    person: {
      name: '陈志刚',
      initials: '陈',
      role: '大客户技术销售总监',
      company: '精工智造精密部件股份有限公司',
      phone: '136-7512-9034',
      wechat: 'chen_cnc_mfg',
      email: 'chen.zg@jg-precision.cn',
      city: '宁波 · 北仑区',
      motto: '专注于高精度五轴加工件与自动化产线核心结构件定制。',
    },
    modules: [
      {
        id: 'company',
        label: '公司介绍',
        summary: '现代化精密数控加工生产基地',
        detail: '展示厂区规模、三坐标检测实验室与质量管理体系文件。',
        meta: '工厂实力',
      },
      {
        id: 'products',
        label: '产品与服务',
        summary: '五轴联动结构件 / 自动化治具定制',
        detail: '按材质与工艺分类陈列常用部件，方便采购方快速核对选型。',
        meta: '产品目录',
      },
      {
        id: 'cases',
        label: '项目案例',
        summary: '新能源汽车电驱壳体批量交付（示例）',
        detail: '介绍加工公差控制要点、表面处理工艺与交付配合经验。',
        meta: '交付记录',
      },
      {
        id: 'video',
        label: '视频介绍',
        summary: '无人化柔性加工单元运行实录',
        detail: '通过短视频让客户远程查看车间真实加工节拍与整洁环境。',
        meta: '时长 01:30',
      },
    ],
  },
  {
    key: 'biopharma',
    name: '生物医药',
    shortDesc: '突出研发管线、GMP 产能与合规资质',
    accentHex: '#6D28D9',
    accentSoftBg: '#F5F3FF',
    accentBorder: '#DDD6FE',
    headerBg: '#2E1065',
    coverImage: '/images/enterprise-office-hq.webp',
    person: {
      name: '沈嘉禾',
      initials: '沈',
      role: '商务拓展总监',
      company: '康源生物医药科技（苏州）有限公司',
      phone: '137-6208-4155',
      wechat: 'shen_bio',
      email: 'shen.jh@kangyuan-bio.cn',
      city: '苏州 · 工业园区',
      motto: '专注创新药研发与 CDMO 一体化服务，覆盖工艺开发至商业化生产。',
    },
    modules: [
      {
        id: 'company',
        label: '公司介绍',
        summary: '创新药研发与 CDMO 一体化平台',
        detail: '展示研发管线布局、GMP 生产基地与质量管理体系认证，说明可承接的药物类型与阶段。',
        meta: '企业资质',
      },
      {
        id: 'products',
        label: '产品与服务',
        summary: '单抗 / 双抗 CDMO 与临床样品生产',
        detail: '按技术平台与临床阶段陈列服务范围，方便合作方快速核对产能、洁净等级与交付周期。',
        meta: '技术平台',
      },
      {
        id: 'cases',
        label: '项目案例',
        summary: '双抗项目从工艺开发到 IND 申报（示例）',
        detail: '呈现工艺放大节点、批记录管理与申报资料配合经验，突出合规交付能力。',
        meta: '交付记录',
      },
      {
        id: 'video',
        label: '视频介绍',
        summary: '无菌灌装线与 QC 实验室实拍',
        detail: '让合作方远程了解生产环境、洁净等级与检测能力，减少实地审厂前的沟通成本。',
        meta: '时长 02:20',
      },
    ],
  },
  {
    key: 'global',
    name: '出海业务',
    shortDesc: '适配跨境沟通，展示国际合规与履约网络',
    accentHex: '#0369A1',
    accentSoftBg: '#F0F9FF',
    accentBorder: '#BAE6FD',
    headerBg: '#0C2D48',
    coverImage: '/images/industry-global-trade-cover.webp',
    person: {
      name: '顾思远',
      initials: '顾',
      role: '海外业务发展负责人',
      company: '海帆跨境供应链服务有限公司',
      phone: '135-6409-2278',
      wechat: 'gu_global_biz',
      email: 'ryan.gu@haifan-global.com',
      city: '深圳 · 南山区',
      motto: '连接中国制造与海外渠道，提供海运整柜与海外仓履约支持。',
    },
    modules: [
      {
        id: 'company',
        label: '公司介绍',
        summary: '覆盖北美与欧洲主要港口的履约网络',
        detail: '展示境内外清关资质、海外仓节点分布与双语服务团队。',
        meta: '全球网络',
      },
      {
        id: 'products',
        label: '产品与服务',
        summary: '跨境海运专线 / 海外仓一件代发',
        detail: '清晰列出主要航线覆盖范围、清关资料清单及操作对接流程。',
        meta: '服务矩阵',
      },
      {
        id: 'cases',
        label: '项目案例',
        summary: '储能设备欧洲港口清关与分拨（示例）',
        detail: '呈现特殊品类出口合规衔接及多式联运实操流程。',
        meta: '出海案例',
      },
      {
        id: 'video',
        label: '视频介绍',
        summary: '海外仓自动化分拣与装箱实景',
        detail: '帮助境内外合作伙伴直观了解仓储环境与作业规范。',
        meta: '时长 01:55',
      },
    ],
  },
];

export interface CardZoneInfo {
  id: 'header' | 'contact' | 'intro' | 'footer';
  index: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
}

export const CARD_ZONES: CardZoneInfo[] = [
  {
    id: 'header',
    index: '01',
    title: '头部名片',
    subtitle: '姓名、职位、个人与企业身份',
    description:
      '打开名片第一眼看到的核心身份区，统一呈现头像、姓名、职务、企业名称与主营业务定位，帮助客户迅速建立可信印象。',
    highlights: ['标准企业抬头与个人职务', '高清头像与简洁背景样式', '支持个人风格或企业统一版式'],
  },
  {
    id: 'contact',
    index: '02',
    title: '联系区',
    subtitle: '电话、微信、邮箱等联系方式',
    description:
      '将高频使用的联络方式集中呈现，支持一键拨号、一键复制微信号与企业邮箱，减少客户手动输入出错的成本。',
    highlights: ['手机号一键直拨或复制', '微信号与企业邮箱快捷复制', '办公地址定位信息清晰展示'],
  },
  {
    id: 'intro',
    index: '03',
    title: '介绍区',
    subtitle: '企业介绍、产品服务、图文视频或案例',
    description:
      '名片的核心扩展区域。可根据个人或企业需求自由编排图文简介、核心产品、项目案例与宣传视频，让一张名片说清业务全貌。',
    highlights: ['模块化组合，按需增减顺序', '支持图文卡片与短视频嵌入', '企业统一内容可同步至员工名片'],
  },
  {
    id: 'footer',
    index: '04',
    title: '底部功能区',
    subtitle: '名片相关快捷操作入口',
    description:
      '停留在名片底部的功能操作栏，方便访客将联系方式一键存入手机通讯录、转发给同事决策人或保存名片海报。',
    highlights: ['一键存入手机通讯录', '微信转发好友或微信群', '生成名片分享海报与小程序码'],
  },
];

export interface WorkflowStep {
  step: string;
  title: string;
  summary: string;
  detail: string;
  previewTip: string;
}

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: '01',
    title: '选择样式',
    summary: '挑选贴合行业气质的名片版式',
    detail: '提供商务简约、科技蓝、深色质感等多套模板，个人可自由切换，企业亦可统一规范品牌视觉。',
    previewTip: '支持随时更换模板样式，已填写的资料与内容模块自动保留。',
  },
  {
    step: '02',
    title: '填写资料',
    summary: '完善个人身份与常用联系方式',
    detail: '录入姓名、部门职位、手机号、微信号、企业邮箱与办公地址，几分钟即可完成基础名片创建。',
    previewTip: '企业版支持由管理员批量录入或由员工扫码加入后自行核对完善。',
  },
  {
    step: '03',
    title: '搭配内容',
    summary: '自由组合公司、产品与案例模块',
    detail: '按业务沟通习惯添加企业介绍、产品清单、项目案例或视频短片，也可直接复用企业配置好的标准内容。',
    previewTip: '每个模块可独立开启、隐藏或调整展示顺序，轻量又灵活。',
  },
  {
    step: '04',
    title: '分享名片',
    summary: '通过微信小程序一键发送给客户',
    detail: '支持微信单聊转发、微信群分享、生成带小程序码的名片海报，客户无需下载任何应用即可直接查看。',
    previewTip: '名片更新后已发出的小程序卡片会同步展示最新信息，不必重发。',
  },
];

export type TimeRangeKey = '7d' | '30d' | '90d';

export interface AnalyticsRangeData {
  key: TimeRangeKey;
  label: string;
  kpis: {
    totalVisits: string;
    todayNewVisits: string;
    avgDuration: string;
    savedContacts: string;
  };
  trend: {
    date: string;
    visits: number;
    saves: number;
  }[];
  sources: {
    label: string;
    count: number;
    percent: number;
  }[];
}

export const ANALYTICS_DATA: Record<TimeRangeKey, AnalyticsRangeData> = {
  '7d': {
    key: '7d',
    label: '最近 7 天',
    kpis: {
      totalVisits: '1,284',
      todayNewVisits: '68',
      avgDuration: '01分42秒',
      savedContacts: '146',
    },
    trend: [
      { date: '11-20', visits: 142, saves: 16 },
      { date: '11-21', visits: 168, saves: 19 },
      { date: '11-22', visits: 154, saves: 17 },
      { date: '11-23', visits: 196, saves: 24 },
      { date: '11-24', visits: 215, saves: 26 },
      { date: '11-25', visits: 189, saves: 21 },
      { date: '11-26', visits: 220, saves: 23 },
    ],
    sources: [
      { label: '微信单聊 / 群聊转发', count: 745, percent: 58 },
      { label: '名片海报 / 线下扫码', count: 347, percent: 27 },
      { label: '小程序最近访问回看', count: 192, percent: 15 },
    ],
  },
  '30d': {
    key: '30d',
    label: '最近 30 天',
    kpis: {
      totalVisits: '4,960',
      todayNewVisits: '68',
      avgDuration: '01分51秒',
      savedContacts: '582',
    },
    trend: [
      { date: '10-28', visits: 520, saves: 58 },
      { date: '11-02', visits: 640, saves: 74 },
      { date: '11-07', visits: 590, saves: 69 },
      { date: '11-12', visits: 780, saves: 92 },
      { date: '11-17', visits: 810, saves: 96 },
      { date: '11-22', visits: 760, saves: 90 },
      { date: '11-26', visits: 860, saves: 103 },
    ],
    sources: [
      { label: '微信单聊 / 群聊转发', count: 2926, percent: 59 },
      { label: '名片海报 / 线下扫码', count: 1389, percent: 28 },
      { label: '小程序最近访问回看', count: 645, percent: 13 },
    ],
  },
  '90d': {
    key: '90d',
    label: '最近 90 天',
    kpis: {
      totalVisits: '14,320',
      todayNewVisits: '68',
      avgDuration: '01分47秒',
      savedContacts: '1,694',
    },
    trend: [
      { date: '09月上旬', visits: 1620, saves: 185 },
      { date: '09月下旬', visits: 1890, saves: 221 },
      { date: '10月上旬', visits: 1740, saves: 204 },
      { date: '10月下旬', visits: 2150, saves: 258 },
      { date: '11月上旬', visits: 2290, saves: 274 },
      { date: '11月中旬', visits: 2240, saves: 266 },
      { date: '11月下旬', visits: 2390, saves: 286 },
    ],
    sources: [
      { label: '微信单聊 / 群聊转发', count: 8735, percent: 61 },
      { label: '名片海报 / 线下扫码', count: 3866, percent: 27 },
      { label: '小程序最近访问回看', count: 1719, percent: 12 },
    ],
  },
};

export interface FootprintEvent {
  id: string;
  visitorCode: string;
  source: string;
  action: string;
  target: string;
  timeAgo: string;
  duration: string;
}

export const FOOTPRINT_EVENTS: FootprintEvent[] = [
  {
    id: 'fp-1',
    visitorCode: '浏览记录 #4082',
    source: '微信转发打开',
    action: '保存通讯录',
    target: '将联系人信息保存至手机通讯录',
    timeAgo: '12 分钟前',
    duration: '停留 02分18秒',
  },
  {
    id: 'fp-2',
    visitorCode: '浏览记录 #4081',
    source: '线下海报扫码',
    action: '打开联系方式',
    target: '查看并复制企业邮箱与微信号',
    timeAgo: '28 分钟前',
    duration: '停留 01分34秒',
  },
  {
    id: 'fp-3',
    visitorCode: '浏览记录 #4079',
    source: '微信群分享',
    action: '切换内容模块',
    target: '由「公司介绍」切换至「产品与服务」',
    timeAgo: '45 分钟前',
    duration: '停留 02分05秒',
  },
  {
    id: 'fp-4',
    visitorCode: '浏览记录 #4076',
    source: '小程序回访',
    action: '浏览项目案例',
    target: '展开查看「项目案例」图文详情页',
    timeAgo: '1 小时前',
    duration: '停留 01分12秒',
  },
];

export interface PricingTier {
  id: string;
  seatsLabel: string;
  seatCount: number | null;
  priceText: string;
  annualPrice: number;
  isFree?: boolean;
  isPopular?: boolean;
  suitableFor: string;
  perSeatNote: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'free-5',
    seatsLabel: '5 人',
    seatCount: 5,
    priceText: '免费',
    annualPrice: 0,
    isFree: true,
    suitableFor: '初创团队或企业先行试用',
    perSeatNote: '企业名片基础版免费席位',
  },
  {
    id: 'seat-10',
    seatsLabel: '10 人',
    seatCount: 10,
    priceText: '¥580',
    annualPrice: 580,
    suitableFor: '小型业务与商务拓展小组',
    perSeatNote: '约 ¥58 / 席位 / 年',
  },
  {
    id: 'seat-20',
    seatsLabel: '20 人',
    seatCount: 20,
    priceText: '¥880',
    annualPrice: 880,
    isPopular: true,
    suitableFor: '成长型企业销售与市场团队',
    perSeatNote: '约 ¥44 / 席位 / 年',
  },
  {
    id: 'seat-30',
    seatsLabel: '30 人',
    seatCount: 30,
    priceText: '¥1,280',
    annualPrice: 1280,
    suitableFor: '多部门协同的中型企业团队',
    perSeatNote: '约 ¥42.7 / 席位 / 年',
  },
  {
    id: 'seat-50',
    seatsLabel: '50 人',
    seatCount: 50,
    priceText: '¥1,980',
    annualPrice: 1980,
    suitableFor: '区域分支机构与销售团队',
    perSeatNote: '约 ¥39.6 / 席位 / 年',
  },
  {
    id: 'seat-100',
    seatsLabel: '100 人',
    seatCount: 100,
    priceText: '¥2,980',
    annualPrice: 2980,
    suitableFor: '中大型企业统一品牌管理',
    perSeatNote: '约 ¥29.8 / 席位 / 年',
  },
  {
    id: 'seat-unlimited',
    seatsLabel: '不限人数',
    seatCount: null,
    priceText: '¥4,800',
    annualPrice: 4800,
    suitableFor: '集团全员或高频人员流动组织',
    perSeatNote: '不限企业成员席位上限',
  },
];

export interface FaqItem {
  id: string;
  category: '基础使用' | '名片展示' | '企业团队与席位' | '数据统计' | '费用与咨询';
  question: string;
  answer: string;
  featuredOnHome?: boolean;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: '名片展示',
    question: '小马名片通能展示哪些内容？',
    answer:
      '一张小马名片通支持展示四个核心区域：头部身份信息（头像、姓名、职位、所属企业）、常用联系方式（电话、微信号、邮箱、地址）、自由组合的内容模块（企业介绍、产品与服务、项目案例、图文或视频短片），以及底部的存入通讯录、转发与海报生成操作入口。',
    featuredOnHome: true,
  },
  {
    id: 'faq-2',
    category: '企业团队与席位',
    question: '企业有免费席位吗？',
    answer:
      '有的。企业名片基础版默认提供 5 个免费基础席位，您可以先邀请核心成员体验统一企业抬头、公共内容同步与团队管理功能；当团队规模超过 5 人时，可根据实际在用人数选择 10 人至不限人数的年度席位方案。',
    featuredOnHome: true,
  },
  {
    id: 'faq-3',
    category: '企业团队与席位',
    question: '员工离职后席位如何处理？',
    answer:
      '当员工离职或岗位变动时，企业管理员可在团队管理后台将该成员移出企业团队。移出后，该名片不再保留企业身份认证与企业统一展示内容，同时其占用的企业席位将立即释放，管理员可直接分配给新入职员工继续使用。',
    featuredOnHome: true,
  },
  {
    id: 'faq-4',
    category: '费用与咨询',
    question: '如何咨询或开通企业名片？',
    answer:
      '您可以点击页面右上角或底部的「微信咨询」按钮，添加客服微信 17388196224（支持直接复制微信号或扫码添加）。客服将协助您了解席位扩容规则、企业模板配置方式及对公开通流程。',
    featuredOnHome: true,
  },
  {
    id: 'faq-5',
    category: '数据统计',
    question: '可以在名片后台查看哪些访问数据？',
    answer:
      '目前数据看板支持查看名片受访次数、今日新增访问、平均停留时长、保存手机通讯录次数，以及最近 7 天 / 30 天 / 90 天的访问趋势变化；同时提供访问来源统计（如微信转发或线下扫码）及访客在名片内的模块浏览与操作足迹。',
    featuredOnHome: true,
  },
  {
    id: 'faq-6',
    category: '基础使用',
    question: '客户收到名片需要下载 App 吗？',
    answer:
      '不需要。小马名片通基于微信小程序运行，客户在微信聊天窗口点击名片卡片，或通过微信扫一扫名片海报即可直接浏览完整内容、复制联系方式或存入手机通讯录，无需下载和安装额外应用。',
  },
  {
    id: 'faq-7',
    category: '名片展示',
    question: '修改了名片内容后，之前发出去的名片会同步更新吗？',
    answer:
      '会的。无论您调整了个人的电话、职位，还是管理员更新了企业的介绍图文或产品资料，访客再次点击此前发送的小程序名片时，看到的都是实时更新后的最新内容，无需重新逐一发送。',
  },
  {
    id: 'faq-8',
    category: '企业团队与席位',
    question: '企业管理员可以统一管理所有员工的名片内容吗？',
    answer:
      '可以。管理员可以统一维护企业简介、产品服务目录、标准案例和品牌视觉样式，并一键同步给团队成员；员工个人仅需维护自己的姓名、职务、照片及个人联系方式，兼顾企业形象规范与个人沟通便利。',
  },
  {
    id: 'faq-9',
    category: '费用与咨询',
    question: '如果中途需要增加企业席位，应该如何扩容？',
    answer:
      '企业可根据人员增长情况随时升级至更高档位的席位套餐。关于跨周期升级差价核算、特定席位数量需求或发票开具等具体规则，欢迎通过微信 17388196224 联系客服确认方案。',
  },
  {
    id: 'faq-10',
    category: '基础使用',
    question: '个人用户和企业用户有什么区别？',
    answer:
      '个人用户可快速创建并分享自己的专属名片，自由搭配介绍模块与查看个人名片访问数据；企业用户在此基础上增加了团队通讯录管理、统一企业品牌模板同步、离职成员移出与席位回收复用等组织协作能力。',
  },
];

export const WECHAT_SERVICE_ID = '17388196224';
