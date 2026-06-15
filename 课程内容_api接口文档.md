# 在线学习平台 - API接口文档

## 基础信息
- **Base URL**: `http://localhost:3000`
- **认证方式**: JWT Bearer Token
- **数据格式**: JSON

## 目录
1. [认证接口](#认证接口)
2. [课程接口](#课程接口)

---

## 认证接口

### 1. 用户注册
**接口地址**: `POST /api/auth/register`

**请求参数**:
```json
{
  "username": "string (必填)",
  "email": "string (必填)",
  "password": "string (必填)"
}
```

**成功响应 (201)**:
```json
{
  "message": "注册成功",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "username": "testuser",
    "email": "test@example.com",
    "role": "student",
    "avatar": null,
    "created_at": "2026-03-25T10:00:00.000Z"
  }
}
```

**错误响应**:
- `400 Bad Request`: 参数缺失或用户名/邮箱已存在
- `500 Internal Server Error`: 服务器错误

---

### 2. 用户登录
**接口地址**: `POST /api/auth/login`

**请求参数**:
```json
{
  "username": "string (必填, 支持用户名或邮箱)",
  "password": "string (必填)"
}
```

**成功响应 (200)**:
```json
{
  "message": "登录成功",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "username": "testuser",
    "email": "test@example.com",
    "role": "student",
    "avatar": null,
    "created_at": "2026-03-25T10:00:00.000Z"
  }
}
```

**错误响应**:
- `400 Bad Request`: 参数缺失
- `401 Unauthorized`: 用户名或密码错误
- `500 Internal Server Error`: 服务器错误

---

### 3. 获取当前用户信息
**接口地址**: `GET /api/auth/me`

**请求头**:
```
Authorization: Bearer <token>
```

**成功响应 (200)**:
```json
{
  "user": {
    "id": 1,
    "username": "testuser",
    "email": "test@example.com",
    "role": "student",
    "avatar": null,
    "created_at": "2026-03-25T10:00:00.000Z"
  }
}
```

**错误响应**:
- `401 Unauthorized`: 未登录或Token无效
- `404 Not Found`: 用户不存在
- `500 Internal Server Error`: 服务器错误

---

## 课程接口

### 1. 获取课程列表（公开）
**接口地址**: `GET /api/courses`

**查询参数**:
- `category` (可选): 课程分类，如 "编程开发"
- `level` (可选): 难度级别，"beginner" | "intermediate" | "advanced"
- `search` (可选): 搜索关键词

**成功响应 (200)**:
```json
{
  "courses": [
    {
      "id": 1,
      "title": "Python入门教程",
      "description": "从零开始学习Python编程",
      "thumbnail": "https://example.com/thumb.jpg",
      "price": "99.00",
      "category": "编程开发",
      "level": "beginner",
      "duration": "20小时",
      "rating": "4.50",
      "enrolled_count": 100,
      "is_published": true,
      "teacher_id": 1,
      "teacher_name": "张老师",
      "teacher_avatar": null,
      "created_at": "2026-03-25T10:00:00.000Z",
      "updated_at": "2026-03-25T10:00:00.000Z"
    }
  ]
}
```

**错误响应**:
- `500 Internal Server Error`: 服务器错误

---

### 2. 获取课程详情
**接口地址**: `GET /api/courses/:id`

**路径参数**:
- `id`: 课程ID

**成功响应 (200)**:
```json
{
  "course": {
    "id": 1,
    "title": "Python入门教程",
    "description": "从零开始学习Python编程",
    "thumbnail": "https://example.com/thumb.jpg",
    "price": "99.00",
    "category": "编程开发",
    "level": "beginner",
    "duration": "20小时",
    "rating": "4.50",
    "enrolled_count": 100,
    "is_published": true,
    "teacher_id": 1,
    "teacher_name": "张老师",
    "teacher_avatar": null,
    "created_at": "2026-03-25T10:00:00.000Z",
    "updated_at": "2026-03-25T10:00:00.000Z",
    "chapters": [
      {
        "id": 1,
        "course_id": 1,
        "title": "第一章：基础语法",
        "order_index": 1,
        "created_at": "2026-03-25T10:00:00.000Z",
        "updated_at": "2026-03-25T10:00:00.000Z",
        "lessons": [
          {
            "id": 1,
            "chapter_id": 1,
            "title": "1.1 变量和数据类型",
            "description": "学习Python的基本数据类型",
            "video_url": "https://example.com/video.mp4",
            "duration": "15:30",
            "order_index": 1,
            "created_at": "2026-03-25T10:00:00.000Z",
            "updated_at": "2026-03-25T10:00:00.000Z"
          }
        ]
      }
    ],
    "materials": [
      {
        "id": 1,
        "course_id": 1,
        "title": "课程讲义.pdf",
        "file_url": "https://example.com/notes.pdf",
        "file_type": "application/pdf",
        "file_size": 1024000,
        "created_at": "2026-03-25T10:00:00.000Z"
      }
    ]
  }
}
```

**错误响应**:
- `404 Not Found`: 课程不存在
- `500 Internal Server Error`: 服务器错误

---

### 3. 创建课程（需要认证）
**接口地址**: `POST /api/courses`

**请求头**:
```
Authorization: Bearer <token>
Content-Type: application/json
```

**请求参数**:
```json
{
  "title": "string (必填)",
  "description": "string (可选)",
  "thumbnail": "string (可选)",
  "price": "number (可选, 默认0)",
  "category": "string (可选, 默认'编程开发')",
  "level": "string (可选, 'beginner'|'intermediate'|'advanced', 默认'beginner')",
  "duration": "string (可选, 默认'0小时')",
  "is_published": "boolean (可选, 默认true)"
}
```

**成功响应 (201)**:
```json
{
  "message": "课程创建成功",
  "course": {
    "id": 1,
    "title": "新创建的课程",
    "description": "课程描述",
    "thumbnail": null,
    "price": "0.00",
    "category": "编程开发",
    "level": "beginner",
    "duration": "0小时",
    "rating": "0.00",
    "enrolled_count": 0,
    "is_published": true,
    "teacher_id": 1,
    "teacher_name": "当前用户",
    "teacher_avatar": null,
    "created_at": "2026-03-25T10:00:00.000Z",
    "updated_at": "2026-03-25T10:00:00.000Z"
  }
}
```

**错误响应**:
- `400 Bad Request`: 缺少必填参数
- `401 Unauthorized`: 未登录或Token无效
- `500 Internal Server Error`: 服务器错误

---

### 4. 更新课程（需要认证）
**接口地址**: `PUT /api/courses/:id`

**路径参数**:
- `id`: 课程ID

**请求头**:
```
Authorization: Bearer <token>
Content-Type: application/json
```

**请求参数**: 至少提供一个要更新的字段
```json
{
  "title": "string (可选)",
  "description": "string (可选)",
  "thumbnail": "string (可选)",
  "price": "number (可选)",
  "category": "string (可选)",
  "level": "string (可选)",
  "duration": "string (可选)",
  "is_published": "boolean (可选)"
}
```

**成功响应 (200)**:
```json
{
  "message": "课程更新成功",
  "course": {
    "id": 1,
    "title": "更新后的课程标题",
    ...
  }
}
```

**错误响应**:
- `400 Bad Request`: 没有提供要更新的字段
- `401 Unauthorized`: 未登录或Token无效
- `404 Not Found`: 课程不存在或无权限修改
- `500 Internal Server Error`: 服务器错误

---

### 5. 删除课程（需要认证）
**接口地址**: `DELETE /api/courses/:id`

**路径参数**:
- `id`: 课程ID

**请求头**:
```
Authorization: Bearer <token>
```

**成功响应 (200)**:
```json
{
  "message": "课程删除成功"
}
```

**错误响应**:
- `401 Unauthorized`: 未登录或Token无效
- `404 Not Found`: 课程不存在或无权限删除
- `500 Internal Server Error`: 服务器错误

---

### 6. 获取教师的课程列表（需要认证）
**接口地址**: `GET /api/courses/teacher/my-courses`

**请求头**:
```
Authorization: Bearer <token>
```

**成功响应 (200)**:
```json
{
  "courses": [
    {
      "id": 1,
      "title": "我的课程",
      "teacher_id": 1,
      ...
    }
  ]
}
```

**错误响应**:
- `401 Unauthorized`: 未登录或Token无效
- `500 Internal Server Error`: 服务器错误

---

## 错误响应格式

所有错误响应遵循以下格式：
```json
{
  "error": "错误描述信息"
}
```

## 认证说明

1. 登录或注册成功后，会获得一个JWT Token
2. 需要认证的接口需要在请求头中携带Token：
   ```
   Authorization: Bearer <token>
   ```
3. Token有效期默认为7天
4. Token过期后需要重新登录

## 测试建议

1. 先使用注册接口创建测试账号
2. 使用登录接口获取Token
3. 使用Token测试需要认证的接口
4. 测试课程的增删改查功能

---

**文档版本**: 1.0  
**最后更新**: 2026-03-25
