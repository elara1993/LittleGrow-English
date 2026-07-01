# LittleGrow English — 完整目录结构

```
LittleGrow English/
│
├── README.md                         # 项目说明 & 快速开始
├── docker-compose.yml                # MySQL 8 本地开发环境
├── .gitignore
│
├── database/
│   ├── schema.sql                    # 数据库表结构 (DDL)
│   └── seed.sql                      # 示例种子数据
│
├── backend/                          # NestJS 后端 API
│   ├── package.json
│   ├── tsconfig.json
│   ├── nest-cli.json
│   ├── .env.example
│   └── src/
│       ├── main.ts                   # 入口，端口 3001，前缀 /api
│       ├── app.module.ts             # 根模块，TypeORM 配置
│       │
│       ├── entities/                 # 数据库实体 (TypeORM)
│       │   ├── user.entity.ts        # users 表
│       │   ├── child.entity.ts       # children 表
│       │   ├── vocabulary.entity.ts  # vocabulary 表
│       │   ├── learning-record.entity.ts  # learning_records 表
│       │   ├── reading-book.entity.ts     # reading_books 表
│       │   ├── reading-progress.entity.ts # reading_progress 表
│       │   └── child-vocabulary.entity.ts # child_vocabulary 表
│       │
│       └── modules/
│           ├── children/             # 儿童档案 & 首页 Dashboard
│           │   ├── children.module.ts
│           │   ├── children.controller.ts   # GET /children/:id, /dashboard
│           │   └── children.service.ts
│           │
│           ├── vocabulary/           # 词汇管理
│           │   ├── vocabulary.module.ts
│           │   ├── vocabulary.controller.ts # GET /vocabulary, /vocabulary/:id
│           │   └── vocabulary.service.ts
│           │
│           ├── learning/             # 学习记录
│           │   ├── learning.module.ts
│           │   ├── learning.controller.ts   # POST/GET /learning/records
│           │   ├── learning.service.ts
│           │   └── dto/
│           │       └── create-learning-record.dto.ts
│           │
│           ├── reading/              # 分级阅读
│           │   ├── reading.module.ts
│           │   ├── reading.controller.ts    # GET /reading/books, /progress
│           │   └── reading.service.ts
│           │
│           └── parent/               # 家长中心统计
│               ├── parent.module.ts
│               ├── parent.controller.ts     # GET /parent/stats/:childId
│               └── parent.service.ts
│
└── frontend/                         # Next.js 15 前端
    ├── package.json
    ├── .env.local.example
    └── src/
        ├── app/
        │   ├── layout.tsx            # 根布局 (Fredoka 字体 + 底部导航)
        │   ├── globals.css           # 卡通风格全局样式
        │   ├── page.tsx              # 🏠 首页
        │   │
        │   ├── learn/
        │   │   └── [theme]/
        │   │       └── page.tsx      # 📚 主题学习页
        │   │
        │   ├── word/
        │   │   └── [id]/
        │   │       ├── page.tsx      # 🎯 单词学习页
        │   │       ├── WordLearningClient.tsx
        │   │       └── game/
        │   │           └── page.tsx  # 🎮 小游戏 (占位)
        │   │
        │   ├── reading/
        │   │   ├── page.tsx          # 📖 分级阅读页
        │   │   └── ReadingPageClient.tsx
        │   │
        │   └── parent/
        │       └── page.tsx          # 👪 家长中心
        │
        ├── components/
        │   ├── BottomNav.tsx         # 底部导航栏
        │   ├── BigButton.tsx         # 大按钮 (儿童触控)
        │   ├── ProgressBar.tsx       # 进度条
        │   ├── PetCard.tsx           # 宠物成长卡片
        │   ├── DailyTasks.tsx        # 今日任务
        │   ├── ThemeMap.tsx          # 英语冒险地图
        │   └── LearningProgressCard.tsx
        │
        └── lib/
            ├── types.ts              # TypeScript 类型定义
            ├── api.ts                # 服务端 API 调用
            ├── api-client.ts         # 客户端 API 调用
            └── mock-data.ts          # 离线 Mock 数据
```

## 数据库表关系

```
users (家长)
  └── children (儿童) 1:N
        ├── learning_records (学习记录) 1:N
        ├── child_vocabulary (已掌握词汇) 1:N
        └── reading_progress (阅读进度) 1:N

vocabulary (词汇库)
reading_books (绘本库)
```
