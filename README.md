# 个人介绍网站

一个纯静态的个人主页：无框架、无构建、无依赖，真实星空照片背景 + 动态星点/流星 + 便当盒（Bento）布局。

页面视图、CSS 样式、JS 脚本和全部文字内容都内联在 **一个 `index.html`** 里；背景照片放在 `assets/img/`。双击就能看。

## 技术栈

- HTML + CSS + 原生 JavaScript（无框架、无构建）
- Canvas 2D：星点闪烁、流星、缓慢漂移
- CSS animation：星空照片缓慢漂浮
- Nginx + Git：腾讯云 Ubuntu 24.04 服务器部署

## 页面结构

顶部导航只有两个入口：

- **首页**：星空欢迎页，只有名字、欢迎语和「认识我 →」按钮
- **认识我**（下拉菜单）：菜单里包含以下 7 个视图，点开菜单逐个选择

| 视图 | 内容 |
| --- | --- |
| 认识我 · 概览 | 首屏介绍 + 基本信息 + 正在学 |
| 关于我 | 自我介绍 |
| 项目 | 项目 / 课设 |
| 课程 | 在学的课 |
| 时间线 | 大事记 |
| 记录 | 学习记录（在学什么） |
| 联系 | 联系我 |

切换视图用的是地址栏里的 `#/xxx`，例如 `index.html#/projects`、`index.html#/about`，刷新或分享链接都能直接打开对应视图。

## 目录结构

```
网站部署/
├─ index.html              页面文件（HTML + CSS + JS + 内容全内联）
├─ assets/img/
│  ├─ starfield.jpg        内页背景（星空照片）
│  └─ starfield-comet.jpg  首页背景（带彗星的星空照片）
└─ docs/                   项目文档（Markdown）
```

## 改内容

打开 `index.html`，搜索 `window.SITE_CONTENT = {`，所有文字内容都在那个 `<script>` 块里：
你是谁、关于我、项目、课程、时间线、在学什么。改完保存，刷新浏览器即可。

样式在文件上方的 `<style>` 块里，搜索 `:root` 就是全部颜色变量。

> 以后如果加图片，可以在 `index.html` 旁边新建 `assets/img/`，用相对路径引用；文字内容仍然只改 `SITE_CONTENT`。

## 本地预览

直接双击 `index.html`，用 Edge 或 Chrome 打开。点顶部「认识我 ▾」展开下拉菜单，选一个视图即可切换。

> 不用起服务器，也没有外部依赖（字体、图标、图片都不引 CDN）；背景是真实星空照片，星点闪烁、流星和缓慢漂浮由 CSS + Canvas 实现。

## 部署

- 线上地址：http://119.45.236.126
- 仓库地址：https://github.com/Nivaria223/2026116040055-portfolio
- 服务器：腾讯云 Ubuntu 24.04 LTS，Nginx root 指向 `/var/www/portfolio`
- 更新流程：本地修改 → `git commit` / `git push` → SSH 登录服务器 → `cd /var/www/portfolio && git pull` → 浏览器刷新

## 文档

- `docs/00-实施方案草案.md` 总体方案（当前 v0.6）
- `docs/01-素材采集表.md` 待补充的真实信息清单
