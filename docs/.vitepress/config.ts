import { defineConfig } from 'vitepress'

export default defineConfig({
  title: '韩学敬 | 媒体艺术作品集',
  description: '东艺大映像游戏交互专攻 · 京都精华 · 东京工艺 · IAMAS 直考作品集',
  lang: 'zh-CN',
  lastUpdated: true,

  head: [
    ['meta', { name: 'theme-color', content: '#ffffff' }],
    ['meta', { name: 'viewport', content: 'width=device-width, initial-scale=1.0' }],
  ],

  themeConfig: {

    nav: [
      { text: '首页', link: '/' },
      { text: '项目', link: '/projects/' },
      { text: '关于', link: '/about/' },
    ],

    sidebar: {
      '/projects/': [
        {
          text: '作品集',
          items: [
            { text: '项目一：Unity 实验叙事游戏', link: '/projects/unity-experimental-game/' },
            { text: '项目二：p5.js 生成艺术', link: '/projects/p5-generative/' },
            { text: '项目三：TouchDesigner 体感交互', link: '/projects/td-body-interaction/' },
            { text: '项目四：Web 交互作品', link: '/projects/web-interactive/' },
          ]
        },
      ],
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/' },
    ],

    footer: {
      message: '© 2026 韩学敬 · Portfolio for Media Art MFA Applicant',
    },

    search: {
      provider: 'local',
    },

    docFooter: {
      prev: '上一个',
      next: '下一个',
    },

    outline: {
      label: '页面大纲',
    },

    darkMode: false,
    appearance: false,
  },

  // 使用相对路径，兼容 GitHub Pages
  base: './',
  cleanUrls: true,
})
