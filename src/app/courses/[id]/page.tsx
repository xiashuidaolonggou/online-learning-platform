'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Calendar, Clock, Users, Star, CheckCircle, PlayCircle, FileText, MessageSquare, Award, Sparkles, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { useApp } from '@/context/AppContext';
import { getCourseById, getLessonsByCourseId, getAssignmentsByCourseId, getDiscussionsByCourseId } from '@/lib/mockData';
import { CourseMaterial } from '@/types';
import Link from 'next/link';

// 定义一个简化的课时接口
interface SimpleLesson {
  id: string;
  title: string;
  description?: string;
  duration: string;
  videoUrl?: string;
  materials: CourseMaterial[];
  isCompleted?: boolean;
}

export default function CourseDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user, isEnrolled, enrollCourse, getEnrollment, courses } = useApp();
  const courseId = params.id as string;
  // 先从AppContext的courses中查找，找不到再用mockData
  const course = courses.find(c => c.id === courseId) || getCourseById(courseId);
  const mockLessons = getLessonsByCourseId(courseId);
  const assignments = getAssignmentsByCourseId(courseId);
  const discussions = getDiscussionsByCourseId(courseId);
  const enrollment = getEnrollment(courseId);
  const [isEnrolling, setIsEnrolling] = useState(false);

  // 从课程的chapters字段提取所有课时
  const extractLessonsFromCourse = (): SimpleLesson[] => {
    const lessons: SimpleLesson[] = [];
    
    // 首先尝试从课程的chapters字段读取
    if (course?.chapters && course.chapters.length > 0) {
      course.chapters.forEach((chapter) => {
        if (chapter.lessons && chapter.lessons.length > 0) {
          chapter.lessons.forEach((lesson) => {
            lessons.push({
              id: lesson.id,
              title: lesson.title,
              description: lesson.description,
              duration: lesson.duration || '10分钟',
              videoUrl: lesson.videoUrl,
              materials: lesson.materials || [],
              isCompleted: false,
            });
          });
        }
      });
    }
    
    // 如果chapters没有数据，使用mockData
    if (lessons.length === 0 && mockLessons.length > 0) {
      mockLessons.forEach((lesson) => {
        lessons.push({
          id: lesson.id,
          title: lesson.title,
          description: lesson.description,
          duration: lesson.duration,
          videoUrl: lesson.videoUrl,
          materials: lesson.materials || [],
          isCompleted: lesson.isCompleted,
        });
      });
    }
    
    return lessons;
  };
  
  const allLessons = extractLessonsFromCourse();

  if (!course) {
    return (
      <div className="text-center py-16">
        <div className="w-20 h-20 bg-gradient-to-br from-oklch-0.7-0.2-25/20 to-oklch-0.6-0.18-280/20 rounded-3xl flex items-center justify-center mx-auto mb-6">
          <Zap className="h-10 w-10 text-oklch-0.6-0.1-270" />
        </div>
        <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-oklch-0.85-0.15-200 to-oklch-0.75-0.18-280 bg-clip-text text-transparent">
          课程不存在
        </h2>
        <p className="text-oklch-0.6-0.1-270 mb-6">抱歉，找不到您要查看的课程</p>
        <Link href="/courses">
          <Button variant="ghost" className="text-oklch-0.85-0.15-200 hover:text-oklch-0.9-0.25-150 hover:bg-oklch-0.25-0.05-270/50">
            返回课程列表
          </Button>
        </Link>
      </div>
    );
  }

  const handleEnroll = async () => {
    if (!user) {
      router.push('/login');
      return;
    }
    setIsEnrolling(true);
    // 模拟API调用
    setTimeout(() => {
      enrollCourse(courseId);
      setIsEnrolling(false);
      router.push(`/courses/${courseId}/learn`);
    }, 1000);
  };

  const levelLabels = {
    beginner: '入门',
    intermediate: '中级',
    advanced: '高级',
  };

  const completedLessons = allLessons.filter(l => l.isCompleted).length;
  const totalLessons = allLessons.length;
  const progress = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  return (
    <div className="space-y-8">
      {/* Course Header */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center space-x-2">
            <Badge variant="secondary" className="bg-oklch-0.75-0.25-150/20 text-oklch-0.9-0.25-150 border-oklch-0.5-0.15-150/30">
              {course.category}
            </Badge>
            <Badge className="bg-oklch-0.85-0.2-200/20 text-oklch-0.95-0.25-150 border-oklch-0.6-0.2-200/30">
              {levelLabels[course.level]}
            </Badge>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-oklch-0.95-0.25-150 to-oklch-0.85-0.2-200 bg-clip-text text-transparent">
            {course.title}
          </h1>
          <p className="text-lg text-oklch-0.65-0.1-270">{course.description}</p>
          
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Avatar className="h-10 w-10 ring-2 ring-oklch-0.5-0.15-150/30">
                <AvatarImage src={course.teacher.avatar} />
                <AvatarFallback className="bg-gradient-to-r from-oklch-0.75-0.25-150 to-oklch-0.65-0.2-280 text-oklch-0.145-0-0">
                  {course.teacher.name[0]}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium text-oklch-0.9-0.2-150">{course.teacher.name}</p>
                <p className="text-sm text-oklch-0.6-0.1-270">课程讲师</p>
              </div>
            </div>
            <div className="flex items-center space-x-1">
              <Star className="h-5 w-5 text-oklch-0.85-0.25-100" />
              <span className="font-medium text-oklch-0.9-0.2-150">{course.rating}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="h-5 w-5 text-oklch-0.6-0.1-270" />
              <span className="text-oklch-0.65-0.1-270">{course.enrolledCount}人</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <Card className="glass-card border-0 sticky top-24">
            <div className="relative">
              <img
                src={course.thumbnail}
                alt={course.title}
                className="w-full h-48 object-cover rounded-t-xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-oklch-0.145-0-0/60 to-transparent"></div>
              {isEnrolled(courseId) && (
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center justify-between text-oklch-0.145-0-0 mb-2 text-sm">
                    <span className="font-medium">学习进度</span>
                    <span>{progress}%</span>
                  </div>
                  <Progress value={progress} className="h-2 bg-oklch-0.145-0-0/30" />
                </div>
              )}
            </div>
            <CardContent className="p-6 space-y-4">
              <div className="flex items-baseline justify-between">
                <div className="flex items-baseline space-x-2">
                  {course.price > 0 ? (
                    <span className="text-3xl font-bold bg-gradient-to-r from-oklch-0.95-0.25-150 to-oklch-0.85-0.2-200 bg-clip-text text-transparent">
                      ¥{course.price}
                    </span>
                  ) : (
                    <span className="text-3xl font-bold bg-gradient-to-r from-oklch-0.85-0.2-200 to-oklch-0.75-0.18-280 bg-clip-text text-transparent">
                      免费
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center text-oklch-0.65-0.1-270">
                  <Clock className="h-4 w-4 mr-2 text-oklch-0.7-0.15-280" />
                  {course.duration}
                </div>
                <div className="flex items-center text-oklch-0.65-0.1-270">
                  <FileText className="h-4 w-4 mr-2 text-oklch-0.7-0.15-280" />
                  {totalLessons}节课程
                </div>
                <div className="flex items-center text-oklch-0.65-0.1-270">
                  <CheckCircle className="h-4 w-4 mr-2 text-oklch-0.85-0.2-200" />
                  完成即发证书
                </div>
              </div>

              {isEnrolled(courseId) ? (
                <div className="space-y-3">
                  <Link href={`/courses/${courseId}/learn`} className="w-full">
                    <Button className="w-full gradient-btn text-oklch-0.145-0-0">
                      <PlayCircle className="h-4 w-4 mr-2" />
                      继续学习
                    </Button>
                  </Link>
                </div>
              ) : (
                <Button 
                  className="w-full gradient-btn text-oklch-0.145-0-0"
                  onClick={handleEnroll}
                  disabled={isEnrolling}
                >
                  {isEnrolling ? (
                    <span className="flex items-center">
                      <div className="w-5 h-5 border-2 border-oklch-0.145-0-0 border-t-transparent rounded-full animate-spin mr-2"></div>
                      报名中...
                    </span>
                  ) : (
                    '立即报名'
                  )}
                </Button>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Course Tabs */}
      <Tabs defaultValue="lessons" className="w-full">
        <TabsList className="bg-oklch-0.23-0.04-270/80 border border-oklch-0.32-0.08-270/50">
          <TabsTrigger value="lessons" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-oklch-0.75-0.25-150/20 data-[state=active]:to-oklch-0.65-0.2-280/20 data-[state=active]:text-oklch-0.95-0.25-150">
            课程大纲
          </TabsTrigger>
          <TabsTrigger value="assignments" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-oklch-0.75-0.25-150/20 data-[state=active]:to-oklch-0.65-0.2-280/20 data-[state=active]:text-oklch-0.95-0.25-150">
            作业考试
          </TabsTrigger>
          <TabsTrigger value="discussions" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-oklch-0.75-0.25-150/20 data-[state=active]:to-oklch-0.65-0.2-280/20 data-[state=active]:text-oklch-0.95-0.25-150">
            讨论区
          </TabsTrigger>
        </TabsList>

        <TabsContent value="lessons" className="space-y-4 mt-6">
          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="text-xl text-oklch-0.95-0.25-150">课程章节</CardTitle>
              <CardDescription className="text-oklch-0.6-0.1-270">
                共 {totalLessons} 节课程，预计学习时长 {course.duration}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {totalLessons === 0 ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <FileText className="h-8 w-8 text-yellow-400" />
                  </div>
                  <p className="text-yellow-300 mb-2">课程内容尚未添加</p>
                  <p className="text-sm text-oklch-0.5-0.1-270">请等待教师添加课程内容</p>
                </div>
              ) : (
                allLessons.map((lesson, index) => (
                  <div key={lesson.id} className="flex items-center space-x-4 p-4 rounded-xl hover:bg-oklch-0.23-0.04-270/60 transition-colors group">
                    <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-oklch-0.75-0.25-150/20 to-oklch-0.65-0.2-280/20 rounded-xl flex items-center justify-center">
                      {lesson.isCompleted ? (
                        <CheckCircle className="h-5 w-5 text-oklch-0.85-0.2-200" />
                      ) : (
                        <PlayCircle className="h-5 w-5 text-oklch-0.7-0.15-280 group-hover:text-oklch-0.9-0.25-150 transition-colors" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className={`font-medium truncate ${lesson.isCompleted ? 'text-oklch-0.6-0.1-270' : 'text-oklch-0.9-0.2-150'}`}>
                          {index + 1}. {lesson.title}
                        </h4>
                        <span className="text-sm text-oklch-0.6-0.1-270 flex-shrink-0 ml-4">
                          {lesson.duration}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="assignments" className="space-y-4 mt-6">
          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="text-xl text-oklch-0.95-0.25-150">作业与考试</CardTitle>
              <CardDescription className="text-oklch-0.6-0.1-270">
                完成作业和考试，检验学习成果
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {assignments.map((assignment) => (
                <div key={assignment.id} className="p-4 rounded-xl border border-oklch-0.32-0.08-270/50 hover:border-oklch-0.5-0.15-150/50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <h4 className="font-medium text-oklch-0.9-0.2-150">{assignment.title}</h4>
                      <p className="text-sm text-oklch-0.6-0.1-270">{assignment.description}</p>
                      <div className="flex items-center space-x-4 text-xs text-oklch-0.55-0.1-270">
                        <div className="flex items-center">
                          <Calendar className="h-3 w-3 mr-1" />
                          截止：{assignment.dueDate}
                        </div>
                        <div className="flex items-center">
                          <Award className="h-3 w-3 mr-1" />
                          {assignment.totalPoints}分
                        </div>
                      </div>
                    </div>
                    <Badge variant="secondary" className="bg-oklch-0.7-0.2-25/20 text-oklch-0.8-0.2-25 border-oklch-0.5-0.15-25/30">
                      待完成
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="discussions" className="space-y-4 mt-6">
          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="text-xl text-oklch-0.95-0.25-150">课程讨论</CardTitle>
              <CardDescription className="text-oklch-0.6-0.1-270">
                与老师和同学交流学习心得
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {discussions.map((discussion) => (
                <div key={discussion.id} className="p-4 rounded-xl border border-oklch-0.32-0.08-270/50">
                  <div className="flex items-start space-x-4">
                    <Avatar className="h-10 w-10 flex-shrink-0">
                      <AvatarImage src={discussion.author.avatar} />
                      <AvatarFallback className="bg-gradient-to-r from-oklch-0.75-0.25-150 to-oklch-0.65-0.2-280 text-oklch-0.145-0-0">
                        {discussion.author.name[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-medium text-oklch-0.9-0.2-150 truncate">{discussion.title}</h4>
                        <span className="text-xs text-oklch-0.55-0.1-270 flex-shrink-0 ml-4">
                          {discussion.createdAt}
                        </span>
                      </div>
                      <p className="text-sm text-oklch-0.6-0.1-270 mb-2 line-clamp-2">{discussion.content}</p>
                      <div className="flex items-center space-x-4 text-xs text-oklch-0.55-0.1-270">
                        <span>{discussion.author.name}</span>
                        <span className="flex items-center">
                          <MessageSquare className="h-3 w-3 mr-1" />
                          {discussion.replies.length} 回复
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
