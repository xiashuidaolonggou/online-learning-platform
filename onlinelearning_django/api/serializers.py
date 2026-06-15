from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import Course, Chapter, Lesson, Enrollment, Assignment, Submission, Discussion, Certificate, Notification

User = get_user_model()


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'role', 'avatar', 'bio', 'phone', 'created_at']
        read_only_fields = ['id', 'created_at']


class UserRegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=6)
    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'role']
    def create(self, validated_data):
        return User.objects.create_user(**validated_data)


class LessonSerializer(serializers.ModelSerializer):
    class Meta:
        model = Lesson
        fields = '__all__'
        read_only_fields = ['chapter', 'created_at']


class ChapterSerializer(serializers.ModelSerializer):
    lessons = LessonSerializer(many=True, read_only=True)
    class Meta:
        model = Chapter
        fields = '__all__'
        read_only_fields = ['course', 'created_at']


class CourseListSerializer(serializers.ModelSerializer):
    instructor_detail = UserSerializer(source='instructor', read_only=True)
    class Meta:
        model = Course
        fields = ['id', 'title', 'description', 'cover_image', 'category',
                  'difficulty', 'status', 'instructor', 'instructor_detail',
                  'duration', 'price', 'student_count', 'rating', 'created_at']
        read_only_fields = ['instructor', 'student_count', 'rating', 'created_at']


class CourseDetailSerializer(serializers.ModelSerializer):
    instructor_detail = UserSerializer(source='instructor', read_only=True)
    chapters = ChapterSerializer(many=True, read_only=True)
    class Meta:
        model = Course
        fields = '__all__'
        read_only_fields = ['instructor', 'student_count', 'rating', 'created_at', 'updated_at']


class EnrollmentSerializer(serializers.ModelSerializer):
    student_detail = UserSerializer(source='student', read_only=True)
    course_detail = CourseListSerializer(source='course', read_only=True)
    class Meta:
        model = Enrollment
        fields = ['id', 'student', 'course', 'student_detail', 'course_detail',
                  'status', 'progress', 'enrolled_at', 'completed_at']
        read_only_fields = ['student', 'enrolled_at', 'completed_at']


class AssignmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Assignment
        fields = '__all__'
        read_only_fields = ['course', 'created_at']


class SubmissionSerializer(serializers.ModelSerializer):
    student_detail = UserSerializer(source='student', read_only=True)
    assignment_detail = AssignmentSerializer(source='assignment', read_only=True)
    class Meta:
        model = Submission
        fields = ['id', 'student', 'assignment', 'student_detail', 'assignment_detail',
                  'content', 'score', 'feedback', 'status', 'submitted_at', 'graded_at']
        read_only_fields = ['student', 'score', 'feedback', 'graded_at', 'submitted_at']


class DiscussionSerializer(serializers.ModelSerializer):
    user_detail = UserSerializer(source='user', read_only=True)
    replies = serializers.SerializerMethodField()
    class Meta:
        model = Discussion
        fields = ['id', 'course', 'user', 'user_detail', 'title', 'content',
                  'parent', 'replies', 'created_at', 'updated_at']
        read_only_fields = ['course', 'user', 'created_at', 'updated_at']
    def get_replies(self, obj):
        if hasattr(obj, 'replies'):
            return DiscussionSerializer(obj.replies.all(), many=True).data
        return []


class CertificateSerializer(serializers.ModelSerializer):
    student_detail = UserSerializer(source='student', read_only=True)
    course_detail = CourseListSerializer(source='course', read_only=True)
    class Meta:
        model = Certificate
        fields = '__all__'
        read_only_fields = ['issued_at']


class NotificationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Notification
        fields = '__all__'
        read_only_fields = ['created_at']