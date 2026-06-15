'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { 
  ArrowLeft, Plus, Upload, Sparkles, BookOpen, Video, FileText, Save, 
  Trash2, GripVertical, X, Edit, Image as ImageIcon, Clock
} from 'lucide-react';
import { FileUpload } from '@/components/FileUpload';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { CourseChapter, CourseLesson, CourseMaterial } from '@/types';

export default function CreateCoursePage() {
  const router = useRouter();
  const params = useParams();
  const { user, createCourse, updateCourse, saveDraft, getDraft, deleteDraft, publishDraft, draftCourses, courses } = useApp();
  
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('basic');
  const [showSuccess, setShowSuccess] = useState(false);
  
  // 检查是否是编辑模式
  const isEditMode = params.id && params.id !== 'create';
  const editingId = isEditMode ? params.id as string : null;

  // 表单状态
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '编程开发',
    level: 'beginner' as const,
    price: '',
    duration: '',
    isPublished: true, // 默认发布
    thumbnail: '',
    chapters: [] as CourseChapter[],
    materials: [] as CourseMaterial[],
  });

  // 如果是编辑模式，加载草稿数据
  useEffect(() => {
    if (editingId) {
      const draft = getDraft(editingId);
      if (draft) {
        setFormData({
          title: draft.title || '',
          description: draft.description || '',
          category: draft.category || '',
          level: (draft.level as any) || 'beginner',
          price: draft.price?.toString() || '',
          duration: draft.duration || '',
          isPublished: draft.isPublished || false,
          thumbnail: draft.thumbnail || '',
          chapters: (draft.chapters as any) || [],
          materials: (draft.materials as any) || [],
        });
      } else {
        // 如果不是草稿，检查是否是已发布的课程
        const course = courses.find(c => c.id === editingId);
        if (course) {
          setFormData({
            title: course.title || '',
            description: course.description || '',
            category: course.category || '',
            level: (course.level as any) || 'beginner',
            price: course.price?.toString() || '',
            duration: course.duration || '',
            isPublished: course.isPublished || false,
            thumbnail: course.thumbnail || '',
            chapters: (course.chapters as any) || [],
            materials: (course.materials as any) || [],
          });
        }
      }
    }
  }, [editingId, getDraft, courses]);

  // ==================== 章节管理 ====================
  
  const addChapter = () => {
    // 添加章节时自动添加一个课时
    const chapterId = `chapter-${Date.now()}`;
    const lessonId = `lesson-${Date.now()}`;
    
    const newChapter: any = {
      id: chapterId,
      title: `第 ${formData.chapters.length + 1} 章`,
      lessons: [
        {
          id: lessonId,
          title: '课时 1',
          duration: '10分钟',
          materials: [], // 课时专属资料
        }
      ],
    };
    setFormData({ ...formData, chapters: [...formData.chapters, newChapter] });
  };

  const updateChapter = (chapterId: string, title: string) => {
    setFormData({
      ...formData,
      chapters: formData.chapters.map(ch => 
        ch.id === chapterId ? { ...ch, title } : ch
      ),
    });
  };

  const deleteChapter = (chapterId: string) => {
    setFormData({
      ...formData,
      chapters: formData.chapters.filter(ch => ch.id !== chapterId),
    });
  };

  // ==================== 课时管理 ====================
  
  const addLesson = (chapterId: string) => {
    const chapter = formData.chapters.find(ch => ch.id === chapterId);
    if (!chapter) return;

    const newLesson: any = {
      id: `lesson-${Date.now()}`,
      title: `课时 ${chapter.lessons.length + 1}`,
      duration: '10分钟',
      materials: [], // 课时专属资料
    };

    setFormData({
      ...formData,
      chapters: formData.chapters.map(ch => 
        ch.id === chapterId 
          ? { ...ch, lessons: [...ch.lessons, newLesson] }
          : ch
      ),
    });
  };

  // ==================== 课时资料管理 ====================
  
  const addLessonMaterial = (chapterId: string, lessonId: string, file: File) => {
    const fileExt = file.name.split('.').pop()?.toLowerCase() || 'other';
    let type = 'other';
    if (fileExt === 'pdf') type = 'pdf';
    else if (fileExt === 'doc' || fileExt === 'docx') type = 'doc';
    else if (fileExt === 'ppt' || fileExt === 'pptx') type = 'ppt';
    else if (file.type.startsWith('video/')) type = 'video';
    
    // 计算文件大小
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    let size = file.size;
    let sizeIndex = 0;
    while (size >= 1024 && sizeIndex < sizes.length - 1) {
      size /= 1024;
      sizeIndex++;
    }
    const formattedSize = `${size.toFixed(2)} ${sizes[sizeIndex]}`;
    
    const newMaterial: CourseMaterial = {
      id: `material-${Date.now()}-${Math.random()}`,
      name: file.name,
      type,
      size: formattedSize,
      url: URL.createObjectURL(file),
    };
    
    setFormData({
      ...formData,
      chapters: formData.chapters.map(ch => {
        if (ch.id === chapterId) {
          return {
            ...ch,
            lessons: ch.lessons.map(lesson => {
              if (lesson.id === lessonId) {
                return {
                  ...lesson,
                  materials: [...(lesson as any).materials || [], newMaterial],
                };
              }
              return lesson;
            }),
          };
        }
        return ch;
      }),
    });
  };

  const deleteLessonMaterial = (chapterId: string, lessonId: string, materialId: string) => {
    setFormData({
      ...formData,
      chapters: formData.chapters.map(ch => {
        if (ch.id === chapterId) {
          return {
            ...ch,
            lessons: ch.lessons.map(lesson => {
              if (lesson.id === lessonId) {
                return {
                  ...lesson,
                  materials: (lesson as any).materials?.filter((m: any) => m.id !== materialId) || [],
                };
              }
              return lesson;
            }),
          };
        }
        return ch;
      }),
    });
  };

  const updateLesson = (chapterId: string, lessonId: string, updates: Partial<CourseLesson>) => {
    setFormData({
      ...formData,
      chapters: formData.chapters.map(ch => 
        ch.id === chapterId 
          ? {
              ...ch,
              lessons: ch.lessons.map(lesson =>
                lesson.id === lessonId ? { ...lesson, ...updates } : lesson
              ),
            }
          : ch
      ),
    });
  };

  const deleteLesson = (chapterId: string, lessonId: string) => {
    setFormData({
      ...formData,
      chapters: formData.chapters.map(ch => 
        ch.id === chapterId 
          ? { ...ch, lessons: ch.lessons.filter(l => l.id !== lessonId) }
          : ch
      ),
    });
  };

  // ==================== 资料管理 ====================
  
  const addMaterial = () => {
    const newMaterial: CourseMaterial = {
      id: `material-${Date.now()}`,
      name: `新资料 ${formData.materials.length + 1}`,
      type: 'pdf',
      size: '0 MB',
    };
    setFormData({ ...formData, materials: [...formData.materials, newMaterial] });
  };

  const updateMaterial = (materialId: string, updates: Partial<CourseMaterial>) => {
    setFormData({
      ...formData,
      materials: formData.materials.map(m => 
        m.id === materialId ? { ...m, ...updates } : m
      ),
    });
  };

  const deleteMaterial = (materialId: string) => {
    setFormData({
      ...formData,
      materials: formData.materials.filter(m => m.id !== materialId),
    });
  };

  // ==================== 表单提交 ====================

  const handleSaveDraft = () => {
    if (!user) return;
    
    setIsLoading(true);
    
    const draftData = {
      ...formData,
      id: editingId || undefined,
      price: formData.price ? parseFloat(formData.price) : 0,
    };
    
    saveDraft(draftData);
    
    setIsLoading(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setIsLoading(true);
    
    try {
      const courseData = {
        ...formData,
        price: formData.price ? parseFloat(formData.price) : 0,
      };
      
      if (editingId) {
        // 编辑模式：先检查是否是草稿
        const draft = getDraft(editingId);
        if (draft) {
          // 如果是草稿，先删除草稿，再创建新课程
          deleteDraft(editingId);
        }
        createCourse(courseData);
      } else {
        // 创建模式
        createCourse(courseData);
      }
      
      setIsLoading(false);
      router.push('/teacher');
    } catch (error) {
      console.error('Failed to create course:', error);
      setIsLoading(false);
    }
  };

  // 如果不是教师，重定向
  if (user?.role !== 'teacher') {
    return (
      <div className="text-center py-16">
        <h2 className="text-2xl font-bold mb-4 text-pink-300">无权限访问</h2>
        <Link href="/">
          <Button className="gradient-btn text-oklch-0.145-0-0">返回首页</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Link href="/teacher">
          <Button variant="ghost" size="icon" className="text-oklch-0.85-0.15-200">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
            {isEditMode ? '编辑课程' : '创建新课程'}
          </h1>
          <p className="text-oklch-0.65-0.1-270 mt-1">
            {isEditMode ? '修改课程信息和内容' : '填写课程信息，开始你的教学之旅'}
          </p>
        </div>
        {showSuccess && (
          <div className="bg-green-500/20 border border-green-500/30 text-green-400 px-4 py-2 rounded-lg flex items-center">
            <Sparkles className="h-4 w-4 mr-2" />
            草稿已保存！
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <Card className="glass-card border-0">
          <CardContent className="p-6">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="bg-oklch-0.23-0.04-270/80 border border-oklch-0.32-0.08-270/50">
                <TabsTrigger value="basic" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500/20 data-[state=active]:to-purple-500/20 data-[state=active]:text-pink-300">
                  <BookOpen className="h-4 w-4 mr-2" />
                  基本信息
                </TabsTrigger>
                <TabsTrigger value="content" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500/20 data-[state=active]:to-purple-500/20 data-[state=active]:text-pink-300">
                  <Video className="h-4 w-4 mr-2" />
                  课程内容
                  {formData.chapters.length > 0 && (
                    <span className="ml-2 bg-pink-500/20 text-pink-300 px-2 py-0.5 rounded-full text-xs">
                      {formData.chapters.reduce((sum, ch) => sum + ch.lessons.length, 0)}
                    </span>
                  )}
                </TabsTrigger>
                <TabsTrigger value="materials" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500/20 data-[state=active]:to-purple-500/20 data-[state=active]:text-pink-300">
                  <FileText className="h-4 w-4 mr-2" />
                  课件资料
                  {formData.materials.length > 0 && (
                    <span className="ml-2 bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-full text-xs">
                      {formData.materials.length}
                    </span>
                  )}
                </TabsTrigger>
              </TabsList>

              {/* ==================== 基本信息 ==================== */}
              <TabsContent value="basic" className="space-y-6 mt-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* 课程缩略图 */}
                  <div className="space-y-2 md:col-span-2">
                    <Label className="text-oklch-0.8-0.15-200">课程缩略图</Label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="md:col-span-1">
                        <div className="w-full aspect-video bg-oklch-0.23-0.04-270/80 border border-oklch-0.32-0.08-270/50 rounded-xl flex items-center justify-center overflow-hidden">
                          {formData.thumbnail ? (
                            <img src={formData.thumbnail} alt="缩略图" className="w-full h-full object-cover" />
                          ) : (
                            <div className="text-center p-4">
                              <ImageIcon className="h-10 w-10 text-oklch-0.5-0.1-270 mx-auto mb-2" />
                              <span className="text-xs text-oklch-0.5-0.1-270">缩略图预览</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="md:col-span-2">
                        <div className="space-y-3">
                          <Input
                            placeholder="或者输入图片URL"
                            value={formData.thumbnail}
                            onChange={(e) => setFormData({ ...formData, thumbnail: e.target.value })}
                            className="bg-oklch-0.23-0.04-270/80 border-oklch-0.32-0.08-270/50 text-oklch-0.9-0.2-150 placeholder:text-oklch-0.55-0.1-270"
                          />
                          <FileUpload
                            accept="image/*"
                            maxFiles={1}
                            onFilesSelected={(files) => {
                              // 这里可以处理文件上传，创建一个本地预览URL
                              if (files.length > 0) {
                                const file = files[0];
                                const url = URL.createObjectURL(file);
                                setFormData({ ...formData, thumbnail: url });
                              }
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="title" className="text-oklch-0.8-0.15-200">课程标题</Label>
                    <Input
                      id="title"
                      placeholder="请输入课程标题"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="bg-oklch-0.23-0.04-270/80 border-oklch-0.32-0.08-270/50 text-oklch-0.9-0.2-150 placeholder:text-oklch-0.55-0.1-270 focus:border-pink-500/50 focus:ring-pink-500/30"
                    />
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="description" className="text-oklch-0.8-0.15-200">课程描述</Label>
                    <Textarea
                      id="description"
                      placeholder="请输入课程描述，介绍课程内容和学习目标"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      rows={5}
                      className="bg-oklch-0.23-0.04-270/80 border-oklch-0.32-0.08-270/50 text-oklch-0.9-0.2-150 placeholder:text-oklch-0.55-0.1-270 focus:border-pink-500/50 focus:ring-pink-500/30 resize-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="category" className="text-oklch-0.8-0.15-200">课程分类</Label>
                    <Select
                      value={formData.category}
                      onValueChange={(value) => setFormData({ ...formData, category: value })}
                    >
                      <SelectTrigger className="bg-oklch-0.23-0.04-270/80 border-oklch-0.32-0.08-270/50 text-oklch-0.9-0.2-150">
                        <SelectValue placeholder="请选择分类" />
                      </SelectTrigger>
                      <SelectContent className="bg-oklch-0.18-0.02-270 border-oklch-0.32-0.08-270/50">
                        <SelectItem value="编程开发" className="text-oklch-0.85-0.15-200 focus:bg-oklch-0.25-0.05-270/50 focus:text-oklch-0.9-0.25-150">编程开发</SelectItem>
                        <SelectItem value="设计创意" className="text-oklch-0.85-0.15-200 focus:bg-oklch-0.25-0.05-270/50 focus:text-oklch-0.9-0.25-150">设计创意</SelectItem>
                        <SelectItem value="商业管理" className="text-oklch-0.85-0.15-200 focus:bg-oklch-0.25-0.05-270/50 focus:text-oklch-0.9-0.25-150">商业管理</SelectItem>
                        <SelectItem value="数据科学" className="text-oklch-0.85-0.15-200 focus:bg-oklch-0.25-0.05-270/50 focus:text-oklch-0.9-0.25-150">数据科学</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="level" className="text-oklch-0.8-0.15-200">难度级别</Label>
                    <Select
                      value={formData.level}
                      onValueChange={(value) => setFormData({ ...formData, level: value as any })}
                    >
                      <SelectTrigger className="bg-oklch-0.23-0.04-270/80 border-oklch-0.32-0.08-270/50 text-oklch-0.9-0.2-150">
                        <SelectValue placeholder="请选择难度" />
                      </SelectTrigger>
                      <SelectContent className="bg-oklch-0.18-0.02-270 border-oklch-0.32-0.08-270/50">
                        <SelectItem value="beginner" className="text-oklch-0.85-0.15-200 focus:bg-oklch-0.25-0.05-270/50 focus:text-oklch-0.9-0.25-150">入门</SelectItem>
                        <SelectItem value="intermediate" className="text-oklch-0.85-0.15-200 focus:bg-oklch-0.25-0.05-270/50 focus:text-oklch-0.9-0.25-150">中级</SelectItem>
                        <SelectItem value="advanced" className="text-oklch-0.85-0.15-200 focus:bg-oklch-0.25-0.05-270/50 focus:text-oklch-0.9-0.25-150">高级</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="price" className="text-oklch-0.8-0.15-200">课程价格（元）</Label>
                    <Input
                      id="price"
                      type="number"
                      placeholder="0"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      className="bg-oklch-0.23-0.04-270/80 border-oklch-0.32-0.08-270/50 text-oklch-0.9-0.2-150 placeholder:text-oklch-0.55-0.1-270 focus:border-pink-500/50 focus:ring-pink-500/30"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="duration" className="text-oklch-0.8-0.15-200">预计课时</Label>
                    <Input
                      id="duration"
                      placeholder="例如：40小时"
                      value={formData.duration}
                      onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                      className="bg-oklch-0.23-0.04-270/80 border-oklch-0.32-0.08-270/50 text-oklch-0.9-0.2-150 placeholder:text-oklch-0.55-0.1-270 focus:border-pink-500/50 focus:ring-pink-500/30"
                    />
                  </div>

                  <div className="space-y-2 md:col-span-2 flex items-center justify-between p-4 bg-oklch-0.23-0.04-270/60 rounded-xl border border-oklch-0.32-0.08-270/30">
                    <div>
                      <Label htmlFor="isPublished" className="text-oklch-0.8-0.15-200">立即发布</Label>
                      <p className="text-sm text-oklch-0.55-0.1-270">开启后课程将立即对学生可见</p>
                    </div>
                    <Switch
                      id="isPublished"
                      checked={formData.isPublished}
                      onCheckedChange={(checked) => setFormData({ ...formData, isPublished: checked })}
                    />
                  </div>
                </div>
              </TabsContent>

              {/* ==================== 课程内容 ==================== */}
              <TabsContent value="content" className="space-y-6 mt-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-semibold text-oklch-0.9-0.2-150">课程章节</h3>
                    <p className="text-oklch-0.55-0.1-270 text-sm">添加课程章节和课时内容</p>
                  </div>
                  <Button 
                    type="button" 
                    variant="ghost" 
                    onClick={addChapter}
                    className="text-oklch-0.85-0.15-200 hover:text-oklch-0.9-0.25-150 hover:bg-oklch-0.25-0.05-270/50"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    添加章节
                  </Button>
                </div>

                {formData.chapters.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-3xl flex items-center justify-center mx-auto mb-6">
                      <Video className="h-10 w-10 text-oklch-0.55-0.1-270" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-oklch-0.8-0.15-200">
                      还没有添加章节
                    </h3>
                    <p className="text-oklch-0.55-0.1-270 mb-6 max-w-md mx-auto">
                      点击上方按钮添加第一个章节，开始构建你的课程内容
                    </p>
                    <Button 
                      type="button" 
                      variant="ghost" 
                      onClick={addChapter}
                      className="text-oklch-0.85-0.15-200 hover:text-oklch-0.9-0.25-150 hover:bg-oklch-0.25-0.05-270/50"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      添加章节
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {formData.chapters.map((chapter, chapterIndex) => (
                      <Card key={chapter.id} className="glass-card border-0">
                        <CardHeader className="pb-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3 flex-1">
                              <div className="w-8 h-8 bg-gradient-to-br from-pink-500/20 to-purple-500/20 rounded-lg flex items-center justify-center text-pink-300 font-bold">
                                {chapterIndex + 1}
                              </div>
                              <Input
                                value={chapter.title}
                                onChange={(e) => updateChapter(chapter.id, e.target.value)}
                                className="bg-transparent border-none text-oklch-0.9-0.2-150 font-medium p-0 h-auto focus:ring-0"
                                placeholder="章节标题"
                              />
                            </div>
                            <div className="flex items-center space-x-2">
                              <Button 
                                type="button" 
                                variant="ghost" 
                                size="sm"
                                onClick={() => addLesson(chapter.id)}
                                className="text-oklch-0.75-0.1-270 hover:text-oklch-0.9-0.25-150 hover:bg-oklch-0.25-0.05-270/50"
                              >
                                <Plus className="h-4 w-4 mr-1" />
                                课时
                              </Button>
                              <Button 
                                type="button" 
                                variant="ghost" 
                                size="sm"
                                onClick={() => deleteChapter(chapter.id)}
                                className="text-oklch-0.6-0.1-270 hover:text-red-400 hover:bg-red-500/10"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </CardHeader>
                        
                        {chapter.lessons.length > 0 && (
                          <CardContent className="pt-0">
                            <div className="space-y-4 pl-11">
                              {chapter.lessons.map((lesson, lessonIndex) => (
                                <div key={lesson.id} className="p-4 rounded-xl bg-oklch-0.23-0.04-270/40 border border-oklch-0.32-0.08-270/30">
                                  <div className="flex items-start justify-between mb-4">
                                    <div className="flex items-start space-x-3 flex-1">
                                      <div className="w-8 h-8 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg flex items-center justify-center text-pink-300 font-bold flex-shrink-0">
                                        {lessonIndex + 1}
                                      </div>
                                      <div className="flex-1 space-y-2">
                                        <Input
                                          value={lesson.title}
                                          onChange={(e) => updateLesson(chapter.id, lesson.id, { title: e.target.value })}
                                          className="bg-transparent border-b border-oklch-0.32-0.08-270/30 text-oklch-0.9-0.2-150 p-0 h-8 focus:ring-0 focus:border-pink-500/50 text-base font-medium"
                                          placeholder="课时名称（点击编辑）"
                                        />
                                        <div className="flex items-center space-x-4">
                                          <div className="flex items-center space-x-2">
                                            <Clock className="h-4 w-4 text-oklch-0.55-0.1-270" />
                                            <Input
                                              value={lesson.duration}
                                              onChange={(e) => updateLesson(chapter.id, lesson.id, { duration: e.target.value })}
                                              className="w-24 bg-transparent border-b border-oklch-0.32-0.08-270/30 text-oklch-0.7-0.1-270 p-0 h-7 text-xs focus:ring-0 focus:border-pink-500/50"
                                              placeholder="时长"
                                            />
                                          </div>
                                          <div className="flex items-center space-x-2 flex-1">
                                            <Video className="h-4 w-4 text-oklch-0.55-0.1-270" />
                                            <Input
                                              value={lesson.videoUrl || ''}
                                              onChange={(e) => updateLesson(chapter.id, lesson.id, { videoUrl: e.target.value })}
                                              className="bg-transparent border-b border-oklch-0.32-0.08-270/30 text-oklch-0.7-0.1-270 p-0 h-7 text-xs focus:ring-0 focus:border-pink-500/50"
                                              placeholder="视频URL（可选）"
                                            />
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <Button 
                                      type="button" 
                                      variant="ghost" 
                                      size="sm"
                                      onClick={() => deleteLesson(chapter.id, lesson.id)}
                                      className="text-oklch-0.5-0.1-270 hover:text-red-400 hover:bg-red-500/10 h-8 w-8 p-0 flex-shrink-0"
                                    >
                                      <Trash2 className="h-4 w-4" />
                                    </Button>
                                  </div>
                                  
                                  {/* 课时资料上传区域 */}
                                  <div className="mt-4">
                                    <div className="flex items-center justify-between mb-3">
                                      <div>
                                        <Label className="text-oklch-0.75-0.1-270 text-sm flex items-center">
                                          <FileText className="h-4 w-4 mr-2 text-purple-400" />
                                          课时资料（视频、PPT、Word、PDF等）
                                        </Label>
                                        <p className="text-xs text-yellow-400 mt-1 flex items-center">
                                          ⚠️ 支持格式：MP4, WebM, PDF, DOC, DOCX, PPT, PPTX, XLS, XLSX, ZIP, TXT等
                                        </p>
                                      </div>
                                    </div>
                                    
                                    {/* 小的拖放上传区域 */}
                                    <div 
                                      className="border-2 border-dashed border-oklch-0.32-0.08-270/50 rounded-lg p-4 hover:border-pink-500/50 hover:bg-pink-500/5 transition-all cursor-pointer"
                                      onClick={() => {
                                        const input = document.createElement('input');
                                        input.type = 'file';
                                        input.accept = '.pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.zip,.rar,.txt,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation,video/*';
                                        input.onchange = (e) => {
                                          const files = (e.target as HTMLInputElement).files;
                                          if (files && files.length > 0) {
                                            addLessonMaterial(chapter.id, lesson.id, files[0]);
                                          }
                                        };
                                        input.click();
                                      }}
                                    >
                                      <div className="flex items-center justify-center space-x-2">
                                        <Upload className="h-4 w-4 text-oklch-0.55-0.1-270" />
                                        <span className="text-sm text-oklch-0.55-0.1-270">
                                          点击或拖拽文件到这里
                                        </span>
                                      </div>
                                    </div>
                                    
                                    {/* 已添加的资料列表 */}
                                    {(lesson as any).materials?.length > 0 && (
                                      <div className="mt-3 space-y-2">
                                        {(lesson as any).materials.map((material: any) => (
                                          <div key={material.id} className="flex items-center justify-between p-3 bg-oklch-0.23-0.04-270/60 rounded-lg border border-oklch-0.32-0.08-270/30">
                                            <div className="flex items-center space-x-3 flex-1 min-w-0">
                                              <div className="w-8 h-8 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                                                <FileText className="h-4 w-4 text-blue-400" />
                                              </div>
                                              <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium text-oklch-0.85-0.15-200 truncate">
                                                  {material.name}
                                                </p>
                                                <p className="text-xs text-oklch-0.55-0.1-270">
                                                  {material.size}
                                                </p>
                                              </div>
                                            </div>
                                            <Button 
                                              type="button" 
                                              variant="ghost" 
                                              size="sm"
                                              onClick={() => deleteLessonMaterial(chapter.id, lesson.id, material.id)}
                                              className="text-oklch-0.5-0.1-270 hover:text-red-400 hover:bg-red-500/10 h-7 w-7 p-0 flex-shrink-0"
                                            >
                                              <Trash2 className="h-3.5 w-3.5" />
                                            </Button>
                                          </div>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        )}
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>

              {/* ==================== 课件资料 ==================== */}
              <TabsContent value="materials" className="space-y-6 mt-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-semibold text-oklch-0.9-0.2-150">课件资料</h3>
                    <p className="text-oklch-0.55-0.1-270 text-sm">
                      拖拽文件到下方区域，支持 PDF、Word、PPT、视频等格式
                    </p>
                  </div>
                </div>

                {/* 文件上传区域 */}
                <FileUpload
                  accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.zip,.rar,.txt,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation,video/*"
                  multiple={true}
                  maxFiles={20}
                  onFilesSelected={(files) => {
                    // 为每个上传的文件创建一个资料条目
                    files.forEach((file) => {
                      const fileExt = file.name.split('.').pop()?.toLowerCase() || 'other';
                      let type = 'other';
                      if (fileExt === 'pdf') type = 'pdf';
                      else if (fileExt === 'doc' || fileExt === 'docx') type = 'doc';
                      else if (fileExt === 'ppt' || fileExt === 'pptx') type = 'ppt';
                      else if (file.type.startsWith('video/')) type = 'video';
                      
                      // 计算文件大小
                      const sizes = ['Bytes', 'KB', 'MB', 'GB'];
                      let size = file.size;
                      let sizeIndex = 0;
                      while (size >= 1024 && sizeIndex < sizes.length - 1) {
                        size /= 1024;
                        sizeIndex++;
                      }
                      const formattedSize = `${size.toFixed(2)} ${sizes[sizeIndex]}`;
                      
                      const newMaterial: CourseMaterial = {
                        id: `material-${Date.now()}-${Math.random()}`,
                        name: file.name,
                        type,
                        size: formattedSize,
                        url: URL.createObjectURL(file), // 创建本地预览URL
                      };
                      
                      setFormData({
                        ...formData,
                        materials: [...formData.materials, newMaterial],
                      });
                    });
                  }}
                />

                {/* 已添加的资料列表 */}
                {formData.materials.length > 0 && (
                  <div className="mt-6 space-y-3">
                    <div className="flex items-center justify-between text-sm text-oklch-0.6-0.1-270">
                      <span>已添加 {formData.materials.length} 个资料</span>
                    </div>
                    <div className="space-y-3">
                      {formData.materials.map((material) => (
                        <div key={material.id} className="flex items-center justify-between p-4 border border-oklch-0.32-0.08-270/30 rounded-xl hover:bg-oklch-0.23-0.04-270/50 transition-colors">
                          <div className="flex items-center space-x-4 flex-1">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-lg flex items-center justify-center">
                              <FileText className="h-5 w-5 text-blue-400" />
                            </div>
                            <div className="flex-1 space-y-1">
                              <Input
                                value={material.name}
                                onChange={(e) => updateMaterial(material.id, { name: e.target.value })}
                                className="bg-transparent border-none text-oklch-0.85-0.15-200 p-0 h-auto focus:ring-0"
                                placeholder="资料名称"
                              />
                              <div className="flex items-center space-x-3 text-xs text-oklch-0.55-0.1-270">
                                <Select
                                  value={material.type}
                                  onValueChange={(value) => updateMaterial(material.id, { type: value })}
                                >
                                  <SelectTrigger className="w-24 h-6 bg-oklch-0.23-0.04-270/60 border-oklch-0.32-0.08-270/50 text-xs p-0">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent className="bg-oklch-0.18-0.02-270 border-oklch-0.32-0.08-270/50">
                                    <SelectItem value="pdf">PDF</SelectItem>
                                    <SelectItem value="doc">Word</SelectItem>
                                    <SelectItem value="ppt">PPT</SelectItem>
                                    <SelectItem value="video">视频</SelectItem>
                                    <SelectItem value="other">其他</SelectItem>
                                  </SelectContent>
                                </Select>
                                <span className="px-2">{material.size}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2 ml-4">
                            <Button 
                              type="button" 
                              variant="ghost" 
                              size="sm"
                              onClick={() => deleteMaterial(material.id)}
                              className="text-oklch-0.5-0.1-270 hover:text-red-400 hover:bg-red-500/10"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* 底部操作按钮 */}
        <div className="flex items-center justify-between">
          <Link href="/teacher">
            <Button variant="ghost" className="text-oklch-0.85-0.15-200 hover:text-oklch-0.9-0.25-150 hover:bg-oklch-0.25-0.05-270/50">
              取消
            </Button>
          </Link>
          <div className="flex items-center space-x-4">
            <Button 
              type="button" 
              variant="secondary" 
              onClick={handleSaveDraft}
              disabled={isLoading}
              className="bg-oklch-0.25-0.05-270/80 border border-oklch-0.32-0.08-270/50 hover:bg-oklch-0.28-0.08-290/80 text-oklch-0.9-0.2-150"
            >
              <Save className="h-4 w-4 mr-2" />
              {isLoading ? '保存中...' : '保存草稿'}
            </Button>
            <Button 
              type="submit" 
              className="gradient-btn text-oklch-0.145-0-0"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="flex items-center">
                  <div className="w-5 h-5 border-2 border-oklch-0.145-0-0 border-t-transparent rounded-full animate-spin mr-2"></div>
                  {isEditMode ? '更新中...' : '创建中...'}
                </span>
              ) : (
                <span className="flex items-center">
                  <Save className="h-4 w-4 mr-2" />
                  {isEditMode ? '更新课程' : '创建课程'}
                </span>
              )}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
