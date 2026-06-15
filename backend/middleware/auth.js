const { verifyToken } = require('../utils/jwt');
const pool = require('../config/database');

// 认证中间件
const authMiddleware = async (req, res, next) => {
  try {
    // 从请求头获取token
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: '未提供认证令牌' });
    }

    const token = authHeader.substring(7);
    const decoded = verifyToken(token);

    if (!decoded) {
      return res.status(401).json({ error: '无效的认证令牌' });
    }

    // 验证用户是否存在
    const [users] = await pool.execute(
      'SELECT id, username, email, role FROM users WHERE id = ?',
      [decoded.userId]
    );

    if (users.length === 0) {
      return res.status(401).json({ error: '用户不存在' });
    }

    // 将用户信息添加到请求对象
    req.user = users[0];
    next();
  } catch (error) {
    console.error('认证错误:', error);
    res.status(500).json({ error: '认证失败' });
  }
};

module.exports = authMiddleware;
