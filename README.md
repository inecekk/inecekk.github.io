# loengk的博客（inecekk.github.io）源码

Hexo 7 + AnZhiYu 主题的个人博客源码，线上地址：https://inecekk.github.io

## 分支布局

| 分支 | 内容 | 说明 |
| --- | --- | --- |
| `hexo-source` | 本源码（Hexo 工程） | 写文章、改配置都在这个分支 |
| `main` | 生成后的静态网站 | 由 GitHub Actions 自动发布，**不要直接改 main** |

推送到 `hexo-source` 后，`.github/workflows/pages.yml` 会自动构建并把成品发布到 `main`，约 1 分钟后线上生效。

## 写一篇文章

1. 在 `source/_posts/` 下新建一个 `.md` 文件，带上 front-matter：

   ```markdown
   ---
   title: 文章标题
   date: 2026-12-03 20:00:00
   tags:
     - 标签
   categories:
     - 分类
   ---

   正文从这里开始……
   ```

2. 提交并推送到 `hexo-source` 分支，等 Actions 跑完即可。

也可以本地用脚手架生成：`npx hexo new "文章标题"`（模板在 `scaffolds/post.md`）。

## 本地构建

主题 [hexo-theme-anzhiyu](https://github.com/anzhiyu-c/hexo-theme-anzhiyu) 通过 npm 安装，不需要单独克隆：

```bash
npm install     # 安装 Hexo 和主题等全部依赖
npm run build   # 生成到 public/
npm run server  # 本地预览 http://localhost:4000（可选）
npm run clean   # 清理缓存和 public/
```

主题的少量覆盖配置在根目录 `_config.anzhiyu.yml`（菜单等），其余用主题默认配置。

## 主题

[AnZhiYu（hexo-theme-anzhiyu）](https://github.com/anzhiyu-c/hexo-theme-anzhiyu) by anzhiyu-c，文档：https://docs.anheyu.com/
