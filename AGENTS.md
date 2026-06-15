# AGENTS.md — 在线课程学习平台 (Online Learning Platform)

## 项目概述

前后端分离的在线课程学习平台。

## 技术栈

| 层 | 技术 | 端口 |
|---|------|------|
| 前端 | Next.js 16 + React 19 + TypeScript + Tailwind CSS 4 + shadcn/ui | 5000 |
| 后端 | Django 5.2 + Django REST Framework + SimpleUI | 8000 |
| 数据库 | SQLite（开发）/ MySQL（生产） | — |
| 包管理 | pnpm（前端）/ pip（后端） | — |

## 目录结构

```
projects/
├── src/                    # Next.js 前端源码
│   ├── app/                # App Router 页面路由
│   │   ├── login/          # 登录页
│   │   ├── courses/        # 课程浏览
│   │   ├── my-learning/    # 我的学习
│   │   ├── teacher/        # 教师后台
│   │   ├── certificates/   # 证书
│   │   ├── discussions/    # 讨论区
│   │   └── api-proxy/      # API 代理
│   ├── components/         # 共享组件
│   ├── hooks/              # 自定义 Hooks
│   ├── lib/                # 工具库
│   ├── context/            # React Context
│   └── types/              # TypeScript 类型定义
├── onlinelearning_django/  # Django 后端
│   ├── api/                # 主应用（模型、视图、序列化器、路由）
│   ├── onlinelearning_django/  # 项目配置（settings, urls）
│   └── venv/               # Python 虚拟环境
├── public/                 # 静态资源
├── scripts/                # 构建/部署脚本
└── 课程设计文档/            # 项目文档
```

## 启动方式

### 后端 (Django)

```powershell
cd onlinelearning_django
.\venv\Scripts\Activate.ps1
python manage.py runserver
# → http://127.0.0.1:8000/
```

### 前端 (Next.js)

```powershell
cd projects
pnpm install   # 首次运行
pnpm tsx watch src/server.ts
# → http://127.0.0.1:5000/
```

## 关键约定

- **前端路由**：使用 Next.js App Router，页面组件放在 `src/app/` 下
- **后端 API**：RESTful 风格，所有接口前缀 `/api/`，路由定义在 `api/urls.py`
- **认证**：JWT（djangorestframework-simplejwt），前端通过 `/api/auth/login/` 获取 token
- **自定义用户模型**：`api.User`（继承 AbstractUser），额外字段：role、avatar、bio、phone
- **管理后台**：SimpleUI 主题 + 中文，地址 `/admin/`
- **数据库切换**：修改 `settings.py` 中 DATABASES 配置即可在 SQLite/MySQL 间切换
- **跨域**：开发环境 CORS 已全开（`CORS_ALLOW_ALL_ORIGINS = True`）

## 超级管理员

| 字段 | 值 |
|------|-----|
| 用户名 | yaxinglong |
| 密码 | admin123 |
| 邮箱 | 1809712162@qq.com |