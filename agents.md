# 个人作品集网站开发指令

## 项目概述         
使用 React + TypeScript + Tailwind CSS 开发的个人作品集网站。

## 开发规范
- 使用函数式组件 + Hooks
- 使用 Tailwind CSS 编写样式
- 组件要可复用
- 代码要有注释

整体风格
- 参考设计：https://brittanychiang.com/
- 简洁现代的设计风格，极简主义
- 深色主题为主

### 配色方案
| 用途 | 颜色 | Tailwind 类 |
|------|------|-------------|
| 主背景 | 深蓝灰 #0f172a | `bg-slate-900` |
| 主文字 | 浅灰色 | `text-slate-400` |
| 标题文字 | 近白色 | `text-slate-200` |
| 强调色 | 青绿色 | `text-teal-300` |
| 标签背景 | 半透明青绿 | `bg-teal-400/10` |
| 边框 | 深灰 | `border-slate-200/10` |

### 布局结构
- 左右分栏布局：左侧固定导航栏，右侧滚动内容区
- 最大内容宽度：1280px (max-w-screen-xl)
- 内边距：移动端 px-6，桌面端 px-12
- 左侧导航固定在视口，右侧内容可滚动

### 字体排版
- 主字体：Inter (无衬线)
- 大标题：text-4xl / text-5xl，font-bold，tracking-tight
- 小标题：大写，text-xs，font-bold，tracking-widest
- 正文：leading-relaxed / leading-normal

### 交互效果
- 平滑滚动：scroll-smooth
- 鼠标跟随聚光灯效果（可选）
- 列表项 hover 时其他项变淡（opacity-50）
- 链接 hover 时向上和向右偏移（translate 效果）
- 导航指示器 hover 时从 w-8 伸长到 w-16
- 卡片边框 hover 时变亮

### 组件样式
- 项目卡片：aspect-video，圆角 rounded，边框 border-2
- 技术标签：圆角徽章 rounded-full，小字号 text-xs
- 图标链接：hover 时颜色变化
- 头像/图片：圆角处理

### 响应式设计
- 移动端：单列布局，导航在顶部
- 平板端：调整间距
- 桌面端：左右分栏布局

## 注意事项
- 保持设计简洁，不要过度设计
- 性能优化：图片使用懒加载
- 确保所有链接可点击
                     