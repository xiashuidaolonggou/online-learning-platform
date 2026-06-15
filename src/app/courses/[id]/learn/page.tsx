'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { 
  CheckCircle, 
  ChevronLeft, 
  ChevronRight, 
  MessageSquare, 
  BookOpen, 
  Clock, 
  ArrowLeft,
  FileText,
  AlertTriangle,
  Info
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Layout } from '@/components/Layout';
import { useApp } from '@/context/AppContext';
import { getCourseById, getAssignmentsByCourseId, getDiscussionsByCourseId } from '@/lib/mockData';
import { CourseMaterial, MaterialType } from '@/types';
import Link from 'next/link';

// 导入新组件
import { VideoPlayer } from '@/components/VideoPlayer';
import { PDFViewer } from '@/components/PDFViewer';
import { DocumentViewer } from '@/components/DocumentViewer';
import { CourseNavigator } from '@/components/CourseNavigator';

// 兼容的课时接口
interface CompatibleLesson {
  id: string;
  title: string;
  description?: string;
  duration: string;
  videoUrl?: string;
  materials: CourseMaterial[];
  isCompleted?: boolean;
  chapterId?: string;
  chapterTitle?: string;
}

// 兼容的章节接口
interface CompatibleChapter {
  id: string;
  title: string;
  lessons: CompatibleLesson[];
}

