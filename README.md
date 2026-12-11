# deCOLE's Blog

基于 [Astro](https://astro.build/) 的个人博客。当前为改版后的空壳站点，文章会陆续补充。

## 本地开发

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # 输出到 dist/
npm run preview   # 预览构建结果
```

## 写文章

在 `src/content/posts/` 下新建 `.md` 文件：

```markdown
---
title: 文章标题
date: 2026-12-11
description: 一句话摘要（可选）
tags: [WEB安全, 漏洞学习]
draft: false
# slug: 2025/03/18/旧文章标题   # 可选：自定义 URL
---

正文……
```

- 默认文章地址是 `/posts/<文件名>/`。
- 想保留旧 Hexo 链接（`/年份/月/日/标题/`）时，给 `slug` 填相同路径即可。
- 草稿设置 `draft: true` 后不会出现在列表、归档、标签、搜索和 RSS 中。

## 页面

- `/` 主页
- `/articles/` 文章列表
- `/archive/` 归档
- `/tags/` 标签
- `/links/` 友链
- `/about/` 关于
- `/rss.xml` RSS
- `/sitemap-index.xml` 站点地图

搜索支持顶栏按钮或 `Ctrl / Cmd + K`。

## 部署

推送到 `master` 后，GitHub Actions 会构建并发布到 GitHub Pages。

改版前的 Hexo 静态站保存在 `legacy-hexo-pages` 分支，需要回滚时把 Pages 的来源切回该分支即可。
