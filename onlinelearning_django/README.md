# Django后端 - 在线课程学习平台

## 技术栈

- Python 3.12
- Django 5.x
- Django REST Framework
- Django REST Framework SimpleJWT (JWT认证)
- django-cors-headers (跨域支持)
- MySQL

## 快速开始

### 1. 安装依赖

```bash
cd onlinelearning_django
pip install -r requirements.txt
```

### 2. 配置数据库

确保MySQL服务已启动，并创建数据库：

```sql
CREATE DATABASE onlinelearning CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'onlinelearning'@'localhost' IDENTIFIED BY 'yLXJpnCmDRA23awd';
GRANT ALL PRIVILEGES ON onlinelearning.* TO 'onlinelearning'@'localhost';
FLUSH PRIVILEGES;
```

### 3. 运行迁移

```bash
python manage.py migrate
```

### 4. 创建超级管理员

```bash
python manage.py createsuperuser
```

### 5. 启动开发服务器

```bash
python manage.py runserver 0.0.0.0:8000
```

服务器将在 http://localhost:8000 启动

## API接口列表

### 认证接口

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | /api/auth/register/ | 用户注册 |
| POST | /api/auth/login/ | 用户登录 |
| GET | /api/auth/me/ | 获取当前用户 |
| POST | /api/auth/refresh/ | 刷新Token |

### 课程接口

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /api/courses/ | 课程列表 |
| POST | /api/courses/ | 创建课程 |
| GET | /api/courses/<id>/ | 课程详情 |
| PUT | /api/courses/<id>/ | 更新课程 |
| DELETE | /api/courses/<id>/ | 删除课程 |
| GET | /api/courses/my/ | 我的课程 |

### 其他接口

- 章节管理: /api/courses/<course_id>/chapters/
- 课时管理: /api/chapters/<chapter_id>/lessons/
- 报名管理: /api/enrollments/
- 作业管理: /api/courses/<course_id>/assignments/
- 讨论区: /api/courses/<course_id>/discussions/
- 通知: /api/notifications/
- 统计: /api/stats/

## Django Admin管理后台

访问 http://localhost:8000/admin/

使用超级管理员账号登录，可以管理：
- 用户管理
- 课程管理
- 章节管理
- 课时管理
- 报名管理
- 作业管理
- 讨论区管理
- 证书管理
- 通知管理

## 与前端对接

前端需要修改API基础URL为：
```
http://localhost:8000
```

并确保使用JWT Token进行认证。