export default function CourseLearnPage() {
  const params = useParams();
  const { user, isEnrolled, getEnrollment, courses } = useApp();
  const courseId = params.id as string;
  
  // 先从AppContext的courses中查找，找不到再用mockData
  const course = courses.find(c => c.id === courseId) || getCourseById(courseId);
  const assignments = getAssignmentsByCourseId(courseId);
  const discussions = getDiscussionsByCourseId(courseId);
  const enrollment = getEnrollment(courseId);
  
  // 状态管理
  const [currentLesson, setCurrentLesson] = useState<CompatibleLesson | null>(null);
  const [currentChapter, setCurrentChapter] = useState<CompatibleChapter | null>(null);
  const [compatibleChapters, setCompatibleChapters] = useState<CompatibleChapter[]>([]);
  const [allLessons, setAllLessons] = useState<CompatibleLesson[]>([]);
  const [activeTab, setActiveTab] = useState<'video' | 'material' | null>(null);
  const [selectedMaterial, setSelectedMaterial] = useState<CourseMaterial | null>(null);
  const [isDemoMode, setIsDemoMode] = useState(false);

  // 从课程数据中提取兼容格式的章节和课时
  useEffect(() => {
    if (!course) return;
    
    const chapters: CompatibleChapter[] = [];
    const lessons: CompatibleLesson[] = [];
    
    // 首先尝试从课程的chapters字段读取
    if (course.chapters && course.chapters.length > 0) {
      course.chapters.forEach((chapter) => {
        const compatibleChapter: CompatibleChapter = {
          id: chapter.id,
          title: chapter.title,
          lessons: []
        };
        
        if (chapter.lessons && chapter.lessons.length > 0) {
          chapter.lessons.forEach((lesson) => {
            const compatibleLesson: CompatibleLesson = {
              id: lesson.id,
              title: lesson.title,
              description: lesson.description,
              duration: lesson.duration || '10分钟',
              videoUrl: lesson.videoUrl,
              materials: lesson.materials || [],
              isCompleted: false,
              chapterId: chapter.id,
              chapterTitle: chapter.title,
            };
            
            compatibleChapter.lessons.push(compatibleLesson);
            lessons.push(compatibleLesson);
          });
        }
        
        chapters.push(compatibleChapter);
      });
    }
    
    // 如果没有章节数据，创建一个默认章节
    if (chapters.length === 0) {
      // 检查是否有旧格式的lessons
      const mockLessons = (course as any).lessons || [];
      
      if (mockLessons.length > 0) {
        const defaultChapter: CompatibleChapter = {
          id: 'default-chapter',
          title: '课程内容',
          lessons: []
        };
        
        mockLessons.forEach((lesson: any) => {
          const compatibleLesson: CompatibleLesson = {
            id: lesson.id,
            title: lesson.title,
            description: lesson.description,
            duration: lesson.duration,
            videoUrl: lesson.videoUrl,
            materials: lesson.materials || [],
            isCompleted: lesson.isCompleted,
            chapterId: 'default-chapter',
            chapterTitle: '课程内容',
          };
          
          defaultChapter.lessons.push(compatibleLesson);
          lessons.push(compatibleLesson);
        });
        
        chapters.push(defaultChapter);
      }
    }
    
    setCompatibleChapters(chapters);
    setAllLessons(lessons);
    
    // 设置默认的当前课时
    if (lessons.length > 0) {
      setCurrentLesson(lessons[0]);
      if (chapters.length > 0) {
        setCurrentChapter(chapters[0]);
      }
    }
    
    // 检查是否是演示模式
    setIsDemoMode(chapters.length === 0);
  }, [course]);

  // 课时选择处理
  const handleLessonSelect = (lesson: CompatibleLesson, chapter: CompatibleChapter) => {
    setCurrentLesson(lesson);
    setCurrentChapter(chapter);
    setActiveTab(null);
    setSelectedMaterial(null);
  };

  // 资料选择处理
  const handleMaterialSelect = (material: CourseMaterial) => {
    setSelectedMaterial(material);
    setActiveTab('material');
  };

  // 上一课时/下一课时
  const navigateLesson = (direction: 'prev' | 'next') => {
    if (!currentLesson) return;
    
    const currentIndex = allLessons.findIndex(l => l.id === currentLesson.id);
    if (currentIndex === -1) return;
    
    let newIndex;
    if (direction === 'prev' && currentIndex > 0) {
      newIndex = currentIndex - 1;
    } else if (direction === 'next' && currentIndex < allLessons.length - 1) {
      newIndex = currentIndex + 1;
    } else {
      return;
    }
    
    const newLesson = allLessons[newIndex];
    const newChapter = compatibleChapters.find(c => c.id === newLesson.chapterId);
    
    setCurrentLesson(newLesson);
    if (newChapter) {
      setCurrentChapter(newChapter);
    }
    setActiveTab(null);
    setSelectedMaterial(null);
  };

  // 获取资料类型
  const getMaterialType = (material: CourseMaterial): MaterialType => {
    const type = material.type.toLowerCase();
    if (type.includes('video') || type === 'mp4' || type === 'webm' || type === 'avi') {
      return 'video';
    }
    if (type.includes('pdf')) {
      return 'pdf';
    }
    if (type.includes('doc') || type.includes('word')) {
      return 'word';
    }
    if (type.includes('ppt') || type.includes('powerpoint')) {
      return 'powerpoint';
    }
    if (type.includes('xls') || type.includes('excel') || type.includes('spreadsheet')) {
      return 'excel';
    }
    return 'other';
  };

  // 判断是否是真实的视频URL
  const hasValidVideo = (lesson: CompatibleLesson | null): boolean => {
    if (!lesson) return false;
    if (lesson.videoUrl && lesson.videoUrl !== '#') {
      // 检查是否是有效的视频链接（blob URL可能已失效）
      return lesson.videoUrl.startsWith('http') ||
             lesson.videoUrl.endsWith('.mp4') ||
             lesson.videoUrl.endsWith('.webm');
    }
    return false;
  };

  // 判断资料是否有有效的URL
  const hasValidMaterialUrl = (material: CourseMaterial): boolean => {
    if (!material.url) return false;
    // blob URL在页面刷新后会失效，只信任http链接
    return material.url.startsWith('http');
  };

  // 检查是否是已失效的blob URL
  const isInvalidBlobUrl = (url: string | undefined): boolean => {
    if (!url) return false;
    return url.startsWith('blob:');
  };

  if (!course) {
    return (
      <Layout>
        <div className="text-center py-16">
          <h2 className="text-2xl font-bold mb-4 text-oklch-0.9-0.25-150">课程不存在</h2>
          <Link href="/courses">
            <Button className="gradient-btn text-oklch-0.145-0-0">返回课程列表</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  if (!isEnrolled(courseId)) {
    return (
      <Layout>
        <div className="text-center py-16">
          <h2 className="text-2xl font-bold mb-4 text-oklch-0.9-0.25-150">请先报名该课程</h2>
          <Link href={`/courses/${courseId}`}>
            <Button className="gradient-btn text-oklch-0.145-0-0">前往课程详情页</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const completedLessons = allLessons.filter(l => l.isCompleted).length;
  const progress = allLessons.length > 0 ? Math.round((completedLessons / allLessons.length) * 100) : 0;

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900">
        {/* 顶部栏 */}
        <div className="glass-card border-0 border-b border-oklch-0.32-0.08-270/30 sticky top-16 z-40 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div>
                <Link 
                  href={`/courses/${courseId}`} 
                  className="inline-flex items-center text-pink-400 hover:text-pink-300 text-sm mb-2 transition-colors"
                >
                  <ArrowLeft className="h-4 w-4 mr-1" />
                  返回课程详情
                </Link>
                <h1 className="text-xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                  {course.title}
                </h1>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-sm text-oklch-0.65-0.1-270">
                  进度: {completedLessons}/{allLessons.length}
                </div>
                <div className="w-32">
                  <Progress value={progress} className="bg-oklch-0.23-0.04-270 h-2">
                    <div className="h-full bg-gradient-to-r from-pink-500 to-purple-500 rounded-full"></div>
                  </Progress>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {allLessons.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <BookOpen className="h-10 w-10 text-yellow-400" />
              </div>
              <h2 className="text-2xl font-bold mb-4 text-yellow-300">课程内容尚未添加</h2>
              <p className="text-oklch-0.6-0.1-270 mb-6 max-w-md mx-auto">
                这门课程还没有添加课时内容，请联系教师添加课程内容。
              </p>
              <Link href={`/courses/${courseId}`}>
                <Button className="gradient-btn text-oklch-0.145-0-0">返回课程详情</Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-6">
              {/* 左侧：课程目录 */}
              <div className="xl:col-span-4 order-2 xl:order-1">
                <Card className="apple-card border-0 sticky top-20 sm:top-24">
                  <CourseNavigator 
                    chapters={compatibleChapters}
                    currentLessonId={currentLesson?.id}
                    onLessonSelect={handleLessonSelect}
                    className="h-[60vh] sm:h-[70vh]"
                    title="课程目录"
                  />
                </Card>
              </div>

              {/* 右侧：主内容 */}
              <div className="xl:col-span-8 order-1 xl:order-2 space-y-4 sm:space-y-6">
                {/* 演示模式提示 */}
                {isDemoMode && (
                  <Alert className="bg-yellow-500/10 border-yellow-500/30">
                    <AlertTriangle className="h-4 w-4 text-yellow-400" />
                    <AlertTitle className="text-yellow-300">演示模式</AlertTitle>
                    <AlertDescription className="text-yellow-200">
                      当前使用的是模拟数据。作为教师，你可以在教师端上传真实的视频、PDF、Word、PPT等文件！
                    </AlertDescription>
                  </Alert>
                )}

                {currentLesson && (
                  <>
                    {/* 视频播放区域或资料预览 */}
                    {!selectedMaterial ? (
                      /* 视频播放器 */
                      <Card className="glass-card border-0 overflow-hidden">
                        {hasValidVideo(currentLesson) ? (
                          /* 真实视频 */
                          <VideoPlayer 
                            src={currentLesson.videoUrl!}
                            title={currentLesson.title}
                            description={currentLesson.description}
                            className="w-full"
                          />
                        ) : isInvalidBlobUrl(currentLesson.videoUrl) ? (
                          /* 失效的blob URL */
                          <div className="aspect-video bg-gradient-to-br from-gray-900 via-yellow-900/20 to-gray-900 flex items-center justify-center relative">
                            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
                            <div className="absolute top-0 left-1/4 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl"></div>
                            <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl"></div>
                            
                            <div className="relative z-10 text-center p-6 max-w-lg">
                              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <AlertTriangle className="h-8 w-8 text-yellow-400" />
                              </div>
                              <p className="text-xl font-semibold text-yellow-300 mb-2">视频文件暂时不可用</p>
                              <p className="text-gray-400 mb-4 text-sm">
                                由于技术限制，本地上传的视频文件在页面刷新后会暂时失效。
                              </p>
                              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4 mb-4">
                                <p className="text-yellow-300 text-sm font-medium mb-2">💡 解决方案</p>
                                <ul className="text-gray-300 text-xs text-left space-y-1">
                                  <li>• 在实际生产环境中，视频会上传到云存储</li>
                                  <li>• 当前是演示版本，仅支持在线URL视频</li>
                                  <li>• 教师可重新编辑课程并再次上传视频</li>
                                </ul>
                              </div>
                              
                              {/* 如果有资料，显示提示 */}
                              {currentLesson.materials && currentLesson.materials.length > 0 && (
                                <p className="text-sm text-purple-300">
                                  下方有 {currentLesson.materials.length} 个课程资料可查看
                                </p>
                              )}
                            </div>
                          </div>
                        ) : (
                          /* 没有视频时的占位区域 */
                          <div className="aspect-video bg-gradient-to-br from-gray-900 via-purple-900/40 to-gray-900 flex items-center justify-center relative">
                            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
                            <div className="absolute top-0 left-1/4 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl"></div>
                            <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl"></div>
                            
                            <div className="relative z-10 text-center p-6">
                              <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <Info className="h-8 w-8 text-blue-400" />
                              </div>
                              <p className="text-xl font-semibold text-white mb-2">{currentLesson.title}</p>
                              <p className="text-gray-400 mb-4">本课时暂无视频</p>
                              
                              {/* 如果有资料，显示提示 */}
                              {currentLesson.materials && currentLesson.materials.length > 0 && (
                                <p className="text-sm text-purple-300">
                                  下方有 {currentLesson.materials.length} 个课程资料可查看
                                </p>
                              )}
                            </div>
                          </div>
                        )}
                        
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between">
                            <div>
                              <h2 className="text-xl font-bold text-oklch-0.95-0.25-150">{currentLesson.title}</h2>
                              <p className="text-oklch-0.6-0.1-270 mt-1">{currentLesson.description || '暂无描述'}</p>
                              {currentLesson.chapterTitle && (
                                <Badge className="mt-2 bg-purple-500/20 text-purple-400 border-purple-500/30">
                                  {currentLesson.chapterTitle}
                                </Badge>
                              )}
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className="text-sm text-oklch-0.6-0.1-270 flex items-center">
                                <Clock className="h-4 w-4 mr-1" />
                                {currentLesson.duration}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between mt-6">
                            <Button
                              variant="ghost"
                              onClick={() => navigateLesson('prev')}
                              disabled={allLessons.findIndex(l => l.id === currentLesson.id) === 0}
                              className="text-oklch-0.75-0.1-270 hover:text-oklch-0.9-0.25-150 hover:bg-oklch-0.25-0.05-270/50 disabled:opacity-50"
                            >
                              <ChevronLeft className="h-4 w-4 mr-2" />
                              上一课
                            </Button>
                            
                            <div className="flex items-center space-x-3">
                              {!currentLesson.isCompleted && (
                                <Button 
                                  className="gradient-btn text-oklch-0.145-0-0"
                                  onClick={() => {
                                    alert('课时已标记为完成！');
                                  }}
                                >
                                  <CheckCircle className="h-4 w-4 mr-2" />
                                  标记完成
                                </Button>
                              )}
                              {currentLesson.isCompleted && (
                                <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                                  <CheckCircle className="h-3 w-3 mr-1" />
                                  已完成
                                </Badge>
                              )}
                            </div>

                            <Button
                              onClick={() => navigateLesson('next')}
                              disabled={allLessons.findIndex(l => l.id === currentLesson.id) === allLessons.length - 1}
                              className="gradient-btn text-oklch-0.145-0-0 disabled:opacity-50"
                            >
                              下一课
                              <ChevronRight className="h-4 w-4 ml-2" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ) : (
                      /* 资料预览区域 */
                      <Card className="glass-card border-0 overflow-hidden">
                        <div className="p-4 border-b border-oklch-0.32-0.08-270/30 bg-oklch-0.23-0.04-270/40">
                          <Button 
                            variant="ghost" 
                            className="text-pink-400 hover:text-pink-300 hover:bg-pink-500/10"
                            onClick={() => {
                              setSelectedMaterial(null);
                              setActiveTab(null);
                            }}
                          >
                            <ChevronLeft className="h-4 w-4 mr-2" />
                            返回视频
                          </Button>
                        </div>
                        
                        {getMaterialType(selectedMaterial) === 'pdf' && hasValidMaterialUrl(selectedMaterial) ? (
                          <PDFViewer 
                            src={selectedMaterial.url!}
                            title={selectedMaterial.name}
                          />
                        ) : (getMaterialType(selectedMaterial) === 'word' || 
                            getMaterialType(selectedMaterial) === 'powerpoint' || 
                            getMaterialType(selectedMaterial) === 'excel') && hasValidMaterialUrl(selectedMaterial) ? (
                          <DocumentViewer 
                            src={selectedMaterial.url!}
                            type={getMaterialType(selectedMaterial)}
                            title={selectedMaterial.name}
                          />
                        ) : (
                          <div className="p-8 text-center">
                            <div className="w-16 h-16 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                              <AlertTriangle className="h-8 w-8 text-yellow-400" />
                            </div>
                            <p className="text-yellow-300 font-medium mb-2">无法预览此文件</p>
                            <p className="text-oklch-0.5-0.1-270 mb-4">
                              文件: {selectedMaterial.name} ({selectedMaterial.type})
                            </p>
                            <Button 
                              className="gradient-btn text-oklch-0.145-0-0"
                              onClick={() => {
                                if (hasValidMaterialUrl(selectedMaterial)) {
                                  window.open(selectedMaterial.url, '_blank');
                                } else {
                                  alert('这是演示资料，当前使用的是模拟数据。实际项目中需要上传真实的文件！');
                                }
                              }}
                            >
                              下载文件
                            </Button>
                          </div>
                        )}
                      </Card>
                    )}

                    {/* 课程资料列表 */}
                    {currentLesson.materials && currentLesson.materials.length > 0 && !selectedMaterial && (
                      <Card className="glass-card border-0">
                        <CardHeader>
                          <CardTitle className="flex items-center text-oklch-0.95-0.25-150">
                            <FileText className="h-5 w-5 mr-2 text-purple-400" />
                            课程资料
                          </CardTitle>
                          <CardDescription className="text-oklch-0.6-0.1-270">
                            共 {currentLesson.materials.length} 个资料，点击可预览
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            {currentLesson.materials.map((material) => {
                              const materialType = getMaterialType(material);
                              const hasValidUrl = hasValidMaterialUrl(material);
                              const isInvalidBlob = isInvalidBlobUrl(material.url);
                              
                              return (
                                <div
                                  key={material.id}
                                  className={`flex items-center justify-between p-4 border border-oklch-0.32-0.08-270/30 rounded-xl transition-all ${
                                    hasValidUrl 
                                      ? 'cursor-pointer hover:bg-oklch-0.23-0.04-270/50' 
                                      : isInvalidBlob
                                        ? 'border-yellow-500/30 bg-yellow-500/5'
                                        : 'opacity-60'
                                  }`}
                                  onClick={() => {
                                    if (hasValidUrl) {
                                      handleMaterialSelect(material);
                                    } else if (isInvalidBlob) {
                                      alert('这个文件是之前上传的，由于技术限制，页面刷新后暂时无法访问。\n\n💡 建议：\n1. 在生产环境中，文件会上传到云存储\n2. 教师可重新编辑课程并再次上传文件');
                                    } else {
                                      alert('这是演示资料，当前使用的是模拟数据。作为教师，你可以在教师端上传真实的文件！');
                                    }
                                  }}
                                >
                                  <div className="flex items-center space-x-3">
                                    {/* 资料类型图标 */}
                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                                      materialType === 'pdf' 
                                        ? 'bg-gradient-to-br from-red-500/20 to-pink-500/20' 
                                        : materialType === 'video'
                                          ? 'bg-gradient-to-br from-blue-500/20 to-cyan-500/20'
                                          : materialType === 'word'
                                            ? 'bg-gradient-to-br from-blue-500/20 to-indigo-500/20'
                                            : materialType === 'powerpoint'
                                              ? 'bg-gradient-to-br from-orange-500/20 to-red-500/20'
                                              : materialType === 'excel'
                                                ? 'bg-gradient-to-br from-green-500/20 to-emerald-500/20'
                                                : 'bg-gradient-to-br from-gray-500/20 to-slate-500/20'
                                    }`}>
                                      {materialType === 'pdf' && <FileText className="h-5 w-5 text-red-400" />}
                                      {materialType === 'video' && <FileText className="h-5 w-5 text-blue-400" />}
                                      {materialType === 'word' && <FileText className="h-5 w-5 text-blue-400" />}
                                      {materialType === 'powerpoint' && <FileText className="h-5 w-5 text-orange-400" />}
                                      {materialType === 'excel' && <FileText className="h-5 w-5 text-green-400" />}
                                      {materialType === 'other' && <FileText className="h-5 w-5 text-oklch-0.5-0.1-270" />}
                                    </div>
                                    
                                    <div>
                                      <p className="font-medium text-oklch-0.9-0.2-150 flex items-center">
                                        {material.name}
                                        {isInvalidBlob && (
                                          <Badge className="ml-2 bg-yellow-500/20 text-yellow-400 border-yellow-500/30">
                                            <AlertTriangle className="h-3 w-3 mr-1" />
                                            暂时失效
                                          </Badge>
                                        )}
                                      </p>
                                      <div className="flex items-center space-x-2 mt-1">
                                        <p className="text-sm text-oklch-0.55-0.1-270">{material.size}</p>
                                        <Badge className="bg-oklch-0.23-0.04-270 text-oklch-0.6-0.1-270 border-oklch-0.32-0.08-270/30">
                                          {material.type.toUpperCase()}
                                        </Badge>
                                        {!hasValidUrl && !isInvalidBlob && (
                                          <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                                            演示数据
                                          </Badge>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                  
                                  {hasValidUrl && (
                                    <Button 
                                      variant="ghost" 
                                      className="text-oklch-0.75-0.1-270 hover:text-oklch-0.9-0.25-150 hover:bg-oklch-0.25-0.05-270/50"
                                    >
                                      预览
                                    </Button>
                                  )}
                                  {isInvalidBlob && (
                                    <Button 
                                      variant="ghost" 
                                      className="text-yellow-400 hover:text-yellow-300 hover:bg-yellow-500/10"
                                    >
                                      <AlertTriangle className="h-4 w-4 mr-2" />
                                      说明
                                    </Button>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {/* 作业和讨论标签页 */}
                    <Tabs defaultValue="assignments">
                      <TabsList className="bg-oklch-0.23-0.04-270/80 border border-oklch-0.32-0.08-270/50">
                        <TabsTrigger value="assignments" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500/20 data-[state=active]:to-purple-500/20 data-[state=active]:text-pink-300">
                          <FileText className="h-4 w-4 mr-2" />
                          作业与考试
                        </TabsTrigger>
                        <TabsTrigger value="discussions" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500/20 data-[state=active]:to-purple-500/20 data-[state=active]:text-pink-300">
                          <MessageSquare className="h-4 w-4 mr-2" />
                          课程讨论
                        </TabsTrigger>
                      </TabsList>

                      <TabsContent value="assignments" className="mt-6">
                        {assignments.length > 0 ? (
                          <div className="space-y-4">
                            {assignments.map((assignment) => (
                              <Card key={assignment.id} className="glass-card border-0">
                                <CardHeader>
                                  <div className="flex items-start justify-between">
                                    <div>
                                      <CardTitle className="text-oklch-0.95-0.25-150">{assignment.title}</CardTitle>
                                      <CardDescription className="text-oklch-0.6-0.1-270">{assignment.description}</CardDescription>
                                    </div>
                                    <Badge className={assignment.type === 'exam' ? 'bg-red-500/20 text-red-400 border-red-500/30' : 'bg-blue-500/20 text-blue-400 border-blue-500/30'}>
                                      {assignment.type === 'exam' ? '考试' : '作业'}
                                    </Badge>
                                  </div>
                                </CardHeader>
                                <CardContent>
                                  <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-6 text-sm text-oklch-0.6-0.1-270">
                                      <span>截止: {assignment.dueDate}</span>
                                      <span>{assignment.questions.length} 道题</span>
                                      <span>{assignment.totalPoints} 分</span>
                                    </div>
                                    <Button className="gradient-btn text-oklch-0.145-0-0">开始作答</Button>
                                  </div>
                                </CardContent>
                              </Card>
                            ))}
                          </div>
                        ) : (
                          <Card className="glass-card border-0">
                            <CardContent className="py-12 text-center">
                              <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <FileText className="h-8 w-8 text-oklch-0.55-0.1-270" />
                              </div>
                              <p className="text-oklch-0.6-0.1-270">暂无作业或考试</p>
                            </CardContent>
                          </Card>
                        )}
                      </TabsContent>

                      <TabsContent value="discussions" className="mt-6">
                        {discussions.length > 0 ? (
                          <div className="space-y-4">
                            {discussions.map((discussion) => (
                              <Card key={discussion.id} className="glass-card border-0">
                                <CardHeader>
                                  <div className="flex items-start space-x-4">
                                    <img
                                      src={discussion.author.avatar}
                                      alt={discussion.author.name}
                                      className="w-10 h-10 rounded-full ring-2 ring-pink-500/30"
                                    />
                                    <div className="flex-1">
                                      <div className="flex items-center justify-between">
                                        <CardTitle className="text-lg text-oklch-0.95-0.25-150">{discussion.title}</CardTitle>
                                        <span className="text-sm text-oklch-0.55-0.1-270">{discussion.createdAt}</span>
                                      </div>
                                      <CardDescription className="mt-2 text-oklch-0.65-0.1-270">{discussion.content}</CardDescription>
                                      <div className="flex items-center space-x-4 mt-4 text-sm text-oklch-0.55-0.1-270">
                                        <span>{discussion.author.name}</span>
                                        <span>{discussion.replies.length} 回复</span>
                                      </div>
                                    </div>
                                  </div>
                                </CardHeader>
                              </Card>
                            ))}
                          </div>
                        ) : (
                          <Card className="glass-card border-0">
                            <CardContent className="py-12 text-center">
                              <div className="w-16 h-16 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <MessageSquare className="h-8 w-8 text-oklch-0.55-0.1-270" />
                              </div>
                              <p className="text-oklch-0.6-0.1-270 mb-4">暂无讨论</p>
                              <Button className="gradient-btn text-oklch-0.145-0-0">发起讨论</Button>
                            </CardContent>
                          </Card>
                        )}
                      </TabsContent>
                    </Tabs>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
