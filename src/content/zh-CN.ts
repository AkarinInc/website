import type { Dictionary } from './types';

export const zhCN = {
  locale: 'zh-CN',
  path: '/zh/',
  brand: 'Akarin 灯凛科技',
  meta: {
    title: '灯凛科技 Akarin — 软件、AI 与网络服务',
    description: 'Akarin Inc. 灯凛科技是一家设立于美国特拉华州的科技初创公司，提供软件即服务、AI 大模型服务和网络服务。探索旗下开源地理教学项目咕咕地球。',
  },
  navigation: { label: '主导航', work: '我们的项目', services: '业务领域', about: '关于我们', contact: '联系我们', menu: '打开导航菜单', skip: '跳转到主要内容' },
  language: { label: 'EN — 切换为英文', targetLabel: 'EN', targetPath: '/', targetLang: 'en' },
  theme: { label: '选择外观', light: '日间', dark: '暗黑', system: '跟随系统' },
  hero: {
    lines: ['不让等待，', '成为遗憾。'],
    description: '从事计算机技术行业，助力先进技术全球平等化。',
    action: '看看我们的项目',
    secondary: '了解灯凛科技',
  },
  project: {
    heading: '从这个项目认识我们',
    category: '为地理学习与教学而做',
    name: '咕咕地球',
    secondaryName: 'GuEarth',
    photoCredit: '摄影：Travis Fish / Unsplash',
    tagline: '地理不止用来记，\n也可以动手探索。',
    description: '下一代由 AI 赋能的地理教学工具，在 GitHub 开放源代码。',
    owner: '由灯凛科技开发，属于 Project Pigeon 开源计划。',
    website: '访问咕咕地球',
    source: '在 GitHub 查看源码',
    features: ['多源三维地球', 'EOQ 智能助手', '地理实验室', '课堂教学场景'],
  },
  services: {
    heading: '我们做什么。',
    items: [
      { title: '软件即服务', description: '开发真正有价值的软件。' },
      { title: 'AI 大模型服务', description: '为世界各地的开发者、居民提供先进前沿的大语言模型。' },
      { title: '网络服务', description: '将世界链接在一起。' },
    ],
  },
  about: {
    heading: '关于我们，\n简单说几句。',
    description: '灯凛科技是一家设立于美国特拉华州的科技初创公司，主要提供互联网相关服务。团队成员主要由华人组成，由来自世界各地的人们参与管理这家伟大的公司。',
    legalLabel: '公司主体',
    legalValue: 'Akarin Inc.',
    locationLabel: '注册地',
    locationValue: '美国特拉华州',
    focusLabel: '业务方向',
    focusValue: '软件、AI 与网络服务',
  },
  contact: { heading: '来聊聊。', description: '咨询项目、交流想法，或讨论合作，都可以给我们写信。', action: '给灯凛科技发邮件' },
  footer: { description: '认真做些有用的软件。', copyright: 'Akarin Inc. 保留所有权利。', backToTop: '回到顶部', language: '语言' },
} satisfies Dictionary;
