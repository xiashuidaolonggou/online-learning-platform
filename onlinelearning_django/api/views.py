from rest_framework import generics, status, filters
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import get_user_model
from django.db.models import Q
from .models import Course, Chapter, Lesson, Enrollment, Assignment, Submission, Discussion, Certificate, Notification
from .serializers import (
    UserSerializer, UserRegisterSerializer, CourseListSerializer, CourseDetailSerializer,
    ChapterSerializer, LessonSerializer, EnrollmentSerializer, AssignmentSerializer,
    SubmissionSerializer, DiscussionSerializer, CertificateSerializer, NotificationSerializer
)

User = get_user_model()


# ==================== 认证相关API ====================

@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):
    """用户注册"""
    serializer = UserRegisterSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        refresh = RefreshToken.for_user(user)
        return Response({
            'message': '注册成功',
            'token': str(refresh.access_token),
            'refresh': str(refresh),
            'user': UserSerializer(user).data
        }, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
@permission_classes([AllowAny])
def login(request):
    """用户登录"""
    username = request.data.get('username')
    password = request.data.get('password')
    
    if not username or not password:
        return Response({'error': '请提供用户名和密码'}, status=status.HTTP_400_BAD_REQUEST)
    
    try:
        user = User.objects.get(Q(username=username) | Q(email=username))
    except User.DoesNotExist:
        return Response({'error': '用户名或密码错误'}, status=status.HTTP_401_UNAUTHORIZED)
    
    if not user.check_password(password):
        return Response({'error': '用户名或密码错误'}, status=status.HTTP_401_UNAUTHORIZED)
    
    refresh = RefreshToken.for_user(user)
    return Response({
        'message': '登录成功',
        'token': str(refresh.access_token),
        'refresh': str(refresh),
        'user': UserSerializer(user).data
    })


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_current_user(request):
    """获取当前用户信息"""
    return Response({'user': UserSerializer(request.user).data})


# ==================== 课程相关API ====================

class CourseListView(generics.ListCreateAPIView):
    """课程列表/创建"""
    queryset = Course.objects.filter(status='published')
    serializer_class = CourseListSerializer
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['title', 'description', 'category']
    ordering_fields = ['created_at', 'price', 'rating', 'student_count']
    
    def get_permissions(self):
        if self.request.method == 'POST':
            return [IsAuthenticated()]
        return [AllowAny()]
    
    def perform_create(self, serializer):
        serializer.save(instructor=self.request.user)


class CourseDetailView(generics.RetrieveUpdateDestroyAPIView):
    """课程详情/更新/删除"""
    queryset = Course.objects.all()
    serializer_class = CourseDetailSerializer
    
    def get_permissions(self):
        if self.request.method == 'GET':
            return [AllowAny()]
        return [IsAuthenticated()]


class MyCoursesView(generics.ListAPIView):
    """我的课程（教师）"""
    serializer_class = CourseListSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        return Course.objects.filter(instructor=self.request.user)


# ==================== 章节相关API ====================

class ChapterListCreateView(generics.ListCreateAPIView):
    """章节列表/创建"""
    serializer_class = ChapterSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        course_id = self.kwargs.get('course_id')
        return Chapter.objects.filter(course_id=course_id)
    
    def perform_create(self, serializer):
        course_id = self.kwargs.get('course_id')
        serializer.save(course_id=course_id)


class ChapterDetailView(generics.RetrieveUpdateDestroyAPIView):
    """章节详情/更新/删除"""
    queryset = Chapter.objects.all()
    serializer_class = ChapterSerializer
    permission_classes = [IsAuthenticated]


# ==================== 课时相关API ====================

class LessonListCreateView(generics.ListCreateAPIView):
    """课时列表/创建"""
    serializer_class = LessonSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        chapter_id = self.kwargs.get('chapter_id')
        return Lesson.objects.filter(chapter_id=chapter_id)
    
    def perform_create(self, serializer):
        chapter_id = self.kwargs.get('chapter_id')
        serializer.save(chapter_id=chapter_id)


class LessonDetailView(generics.RetrieveUpdateDestroyAPIView):
    """课时详情/更新/删除"""
    queryset = Lesson.objects.all()
    serializer_class = LessonSerializer
    permission_classes = [IsAuthenticated]


# ==================== 报名相关API ====================

class EnrollmentListCreateView(generics.ListCreateAPIView):
    """报名列表/创建"""
    serializer_class = EnrollmentSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        return Enrollment.objects.filter(student=self.request.user)
    
    def perform_create(self, serializer):
        serializer.save(student=self.request.user)


class EnrollmentDetailView(generics.RetrieveUpdateDestroyAPIView):
    """报名详情/更新/删除"""
    queryset = Enrollment.objects.all()
    serializer_class = EnrollmentSerializer
    permission_classes = [IsAuthenticated]


# ==================== 作业相关API ====================

class AssignmentListCreateView(generics.ListCreateAPIView):
    """作业列表/创建"""
    serializer_class = AssignmentSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        course_id = self.kwargs.get('course_id')
        return Assignment.objects.filter(course_id=course_id)
    
    def perform_create(self, serializer):
        course_id = self.kwargs.get('course_id')
        serializer.save(course_id=course_id)


class AssignmentDetailView(generics.RetrieveUpdateDestroyAPIView):
    """作业详情/更新/删除"""
    queryset = Assignment.objects.all()
    serializer_class = AssignmentSerializer
    permission_classes = [IsAuthenticated]


# ==================== 作业提交相关API ====================

class SubmissionListCreateView(generics.ListCreateAPIView):
    """提交列表/创建"""
    serializer_class = SubmissionSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        return Submission.objects.filter(student=self.request.user)
    
    def perform_create(self, serializer):
        serializer.save(student=self.request.user)


class SubmissionDetailView(generics.RetrieveUpdateDestroyAPIView):
    """提交详情/更新/删除"""
    queryset = Submission.objects.all()
    serializer_class = SubmissionSerializer
    permission_classes = [IsAuthenticated]


# ==================== 讨论区相关API ====================

class DiscussionListCreateView(generics.ListCreateAPIView):
    """讨论列表/创建"""
    serializer_class = DiscussionSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        course_id = self.kwargs.get('course_id')
        return Discussion.objects.filter(course_id=course_id, parent=None)
    
    def perform_create(self, serializer):
        course_id = self.kwargs.get('course_id')
        serializer.save(course_id=course_id, user=self.request.user)


class DiscussionDetailView(generics.RetrieveUpdateDestroyAPIView):
    """讨论详情/更新/删除"""
    queryset = Discussion.objects.all()
    serializer_class = DiscussionSerializer
    permission_classes = [IsAuthenticated]


# ==================== 通知相关API ====================

class NotificationListView(generics.ListAPIView):
    """通知列表"""
    serializer_class = NotificationSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        return Notification.objects.filter(user=self.request.user)


class NotificationDetailView(generics.RetrieveUpdateDestroyAPIView):
    """通知详情/更新/删除"""
    queryset = Notification.objects.all()
    serializer_class = NotificationSerializer
    permission_classes = [IsAuthenticated]


# ==================== 统计数据API ====================

# ==================== 证书相关API ====================
class CertificateListView(generics.ListAPIView):
    """证书列表"""
    serializer_class = CertificateSerializer
    permission_classes = [AllowAny]
    queryset = Certificate.objects.all()
    filter_backends = [filters.OrderingFilter]
    ordering_fields = ['issued_at']


class CertificateDetailView(generics.RetrieveAPIView):
    """证书详情"""
    queryset = Certificate.objects.all()
    serializer_class = CertificateSerializer
    permission_classes = [AllowAny]

def get_stats(request):
    """获取统计数据"""
    user = request.user
    
    if user.role == 'teacher':
        # 教师统计
        my_courses = Course.objects.filter(instructor=user)
        total_students = Enrollment.objects.filter(course__in=my_courses).count()
        return Response({
            'my_courses_count': my_courses.count(),
            'total_students': total_students,
            'role': 'teacher'
        })
    else:
        # 学生统计
        my_enrollments = Enrollment.objects.filter(student=user)
        completed = my_enrollments.filter(status='completed').count()
        in_progress = my_enrollments.filter(status='active').count()
        return Response({
            'total_courses': my_enrollments.count(),
            'completed_courses': completed,
            'in_progress_courses': in_progress,
            'role': 'student'
        })
