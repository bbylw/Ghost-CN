export interface NavItem {
  to: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { to: '/', label: '首页' },
  { to: '/introduction', label: '简介' },
  { to: '/install', label: '安装' },
  { to: '/publishing', label: '内容发布' },
  { to: '/members', label: '会员系统' },
  { to: '/product', label: '产品方向' },
];

export const TICKER_WORDS = [
  '极致速度',
  '可靠安全',
  '会员与订阅',
  '0% 交易费',
  '原生 REST API',
  '非营利 · 开源',
  '内置新闻通讯',
  '世界级 SEO',
];

export interface PageMeta {
  title: string;
  description: string;
}

export const PAGE_META: Record<string, PageMeta> = {
  '/': {
    title: 'Ghost 中文 — 彻底独立的专业内容发布平台',
    description:
      'Ghost 中文文档。世界上最受欢迎的开源无头 Node.js CMS，为独立创作者与专业出版商打造。会员、订阅、新闻通讯、原生 API，一应俱全。',
  },
  '/introduction': {
    title: '简介 — Ghost 中文',
    description:
      'Ghost 与 WordPress、Substack 有何不同？内置会员、原生 API、专业编辑器、世界级 SEO —— 一次看懂 Ghost 的全部优势。',
  },
  '/install': {
    title: '安装 — Ghost 中文',
    description: 'Ghost 安装指南：Ghost-CLI、Ubuntu、Docker、本地与云托管。从本地开发到生产环境，一步到位。',
  },
  '/publishing': {
    title: '内容发布 — Ghost 中文',
    description: 'Ghost 的内容发布：编辑器、动态卡片、Lexical 文档存储、页面、标签与标签归档。',
  },
  '/members': {
    title: '会员与订阅 — Ghost 中文',
    description: 'Ghost 会员系统：无密码认证、内容分级、Stripe 直连、0% 收入分成。把受众变成可持续的业务。',
  },
  '/product': {
    title: '产品方向 — Ghost 中文',
    description: 'Ghost 如何做产品决策、如何提交功能请求，以及为什么开源意味着你不必等待核心团队。',
  },
};
