# AGENTS.md

## 项目概览

爱豆模拟器 (Idol Simulator) - 一款模拟偶像艺人社交生活的互动 Web 应用。

## 技术栈

- **框架**: React 18 + TypeScript
- **构建工具**: Vite 5
- **样式**: Tailwind CSS 3
- **动画**: Framer Motion
- **图标**: Lucide React
- **日期处理**: date-fns
- **状态持久化**: localStorage + 自定义 useLocalStorage hook

## 项目结构

```
/
├── .coze               # 项目配置文件
├── index.html           # 入口 HTML
├── vite.config.ts       # Vite 配置
├── tsconfig.json        # TypeScript 配置
├── tailwind.config.js   # Tailwind 配置 (自定义颜色: bubble/weibo/ins)
├── postcss.config.js    # PostCSS 配置
└── src/
    ├── main.tsx         # 应用入口
    ├── App.tsx          # 主应用 (含所有组件)
    ├── index.ts         # 类型定义
    ├── index.css        # 全局样式 + Tailwind 指令
    ├── useLocalStorage.ts  # localStorage hook
    └── vite-env.d.ts    # Vite 类型声明
```

## 核心功能

- **首页**: iOS 风格桌面，显示时间/日期，App 图标网格
- **微博**: 发帖、评论互动、粉丝模拟
- **Instagram**: 图片发布、粉丝点赞模拟
- **泡泡 Bubble**: 与粉丝实时聊天、自动模拟粉丝消息
- **热搜榜**: 模拟微博热搜排行
- **粉丝来信**: 模拟粉丝来信列表
- **行程表**: 每日行程管理，完成任务可获 EXP
- **个人主页**: 查看等级/粉丝数/经验值，支持重置

## 关键配置

- 端口: 5000 (Vite dev server)
- 开发命令: `pnpm dev`
- 构建命令: `pnpm build`
- 包管理器: pnpm

## 类名工具

使用 `cn()` 工具函数组合 Tailwind 类名 (clsx + tailwind-merge)