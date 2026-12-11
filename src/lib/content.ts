export const content = {
  home: {
    eyebrow: '',
    name: 'deCOLE',
    lead: 'who you wanna be',
    desc: '',
    direction: 'AI安全研究/云安全',
    githubLabel: '@deCOLE118',
    rssLabel: 'RSS',
  },
  about: {
    sub: 'deCOLE',
    intro: '',
    directions: [] as string[],
    note: '本站刚刚完成改版，目前使用 Astro 构建。文章内容会陆续补充。',
  },
  links: {
    sub: 'Friends of mine',
    emptyTitle: '还没有添加友链',
    emptyDesc: '友链整理中，之后会在这里展示。',
    applyTitle: '申请友链',
    applyText: '欢迎交换友链，可以通过 GitHub 联系我。',
  },
  footer: {
    suffix: 'Powered by Astro',
  },
} as const;
