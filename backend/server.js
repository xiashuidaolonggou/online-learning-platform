const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const courseRoutes = require('./routes/courses');

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 健康检查
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'Online Learning API is running',
    timestamp: new Date().toISOString()
  });
});

// API路由
app.use('/api/auth', authRoutes);
app.use('/api/courses', courseRoutes);

// 404处理
app.use('*', (req, res) => {
  res.status(404).json({ error: '接口不存在' });
});

// 错误处理中间件
app.use((err, req, res, next) => {
  console.error('服务器错误:', err);
  res.status(500).json({ error: '服务器内部错误' });
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`\n🚀 服务器已启动`);
  console.log(`📍 服务地址: http://localhost:${PORT}`);
  console.log(`🩺 健康检查: http://localhost:${PORT}/health`);
  console.log(`\n📚 可用API:`);
  console.log(`   - POST /api/auth/register - 用户注册`);
  console.log(`   - POST /api/auth/login - 用户登录`);
  console.log(`   - GET /api/auth/me - 获取当前用户`);
  console.log(`   - GET /api/courses - 获取课程列表`);
  console.log(`   - GET /api/courses/:id - 获取课程详情`);
  console.log(`   - POST /api/courses - 创建课程（需认证）`);
  console.log(`   - PUT /api/courses/:id - 更新课程（需认证）`);
  console.log(`   - DELETE /api/courses/:id - 删除课程（需认证）`);
  console.log(`\n`);
});
