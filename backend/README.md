# 在线学习平台 - 后端API

## 🚀 快速开始

### 1. 确保MySQL服务已启动

确保你的MySQL服务正在运行，并创建了数据库用户：

```sql
CREATE USER 'onlinelearning'@'localhost' IDENTIFIED BY 'yLXJpnCmDRA23awd';
CREATE DATABASE IF NOT EXISTS onlinelearning;
GRANT ALL PRIVILEGES ON onlinelearning.* TO 'onlinelearning'@'localhost';
FLUSH PRIVILEGES;
```

### 2. 安装依赖

```bash
cd backend
npm install
```

### 3. 初始化数据库

```bash
npm run init-db
```

### 4. 启动服务器

```bash
# 开发模式（支持热重载）
npm run dev

# 或生产模式
npm start
```

## 📡 服务地址

- **后端API**: http://localhost:3000
- **健康检查**: http://localhost:3000/health

## 📚 API文档

详细的API文档请查看：`../课程内容_api接口文档.md`

## 🔧 主要API端点

### 认证接口
- `POST /api/auth/register` - 用户注册
- `POST /api/auth/login` - 用户登录
- `GET /api/auth/me` - 获取当前用户

### 课程接口
- `GET /api/courses` - 获取课程列表
- `GET /api/courses/:id` - 获取课程详情
- `POST /api/courses` - 创建课程（需认证）
- `PUT /api/courses/:id` - 更新课程（需认证）
- `DELETE /api/courses/:id` - 删除课程（需认证）

## 🗄️ 数据库表结构

- `users` - 用户表
- `courses` - 课程表
- `chapters` - 课程章节表
- `lessons` - 课程课时表
- `materials` - 课程资料表
- `enrollments` - 报名表
- `discussions` - 讨论区表
- `discussion_replies` - 讨论回复表
- `certificates` - 证书表

## 🔐 环境变量

在 `.env` 文件中配置：

```env
PORT=3000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=3306
DB_USER=onlinelearning
DB_PASSWORD=yLXJpnCmDRA23awd
DB_NAME=onlinelearning
JWT_SECRET=your-secret-key-change-this-in-production
JWT_EXPIRES_IN=7d
```

## 📝 开发说明

- 使用JWT进行身份认证
- 密码使用bcryptjs加密
- 使用MySQL2连接池
- 支持CORS跨域请求
