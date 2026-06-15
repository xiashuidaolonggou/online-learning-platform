from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from . import views

urlpatterns = [
    # 认证相关
    path('auth/register/', views.register, name='register'),
    path('auth/login/', views.login, name='login'),
    path('auth/me/', views.get_current_user, name='get_current_user'),
    path('auth/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    
    # 课程相关
    path('courses/', views.CourseListView.as_view(), name='course_list'),
    path('courses/<int:pk>/', views.CourseDetailView.as_view(), name='course_detail'),
    path('courses/my/', views.MyCoursesView.as_view(), name='my_courses'),
    
    # 章节相关
    path('courses/<int:course_id>/chapters/', views.ChapterListCreateView.as_view(), name='chapter_list'),
    path('chapters/<int:pk>/', views.ChapterDetailView.as_view(), name='chapter_detail'),
    
    # 课时相关
    path('chapters/<int:chapter_id>/lessons/', views.LessonListCreateView.as_view(), name='lesson_list'),
    path('lessons/<int:pk>/', views.LessonDetailView.as_view(), name='lesson_detail'),
    
    # 报名相关
    path('enrollments/', views.EnrollmentListCreateView.as_view(), name='enrollment_list'),
    path('enrollments/<int:pk>/', views.EnrollmentDetailView.as_view(), name='enrollment_detail'),
    
    # 作业相关
    path('courses/<int:course_id>/assignments/', views.AssignmentListCreateView.as_view(), name='assignment_list'),
    path('assignments/<int:pk>/', views.AssignmentDetailView.as_view(), name='assignment_detail'),
    
    # 作业提交相关
    path('submissions/', views.SubmissionListCreateView.as_view(), name='submission_list'),
    path('submissions/<int:pk>/', views.SubmissionDetailView.as_view(), name='submission_detail'),
    
    # 讨论区相关
    path('courses/<int:course_id>/discussions/', views.DiscussionListCreateView.as_view(), name='discussion_list'),
    path('discussions/<int:pk>/', views.DiscussionDetailView.as_view(), name='discussion_detail'),
    
    # 通知相关
    path('notifications/', views.NotificationListView.as_view(), name='notification_list'),
    path('notifications/<int:pk>/', views.NotificationDetailView.as_view(), name='notification_detail'),
    
    # 统计数据
    # 证书相关
    path('certificates/', views.CertificateListView.as_view(), name='certificate_list'),
    path('certificates/<int:pk>/', views.CertificateDetailView.as_view(), name='certificate_detail'),

    path('stats/', views.get_stats, name='get_stats'),
]
