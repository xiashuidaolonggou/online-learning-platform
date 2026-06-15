from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    """自定义用户模型"""
    ROLE_CHOICES = [
        ('student', '学生'),
        ('teacher', '教师'),
        ('admin', '管理员'),
    ]
    
    role = models.CharField('角色', max_length=20, choices=ROLE_CHOICES, default='student')
    avatar = models.URLField('头像', blank=True, null=True)
    bio = models.TextField('个人简介', blank=True, null=True)
    phone = models.CharField('手机号', max_length=20, blank=True, null=True)
    created_at = models.DateTimeField('创建时间', auto_now_add=True)
    updated_at = models.DateTimeField('更新时间', auto_now=True)
    
    class Meta:
        db_table = 'users'
        verbose_name = '用户'
        verbose_name_plural = '用户'
    
    def __str__(self):
        return self.username


class Course(models.Model):
    """课程模型"""
    STATUS_CHOICES = [
        ('draft', '草稿'),
        ('published', '已发布'),
        ('archived', '已归档'),
    ]
    
    DIFFICULTY_CHOICES = [
        ('beginner', '初级'),
        ('intermediate', '中级'),
        ('advanced', '高级'),
    ]
    
    title = models.CharField('课程标题', max_length=200)
    description = models.TextField('课程描述')
    cover_image = models.URLField('封面图片', blank=True, null=True)
    category = models.CharField('分类', max_length=100)
    difficulty = models.CharField('难度', max_length=20, choices=DIFFICULTY_CHOICES, default='beginner')
    status = models.CharField('状态', max_length=20, choices=STATUS_CHOICES, default='published')
    instructor = models.ForeignKey(User, on_delete=models.CASCADE, related_name='courses', verbose_name='讲师')
    duration = models.IntegerField('总时长(分钟)', default=0)
    price = models.DecimalField('价格', max_digits=10, decimal_places=2, default=0.00)
    student_count = models.IntegerField('学生数', default=0)
    rating = models.DecimalField('评分', max_digits=3, decimal_places=2, default=5.00)
    created_at = models.DateTimeField('创建时间', auto_now_add=True)
    updated_at = models.DateTimeField('更新时间', auto_now=True)
    
    class Meta:
        db_table = 'courses'
        verbose_name = '课程'
        verbose_name_plural = '课程'
        ordering = ['-created_at']
    
    def __str__(self):
        return self.title


class Chapter(models.Model):
    """章节模型"""
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='chapters', verbose_name='课程')
    title = models.CharField('章节标题', max_length=200)
    description = models.TextField('章节描述', blank=True, null=True)
    order_num = models.IntegerField('排序', default=0)
    created_at = models.DateTimeField('创建时间', auto_now_add=True)
    
    class Meta:
        db_table = 'chapters'
        verbose_name = '章节'
        verbose_name_plural = '章节'
        ordering = ['order_num']
    
    def __str__(self):
        return f"{self.course.title} - {self.title}"


class Lesson(models.Model):
    """课时模型"""
    TYPE_CHOICES = [
        ('video', '视频'),
        ('document', '文档'),
        ('quiz', '测验'),
    ]
    
    chapter = models.ForeignKey(Chapter, on_delete=models.CASCADE, related_name='lessons', verbose_name='章节')
    title = models.CharField('课时标题', max_length=200)
    content = models.TextField('内容', blank=True, null=True)
    video_url = models.URLField('视频URL', blank=True, null=True)
    duration = models.IntegerField('时长(分钟)', default=0)
    lesson_type = models.CharField('类型', max_length=20, choices=TYPE_CHOICES, default='video')
    order_num = models.IntegerField('排序', default=0)
    created_at = models.DateTimeField('创建时间', auto_now_add=True)
    
    class Meta:
        db_table = 'lessons'
        verbose_name = '课时'
        verbose_name_plural = '课时'
        ordering = ['order_num']
    
    def __str__(self):
        return self.title


