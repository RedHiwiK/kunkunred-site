export type Lang = 'zh' | 'en';

export const ui = {
  zh: {
    siteTitle: 'KunKunRed',
    siteDescription: 'KunKunRed，随时准备被 AI 大人替代的人类程序员。趁世界还没翻篇，用 AI 做点顺手、有用的生活小东西。',
    nav: { apps: '作品', writing: '随笔', about: '关于我' },
    langSwitch: 'EN',
    langSwitchLabel: 'Switch to English',
    themeLabel: '切换外观',
    eyebrow: 'Build the world with AI',
    statement: '趁世界还没被 AI 接管，\n先做点顺手的小东西。',
    bio: '你好，我是困困红 KunKunRed，一个随时准备被 AI 大人替代的人类程序员。反正大伙都说 AI 时代世界很快就要翻篇了，不如趁现在还能敲两行字，拉着 AI 一起做点生活里真正用得上的东西——顺手、省心、对我自己有意义就行。现在是几个 iOS App 和开源小工具，以后说不定是游戏，谁知道呢。',
    ctaApps: '看看我的作品',
    ctaAbout: '关于我',
    card: {
      role: '人类程序员（暂定）',
      exp: ['随时准备被 AI 大人替代', '趁末日前用 AI 做点顺手的小东西', '已造出 4 款 iOS App 和若干工具'],
    },
    appsTitle: '作品',
    appsLead: '工作之外做的东西。目前是四款上架 App Store 的 iOS App，不用注册账号，数据只在你自己的设备和 iCloud 里。',
    openTitle: '开源',
    openLead: '用了社区那么多开源项目，也想还一点回去。这些是做东西时顺手沉淀下来的工具。',
    aboutTitle: '关于我',
    aboutLead: '没有宏大愿景，只是赶在被替代前，把日子过得顺手一点。',
    aboutMore: '更多关于我',
    principles: '大概是这么活的',
    tools: '常用工具',
    writingTitle: '随笔',
    writingLead: '关于技术、AI，以及把想法做出来的那些事。',
    writingMore: '全部随笔',
    appStore: 'App Store',
    appStoreLong: '在 App Store 下载',
    learnMore: '了解更多',
    website: '官网',
    since: '上架于',
    platforms: '平台',
    price: '免费下载',
    highlights: '亮点',
    noPosts: '还没有随笔，第一篇在路上。',
    readingTime: (m: number) => `${m} 分钟读完`,
    translation: 'Read in English',
    zhOnly: '中文',
    backToWriting: '全部随笔',
    rss: 'RSS 订阅',
    footerTitle: '保持联系',
    footerBody: '有想法、合作或者只是想打个招呼，都欢迎来找我。',
    otherApps: '其他作品',
    otherProjects: '其他开源项目',
    docs: '文档',
    download: '下载',
    license: '许可证',
    stack: '技术栈',
    kind: '类型',
    install: '安装',
    onThisPage: '本页内容',
    editPage: '在 GitHub 上编辑此页',
    prev: '上一页',
    next: '下一页',
    search: '搜索文档',
    searchUnavailable: '搜索索引在构建后生成，开发模式下不可用。',
    docsFallback: '这一页还没有中文版，下面是英文原文。',
    docsMenu: '文档目录',
    forAgents: '给 AI agent 的完整文档',
  },
  en: {
    siteTitle: 'KunKunRed',
    siteDescription: 'KunKunRed: a human programmer ready to be replaced by AI overlords, making handy everyday apps and tools before the world resets.',
    nav: { apps: 'Apps', writing: 'Writing', about: 'About' },
    langSwitch: '中',
    langSwitchLabel: '切换到中文',
    themeLabel: 'Toggle appearance',
    eyebrow: 'Build the world with AI',
    statement: 'Before AI takes over the world,\nlet me build a few handy things.',
    bio: "Hi, I'm KunKunRed — a human programmer ready to be replaced by our AI overlords at any moment. Since everyone says the world is about to end anyway, I'd rather team up with AI to build things that actually make daily life a bit nicer: useful, handy, and meaningful to me. Right now that's a few iOS apps and open-source tools; maybe games next, who knows.",
    ctaApps: 'See my apps',
    ctaAbout: 'About me',
    card: {
      role: 'Human programmer (for now)',
      exp: ['Ready to be replaced by AI overlords', 'Making handy life tools before the apocalypse', '4 iOS apps and a few open-source tools'],
    },
    appsTitle: 'Apps',
    appsLead: 'Things I make outside work. Right now that means four iOS apps on the App Store: no account needed, and your data stays on your own devices and iCloud.',
    openTitle: 'Open source',
    openLead: "I've built on a lot of open source, so I like giving some back. These are tools that came out of making things.",
    aboutTitle: 'About me',
    aboutLead: 'No grand vision. Just making life a little handier before I get automated away.',
    aboutMore: 'More about me',
    principles: 'How I roll',
    tools: 'Tools I use',
    writingTitle: 'Writing',
    writingLead: 'On tech, AI, and the craft of turning ideas into things.',
    writingMore: 'All writing',
    appStore: 'App Store',
    appStoreLong: 'Download on the App Store',
    learnMore: 'Learn more',
    website: 'Website',
    since: 'Since',
    platforms: 'Platforms',
    price: 'Free',
    highlights: 'Highlights',
    noPosts: 'Nothing here yet. The first piece is on its way.',
    readingTime: (m: number) => `${m} min read`,
    translation: '阅读中文版',
    zhOnly: 'Chinese',
    backToWriting: 'All writing',
    rss: 'RSS',
    footerTitle: 'Keep in touch',
    footerBody: 'Ideas, collaborations, or just saying hi: my door is open.',
    otherApps: 'More apps',
    otherProjects: 'More open source',
    docs: 'Docs',
    download: 'Download',
    license: 'License',
    stack: 'Stack',
    kind: 'Type',
    install: 'Install',
    onThisPage: 'On this page',
    editPage: 'Edit this page on GitHub',
    prev: 'Previous',
    next: 'Next',
    search: 'Search docs',
    searchUnavailable: 'The search index is generated at build time and is not available in dev mode.',
    docsFallback: 'This page is not translated yet; showing the English original.',
    docsMenu: 'Docs menu',
    forAgents: 'Full docs for AI agents',
  },
} as const;

