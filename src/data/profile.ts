import avatar from '../assets/avatar.png';

export type Platform = 'github' | 'xiaohongshu' | 'douyin' | 'bilibili' | 'x' | 'youtube' | 'zhihu' | 'wechat' | 'email';
export interface SocialLink {
  platform: Platform;
  label: string;
  url: string;
}

// 个人信息集中在这里维护：首页名片、关于页、页脚都从这里读

export const profile = {
  name: 'KunKunRed',
  handle: 'RedHiwiK',
  // 其他平台上用的名字，写进结构化数据供搜索引擎关联
  aliases: ['RedHiwiK', '困困红'],
  avatar,
  // 社交账号：名片卡和页脚都会显示，取消注释并填上主页地址即可
  // platform 可选：github | xiaohongshu | douyin | bilibili | x | youtube | zhihu | wechat | email
  links: [
    { platform: 'github', label: 'GitHub', url: 'https://github.com/RedHiwiK' },
    { platform: 'x', label: 'X', url: 'https://x.com/RedHiwiK' },
    { platform: 'xiaohongshu', label: '小红书', url: 'https://www.xiaohongshu.com/user/profile/5bc825cab321db000191823b' },
    // { platform: 'douyin', label: '抖音', url: 'https://www.douyin.com/user/你的ID' },
    // { platform: 'bilibili', label: 'B站', url: 'https://space.bilibili.com/你的UID' },
    // { platform: 'email', label: 'Email', url: 'mailto:you@example.com' },
  ] as SocialLink[],
  // 公安联网备案：页脚每页显示，链接到全国互联网安全管理服务平台的查询页
  beian: {
    text: '闽公网安备35020502001161号',
    url: 'https://beian.mps.gov.cn/#/query/webSearch?code=35020502001161',
  },
};

export const principles = {
  zh: [
    { title: '随时交班', body: '职业规划基本等于没有，随时准备被 AI 大人替代。在那天真正到来之前，先把脏活累活都推给它干。' },
    { title: '顺手就好', body: '不做什么改变世界的大平台，只做自己生活里真能用上的东西。省一步操作、少操一份心，就算没白写。' },
    { title: '不留后患', body: '自己做的 App 不要求注册账号，工具尽量纯本地跑。万一明天哪朵云塌了，至少你手机里的数据还在。' },
    { title: '顺路开源', body: '从开源社区蹭了这么多年，顺手沉淀下来的工具和踩过的坑，能开源就开源。世界毁灭前，多少留点痕迹。' },
  ],
  en: [
    { title: 'Ready to hand over', body: "Career plan? Basically waiting to be replaced by AI overlords. Until that day comes, I'm happily offloading all the boring work to them." },
    { title: 'Handy over grand', body: 'Not here to build the next world-changing platform. Just things I actually want in my own life: one fewer tap, a little less friction, good enough for me.' },
    { title: 'Survive the apocalypse', body: "My apps don't ask for an account, and my tools stay local whenever possible. If the cloud goes down tomorrow, at least your data is still yours." },
    { title: 'Leave a trace', body: "I've lived off open source for years, so the tools I build and the pitfalls I hit get shared back. Might as well leave a few souvenirs before the end." },
  ],
};

export const stack = ['Java', 'Go', 'Swift', 'SwiftUI', 'TypeScript', 'Astro', 'SQLite', 'Claude Code', 'Codex'];
