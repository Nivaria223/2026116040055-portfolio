# 个人介绍网站

一个纯静态的个人主页：无框架、无构建、无依赖，夜空星空背景 + 便当盒（Bento）布局，双击 `index.html` 就能看，上传到服务器就能上线。

页面分工：

| 页面 | 内容 |
| --- | --- |
| `index.html` | 星空欢迎页，只有名字、欢迎语和入口按钮 |
| `about.html` | 「认识我」：首屏介绍 + 基本信息 + 正在学 |
| `about-me.html` | 关于我 |
| `projects.html` | 项目 / 课设 |
| `courses.html` | 在学的课 |
| `timeline.html` | 时间线 |
| `log.html` | 学习记录（在学什么） |
| `contact.html` | 联系我 |
| `404.html` | 错误页 |

## 目录结构

```
网站部署/
├─ index.html              星空欢迎页
├─ about.html              「认识我」页
├─ about-me.html           关于我
├─ projects.html           项目
├─ courses.html            课程
├─ timeline.html           时间线
├─ log.html                学习记录
├─ contact.html            联系
├─ 404.html                错误页
├─ assets/
│  ├─ css/style.css        样式（颜色变量集中在文件最上方）
│  ├─ js/render.js         渲染逻辑（一般不用改）
│  ├─ js/stars.js          星空背景（canvas 绘制，无外部图片）
│  └─ data/content.js      ★ 所有文字内容都在这里，改这一个文件就行
└─ docs/                   项目文档
```

## 改内容

打开 `assets/data/content.js`，里面分成 6 块：你是谁、关于我、项目、课程、时间线、在学什么。
改完保存，刷新浏览器即可。

首页的名字、欢迎语，以及「认识我」页的名字、标语也都从这里读；HTML 里的那份文字只是"没开 JavaScript 时的备胎"。

## 本地预览

直接双击 `index.html`，用 Edge 或 Chrome 打开，点顶部导航在各个页面之间切换。

> 不用起服务器：内容放在 `.js` 文件里而不是 `.json`，就是为了避开 `file://` 下 `fetch` 被拦截的问题。

## 部署

见 `docs/` 下的部署手册（待写）。

## 文档

- `docs/00-实施方案草案.md` 总体方案（当前 v0.5）
- `docs/01-素材采集表.md` 待补充的真实信息清单