export function t(lang: Lang) {
  return ui[lang];
}

// 站点部署的子路径（astro.config 里的 base），站内链接都要带上
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** 给站内绝对路径加上部署子路径 */
export function withBase(path: string) {
  return `${BASE}${path.startsWith('/') ? path : `/${path}`}`;
}

/** 给站内路径加语言前缀：en（默认）无前缀，zh 加 /zh */
export function href(lang: Lang, path = '/') {
  const p = path.startsWith('/') ? path : `/${path}`;
  return withBase(lang === 'en' ? p : `/zh${p === '/' ? '/' : p}`);
}

/** 当前路径在另一种语言下的地址 */
export function altHref(lang: Lang, pathname: string) {
  const p = pathname.startsWith(BASE) ? pathname.slice(BASE.length) || '/' : pathname;
  if (lang === 'zh') return withBase(p.replace(/^\/zh(\/|$)/, '/') || '/');
  return withBase(`/zh${p}`);
}

export function formatDate(date: Date, lang: Lang, style: 'short' | 'long' = 'long') {
  if (style === 'short') {
    const m = String(date.getUTCMonth() + 1).padStart(2, '0');
    const d = String(date.getUTCDate()).padStart(2, '0');
    return `${date.getUTCFullYear()}.${m}.${d}`;
  }
  return new Intl.DateTimeFormat(lang === 'zh' ? 'zh-CN' : 'en-US', {
    year: 'numeric',
    month: lang === 'zh' ? 'long' : 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function readingMinutes(body = '') {
  const cjk = (body.match(/[一-鿿]/g) ?? []).length;
  const words = body.replace(/[一-鿿]/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(cjk / 400 + words / 220));
}
