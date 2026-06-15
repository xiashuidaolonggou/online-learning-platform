const express = require('express');
const pool = require('../config/database');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// 获取所有课程（公开）
router.get('/', async (req, res) => {
  try {
    const { category, level, search } = req.query;
    
    let query = `
      SELECT 
        c.*,
        u.username as teacher_name,
        u.avatar as teacher_avatar
      FROM courses c
      JOIN users u ON c.teacher_id = u.id
      WHERE c.is_published = TRUE
    `;
    
    const params = [];
    
    if (category) {
      query += ' AND c.category = ?';
      params.push(category);
    }
    
    if (level) {
      query += ' AND c.level = ?';
      params.push(level);
    }
    
    if (search) {
      query += ' AND (c.title LIKE ? OR c.description LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }
    
    query += ' ORDER BY c.created_at DESC';
    
    const [courses] = await pool.execute(query, params);
    
    res.json({ courses });
  } catch (error) {
    console.error('获取课程列表错误:', error);
    res.status(500).json({ error: '获取课程列表失败' });
  }
});

// 获取单个课程详情
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    // 获取课程基本信息
    const [courses] = await pool.execute(`
      SELECT 
        c.*,
        u.username as teacher_name,
        u.avatar as teacher_avatar
      FROM courses c
      JOIN users u ON c.teacher_id = u.id
      WHERE c.id = ?
    `, [id]);
    
    if (courses.length === 0) {
      return res.status(404).json({ error: '课程不存在' });
    }
    
    const course = courses[0];
    
    // 获取课程章节
    const [chapters] = await pool.execute(`
      SELECT * FROM chapters 
      WHERE course_id = ? 
      ORDER BY order_index ASC, id ASC
    `, [id]);
    
    // 获取每个章节的课时
    for (const chapter of chapters) {
      const [lessons] = await pool.execute(`
        SELECT * FROM lessons 
        WHERE chapter_id = ? 
        ORDER BY order_index ASC, id ASC
      `, [chapter.id]);
      chapter.lessons = lessons;
    }
    
    // 获取课程资料
    const [materials] = await pool.execute(`
      SELECT * FROM materials 
      WHERE course_id = ? 
      ORDER BY created_at DESC
    `, [id]);
    
    res.json({
      course: {
        ...course,
        chapters,
        materials,
      },
    });
  } catch (error) {
    console.error('获取课程详情错误:', error);
    res.status(500).json({ error: '获取课程详情失败' });
  }
});

// 创建课程（需要认证，仅教师）
router.post('/', authMiddleware, async (req, res) => {
  try {
    const {
      title,
      description,
      thumbnail,
      price,
      category,
      level,
      duration,
      is_published,
    } = req.body;
    
    if (!title) {
      return res.status(400).json({ error: '课程标题为必填项' });
    }
    
    const [result] = await pool.execute(`
      INSERT INTO courses (
        title, description, thumbnail, price, category, level, 
        duration, is_published, teacher_id
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      title,
      description || '',
      thumbnail || null,
      price || 0,
      category || '编程开发',
      level || 'beginner',
      duration || '0小时',
      is_published !== undefined ? is_published : true,
      req.user.id,
    ]);
    
    const courseId = result.insertId;
    
    // 获取新创建的课程
    const [newCourses] = await pool.execute(`
      SELECT 
        c.*,
        u.username as teacher_name,
        u.avatar as teacher_avatar
      FROM courses c
      JOIN users u ON c.teacher_id = u.id
      WHERE c.id = ?
    `, [courseId]);
    
    res.status(201).json({
      message: '课程创建成功',
      course: newCourses[0],
    });
  } catch (error) {
    console.error('创建课程错误:', error);
    res.status(500).json({ error: '创建课程失败' });
  }
});

// 更新课程（需要认证，仅课程创建者）
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const {
      title,
      description,
      thumbnail,
      price,
      category,
      level,
      duration,
      is_published,
    } = req.body;
    
    // 检查课程是否存在且属于当前用户
    const [courses] = await pool.execute(
      'SELECT * FROM courses WHERE id = ? AND teacher_id = ?',
      [id, req.user.id]
    );
    
    if (courses.length === 0) {
      return res.status(404).json({ error: '课程不存在或无权限修改' });
    }
    
    // 构建更新语句
    const updateFields = [];
    const updateValues = [];
    
    if (title !== undefined) {
      updateFields.push('title = ?');
      updateValues.push(title);
    }
    if (description !== undefined) {
      updateFields.push('description = ?');
      updateValues.push(description);
    }
    if (thumbnail !== undefined) {
      updateFields.push('thumbnail = ?');
      updateValues.push(thumbnail);
    }
    if (price !== undefined) {
      updateFields.push('price = ?');
      updateValues.push(price);
    }
    if (category !== undefined) {
      updateFields.push('category = ?');
      updateValues.push(category);
    }
    if (level !== undefined) {
      updateFields.push('level = ?');
      updateValues.push(level);
    }
    if (duration !== undefined) {
      updateFields.push('duration = ?');
      updateValues.push(duration);
    }
    if (is_published !== undefined) {
      updateFields.push('is_published = ?');
      updateValues.push(is_published);
    }
    
    if (updateFields.length === 0) {
      return res.status(400).json({ error: '没有提供要更新的字段' });
    }
    
    updateValues.push(id);
    
    await pool.execute(
      `UPDATE courses SET ${updateFields.join(', ')} WHERE id = ?`,
      updateValues
    );
    
    // 获取更新后的课程
    const [updatedCourses] = await pool.execute(`
      SELECT 
        c.*,
        u.username as teacher_name,
        u.avatar as teacher_avatar
      FROM courses c
      JOIN users u ON c.teacher_id = u.id
      WHERE c.id = ?
    `, [id]);
    
    res.json({
      message: '课程更新成功',
      course: updatedCourses[0],
    });
  } catch (error) {
    console.error('更新课程错误:', error);
    res.status(500).json({ error: '更新课程失败' });
  }
});

// 删除课程（需要认证，仅课程创建者）
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    
    // 检查课程是否存在且属于当前用户
    const [courses] = await pool.execute(
      'SELECT * FROM courses WHERE id = ? AND teacher_id = ?',
      [id, req.user.id]
    );
    
    if (courses.length === 0) {
      return res.status(404).json({ error: '课程不存在或无权限删除' });
    }
    
    // 删除课程（会级联删除相关的章节、课时等）
    await pool.execute('DELETE FROM courses WHERE id = ?', [id]);
    
    res.json({ message: '课程删除成功' });
  } catch (error) {
    console.error('删除课程错误:', error);
    res.status(500).json({ error: '删除课程失败' });
  }
});

// 获取教师的课程列表
router.get('/teacher/my-courses', authMiddleware, async (req, res) => {
  try {
    const [courses] = await pool.execute(`
      SELECT * FROM courses 
      WHERE teacher_id = ? 
      ORDER BY created_at DESC
    `, [req.user.id]);
    
    res.json({ courses });
  } catch (error) {
    console.error('获取教师课程错误:', error);
    res.status(500).json({ error: '获取课程列表失败' });
  }
});

module.exports = router;
