# LittleGrow English 🌱

面向 3-7 岁零基础儿童的英语学习网站，可持续使用至小学一年级。

## 技术栈

| 层级 | 技术 |
|------|------|
| 前端 | Next.js 15 + TypeScript + Tailwind CSS |
| 后端 | NestJS + TypeORM |
| 数据库 | MySQL 8 |

## 项目结构

```
LittleGrow English/
├── README.md
├── docker-compose.yml          # MySQL 本地开发
├── database/
│   ├── schema.sql              # 数据库表结构
│   └── seed.sql                # 示例数据
├── backend/                    # NestJS API
│   ├── src/
│   │   ├── main.ts
│   │   ├── app.module.ts
│   │   ├── entities/           # TypeORM 实体
│   │   └── modules/
│   │       ├── children/       # 儿童档案
│   │       ├── vocabulary/     # 词汇
│   │       ├── learning/       # 学习记录
│   │       ├── reading/        # 分级阅读
│   │       └── parent/         # 家长中心统计
│   └── package.json
└── frontend/                   # Next.js 15 前端
    └── src/
        ├── app/
        │   ├── page.tsx                    # 首页
        │   ├── learn/[theme]/page.tsx      # 主题学习
        │   ├── word/[id]/page.tsx          # 单词学习
        │   ├── reading/page.tsx            # 分级阅读
        │   └── parent/page.tsx             # 家长中心
        ├── components/         # UI 组件
        └── lib/                # API 客户端 & 类型
```

## 快速开始

### 环境要求

- Node.js >= 20.9.0
- Docker（可选，用于 MySQL）

### 1. 启动数据库

```bash
docker compose up -d
mysql -h 127.0.0.1 -P 3306 -u littlegrow -plittlegrow123 littlegrow_english < database/schema.sql
mysql -h 127.0.0.1 -P 3306 -u littlegrow -plittlegrow123 littlegrow_english < database/seed.sql
```

### 2. 启动后端

```bash
cd backend
cp .env.example .env
npm install
npm run start:dev
# API: http://localhost:3001
```

### 3. 启动前端

```bash
cd frontend
cp .env.local.example .env.local
npm install
npm run dev
# Web: http://localhost:3000
```

## API 概览

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/children/:id` | 获取儿童档案 |
| GET | `/api/children/:id/dashboard` | 首页数据（任务、宠物、进度） |
| GET | `/api/vocabulary?theme=animals` | 按主题获取词汇 |
| GET | `/api/vocabulary/:id` | 单词详情 |
| POST | `/api/learning/records` | 记录学习行为 |
| GET | `/api/reading/books?level=A` | 分级绘本列表 |
| GET | `/api/parent/stats/:childId` | 家长中心统计 |

## 页面路由

| 路径 | 页面 |
|------|------|
| `/` | 首页（地图、任务、宠物、进度） |
| `/learn/[theme]` | 主题学习（animals/fruits/colors/family/numbers） |
| `/word/[id]` | 单词学习 |
| `/reading` | 分级阅读 Level A-D |
| `/parent` | 家长中心 |
