from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User, Course, Chapter, Lesson, Enrollment, Assignment, Submission, Discussion, Certificate, Notification


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    list_display = ['id', 'username', 'email', 'role', 'is_staff', 'created_at']
    list_filter = ['role', 'is_staff', 'is_active']
    search_fields = ['username', 'email']
    ordering = ['-created_at']
    
    fieldsets = BaseUserAdmin.fieldsets + (
        ('额外信息', {'fields': ('role', 'avatar', 'bio', 'phone')}),
    )


@admin.register(Course)
class CourseAdmin(admin.ModelAdmin):
    list_display = ['id', 'title', 'instructor', 'category', 'status', 'price', 'student_count', 'created_at']
    list_filter = ['status', 'category', 'difficulty']
    search_fields = ['title', 'description']
    ordering = ['-created_at']


@admin.register(Chapter)
class ChapterAdmin(admin.ModelAdmin):
    list_display = ['id', 'title', 'course', 'order_num']
    list_filter = ['course']
    ordering = ['order_num']


@admin.register(Lesson)
class LessonAdmin(admin.ModelAdmin):
    list_display = ['id', 'title', 'chapter', 'lesson_type', 'duration', 'order_num']
    list_filter = ['lesson_type']
    ordering = ['order_num']


@admin.register(Enrollment)
class EnrollmentAdmin(admin.ModelAdmin):
    list_display = ['id', 'student', 'course', 'status', 'progress', 'enrolled_at']
    list_filter = ['status']
    search_fields = ['student__username', 'course__title']


@admin.register(Assignment)
class AssignmentAdmin(admin.ModelAdmin):
    list_display = ['id', 'title', 'course', 'deadline', 'total_score']
    search_fields = ['title']


@admin.register(Submission)
class SubmissionAdmin(admin.ModelAdmin):
    list_display = ['id', 'student', 'assignment', 'score', 'status', 'submitted_at']
    list_filter = ['status']


@admin.register(Discussion)
class DiscussionAdmin(admin.ModelAdmin):
    list_display = ['id', 'title', 'user', 'course', 'created_at']
    search_fields = ['title', 'content']


@admin.register(Certificate)
class CertificateAdmin(admin.ModelAdmin):
    list_display = ['id', 'student', 'course', 'certificate_number', 'issued_at']
    search_fields = ['certificate_number']


@admin.register(Notification)
class NotificationAdmin(admin.ModelAdmin):
    list_display = ['id', 'user', 'title', 'is_read', 'created_at']
    list_filter = ['is_read']