class Enrollment(models.Model):
    """报名表"""
    STATUS_CHOICES = [
        ('active', '进行中'),
        ('completed', '已完成'),
        ('dropped', '已退出'),
    ]
    
    student = models.ForeignKey(User, on_delete=models.CASCADE, related_name='enrollments', verbose_name='学生')
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='enrollments', verbose_name='课程')
    status = models.CharField('状态', max_length=20, choices=STATUS_CHOICES, default='active')
    progress = models.IntegerField('进度(%)', default=0)
    enrolled_at = models.DateTimeField('报名时间', auto_now_add=True)
    completed_at = models.DateTimeField('完成时间', blank=True, null=True)
    
    class Meta:
        db_table = 'enrollments'
        verbose_name = '报名记录'
        verbose_name_plural = '报名记录'
        unique_together = ['student', 'course']
    
    def __str__(self):
        return f"{self.student.username} - {self.course.title}"


class Assignment(models.Model):
    """作业模型"""
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='assignments', verbose_name='课程')
    title = models.CharField('作业标题', max_length=200)
    description = models.TextField('作业描述')
    deadline = models.DateTimeField('截止时间')
    total_score = models.IntegerField('总分', default=100)
    created_at = models.DateTimeField('创建时间', auto_now_add=True)
    
    class Meta:
        db_table = 'assignments'
        verbose_name = '作业'
        verbose_name_plural = '作业'
        ordering = ['-created_at']
    
    def __str__(self):
        return self.title


class Submission(models.Model):
    """作业提交"""
    STATUS_CHOICES = [
        ('submitted', '已提交'),
        ('graded', '已评分'),
        ('late', '逾期'),
    ]
    
    assignment = models.ForeignKey(Assignment, on_delete=models.CASCADE, related_name='submissions', verbose_name='作业')
    student = models.ForeignKey(User, on_delete=models.CASCADE, related_name='submissions', verbose_name='学生')
    content = models.TextField('提交内容')
    score = models.IntegerField('得分', blank=True, null=True)
    feedback = models.TextField('教师反馈', blank=True, null=True)
    status = models.CharField('状态', max_length=20, choices=STATUS_CHOICES, default='submitted')
    submitted_at = models.DateTimeField('提交时间', auto_now_add=True)
    graded_at = models.DateTimeField('评分时间', blank=True, null=True)
    
    class Meta:
        db_table = 'submissions'
        verbose_name = '作业提交'
        verbose_name_plural = '作业提交'
        ordering = ['-submitted_at']
    
    def __str__(self):
        return f"{self.student.username} - {self.assignment.title}"


class Discussion(models.Model):
    """讨论区"""
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='discussions', verbose_name='课程')
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='discussions', verbose_name='用户')
    title = models.CharField('标题', max_length=200)
    content = models.TextField('内容')
    parent = models.ForeignKey('self', on_delete=models.CASCADE, null=True, blank=True, related_name='replies', verbose_name='父评论')
    created_at = models.DateTimeField('创建时间', auto_now_add=True)
    updated_at = models.DateTimeField('更新时间', auto_now=True)
    
    class Meta:
        db_table = 'discussions'
        verbose_name = '讨论'
        verbose_name_plural = '讨论'
        ordering = ['-created_at']
    
    def __str__(self):
        return self.title


class Certificate(models.Model):
    """证书"""
    student = models.ForeignKey(User, on_delete=models.CASCADE, related_name='certificates', verbose_name='学生')
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='certificates', verbose_name='课程')
    certificate_number = models.CharField('证书编号', max_length=100, unique=True)
    issued_at = models.DateTimeField('颁发时间', auto_now_add=True)
    
    class Meta:
        db_table = 'certificates'
        verbose_name = '证书'
        verbose_name_plural = '证书'
    
    def __str__(self):
        return f"{self.student.username} - {self.course.title}"


class Notification(models.Model):
    """通知"""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='notifications', verbose_name='用户')
    title = models.CharField('标题', max_length=200)
    message = models.TextField('内容')
    is_read = models.BooleanField('已读', default=False)
    created_at = models.DateTimeField('创建时间', auto_now_add=True)
    
    class Meta:
        db_table = 'notifications'
        verbose_name = '通知'
        verbose_name_plural = '通知'
        ordering = ['-created_at']
    
    def __str__(self):
        return self.title
