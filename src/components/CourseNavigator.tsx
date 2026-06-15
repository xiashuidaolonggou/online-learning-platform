'use client';

import { useState } from 'react';
import { 
  BookOpen, 
  CheckCircle, 
  Circle, 
  Video, 
  FileText, 
  FileSpreadsheet,
  File,
  Clock
} from 'lucide-react';
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from '@/components/ui/accordion';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';

// 兼容的类型定义
interface CompatibleCourseChapter {
  id: string;
  title: string;
  lessons: CompatibleCourseLesson[];
  order?: number;
}

interface CompatibleCourseLesson {
  id: string;
  title: string;
  duration: string;
  videoUrl?: string;
  description?: string;
  isFree?: boolean;
  order?: number;
  materials?: CompatibleCourseMaterial[];
  isCompleted?: boolean;
}

interface CompatibleCourseMaterial {
  id: string;
  name: string;
  type: string;
  size: string;
  url?: string;
}

interface CourseNavigatorProps {
  chapters: CompatibleCourseChapter[];
  currentLessonId?: string;
  onLessonSelect?: (lesson: any, chapter: any) => void;
  className?: string;
  title?: string;
}

// 获取资料类型图标
const getMaterialIcon = (type: string, size: number = 16) => {
  const typeLower = type.toLowerCase();
  if (typeLower.includes('video') || typeLower === 'mp4' || typeLower === 'webm') {
    return <Video className={`h-${size} w-${size} text-blue-400`} />;
  }
  if (typeLower.includes('pdf')) {
    return <FileText className={`h-${size} w-${size} text-red-400`} />;
  }
  if (typeLower.includes('doc') || typeLower.includes('word')) {
    return <FileText className={`h-${size} w-${size} text-blue-500`} />;
  }
  if (typeLower.includes('ppt') || typeLower.includes('powerpoint')) {
    return <FileText className={`h-${size} w-${size} text-orange-400`} />;
  }
  if (typeLower.includes('xls') || typeLower.includes('excel') || typeLower.includes('spreadsheet')) {
    return <FileSpreadsheet className={`h-${size} w-${size} text-green-400`} />;
  }
  return <File className={`h-${size} w-${size} text-oklch-0.5-0.1-270`} />;
};

// 获取课时的主要资料类型（用于显示图标）
const getLessonPrimaryMaterial = (lesson: CompatibleCourseLesson): string | null => {
  if (!lesson.materials || lesson.materials.length === 0) return null;
  
  // 优先返回视频
  const videoMaterial = lesson.materials.find(m => 
    m.type.toLowerCase().includes('video') || 
    m.type.toLowerCase().includes('mp4')
  );
  if (videoMaterial) return 'video';
  
  // 其次返回PDF
  const pdfMaterial = lesson.materials.find(m => m.type.toLowerCase().includes('pdf'));
  if (pdfMaterial) return 'pdf';
  
  // 返回第一个资料类型
  return lesson.materials[0].type;
};

// 计算课程完成进度
const calculateProgress = (chapters: CompatibleCourseChapter[]): { completed: number; total: number } => {
  let completed = 0;
  let total = 0;
  
  chapters.forEach(chapter => {
    chapter.lessons.forEach(lesson => {
      total++;
      if (lesson.isCompleted) {
        completed++;
      }
    });
  });
  
  return { completed, total };
};

export function CourseNavigator({ 
  chapters, 
  currentLessonId, 
  onLessonSelect, 
  className = '',
  title = '课程目录'
}: CourseNavigatorProps) {
  // 默认展开第一个章节
  const [expandedChapters, setExpandedChapters] = useState<string[]>(() => {
    if (chapters.length > 0) {
      return [chapters[0].id];
    }
    return [];
  });
  
  const { completed, total } = calculateProgress(chapters);
  const progressPercentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  // 切换章节展开状态
  const toggleChapter = (chapterId: string) => {
    setExpandedChapters(prev => {
      if (prev.includes(chapterId)) {
        return prev.filter(id => id !== chapterId);
      } else {
        return [...prev, chapterId];
      }
    });
  };

  // 处理课时点击
  const handleLessonClick = (lesson: CompatibleCourseLesson, chapter: CompatibleCourseChapter) => {
    onLessonSelect?.(lesson, chapter);
  };

  return (
    <div className={`flex flex-col h-full ${className}`}>
      {/* 标题区域 */}
      <div className="p-4 border-b border-oklch-0.32-0.08-270/50 bg-oklch-0.23-0.04-270/60">
        <div className="flex items-center space-x-2 mb-3">
          <BookOpen className="h-5 w-5 text-pink-400" />
          <h3 className="font-semibold text-oklch-0.9-0.2-150">{title}</h3>
        </div>
        
        {/* 进度条 */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-oklch-0.6-0.1-270">学习进度</span>
            <span className="font-medium text-oklch-0.85-0.15-200">
              {completed}/{total} · {progressPercentage}%
            </span>
          </div>
          <div className="h-2 bg-oklch-0.23-0.04-270 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-pink-500 to-purple-500 rounded-full transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* 目录列表 */}
      <ScrollArea className="flex-1">
        <div className="p-4">
          {chapters.length === 0 ? (
            // 空状态
            <div className="text-center py-8">
              <div className="w-12 h-12 bg-oklch-0.23-0.04-270 rounded-full flex items-center justify-center mx-auto mb-3">
                <BookOpen className="h-6 w-6 text-oklch-0.5-0.1-270" />
              </div>
              <p className="text-sm text-oklch-0.5-0.1-270">暂无课程内容</p>
            </div>
          ) : (
            // 章节列表
            <Accordion 
              type="multiple" 
              value={expandedChapters}
              onValueChange={setExpandedChapters}
              className="space-y-2"
            >
              {chapters.map((chapter, chapterIndex) => {
                const chapterCompletedCount = chapter.lessons.filter(l => l.isCompleted).length;
                const chapterTotalCount = chapter.lessons.length;
                const chapterProgress = chapterTotalCount > 0 
                  ? Math.round((chapterCompletedCount / chapterTotalCount) * 100) 
                  : 0;
                
                return (
                  <AccordionItem 
                    key={chapter.id} 
                    value={chapter.id}
                    className="border border-oklch-0.32-0.08-270/30 rounded-xl overflow-hidden bg-oklch-0.23-0.04-270/40"
                  >
                    <AccordionTrigger className="px-4 py-3 hover:bg-oklch-0.23-0.04-270/60 transition-colors hover:no-underline">
                      <div className="flex items-center justify-between w-full pr-4">
                        <div className="flex items-center space-x-3">
                          {/* 章节序号 */}
                          <div className="w-8 h-8 bg-gradient-to-br from-pink-500/20 to-purple-500/20 rounded-lg flex items-center justify-center text-pink-300 font-bold text-sm flex-shrink-0">
                            {chapterIndex + 1}
                          </div>
                          
                          <div className="text-left">
                            <div className="flex items-center space-x-2">
                              <h4 className="font-medium text-oklch-0.9-0.2-150 text-sm">
                                {chapter.title}
                              </h4>
                              {chapterProgress === 100 && (
                                <Badge className="bg-green-500/20 text-green-400 border-green-500/30 text-xs">
                                  已完成
                                </Badge>
                              )}
                            </div>
                            <p className="text-xs text-oklch-0.5-0.1-270">
                              {chapterCompletedCount}/{chapterTotalCount} 小节
                            </p>
                          </div>
                        </div>
                        
                        {/* 章节进度条 */}
                        <div className="w-24">
                          <div className="h-1.5 bg-oklch-0.23-0.04-270 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-pink-500 to-purple-500 rounded-full"
                              style={{ width: `${chapterProgress}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </AccordionTrigger>
                    
                    <AccordionContent className="px-4 pb-4">
                      <div className="space-y-1 ml-11">
                        {chapter.lessons.map((lesson, lessonIndex) => {
                          const primaryMaterialType = getLessonPrimaryMaterial(lesson);
                          const isActive = lesson.id === currentLessonId;
                          
                          return (
                            <button
                              key={lesson.id}
                              onClick={() => handleLessonClick(lesson, chapter)}
                              className={`w-full text-left p-3 rounded-lg transition-all ${
                                isActive 
                                  ? 'bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-500/30' 
                                  : 'hover:bg-oklch-0.23-0.04-270/60'
                              }`}
                            >
                              <div className="flex items-center space-x-3">
                                {/* 完成状态 */}
                                <div className="flex-shrink-0">
                                  {lesson.isCompleted ? (
                                    <CheckCircle className="h-4 w-4 text-green-400" />
                                  ) : (
                                    <Circle className="h-4 w-4 text-oklch-0.4-0.1-270" />
                                  )}
                                </div>
                                
                                {/* 资料类型图标 */}
                                <div className="flex-shrink-0">
                                  {primaryMaterialType ? (
                                    getMaterialIcon(primaryMaterialType)
                                  ) : (
                                    <FileText className="h-4 w-4 text-oklch-0.5-0.1-270" />
                                  )}
                                </div>
                                
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center justify-between">
                                    <p className={`text-sm font-medium truncate ${
                                      isActive ? 'text-pink-300' : 'text-oklch-0.8-0.15-200'
                                    }`}>
                                      {lesson.title}
                                    </p>
                                  </div>
                                  <div className="flex items-center space-x-2 mt-1">
                                    {lesson.duration && (
                                      <span className="text-xs text-oklch-0.5-0.1-270 flex items-center">
                                        <Clock className="h-3 w-3 mr-1" />
                                        {lesson.duration}
                                      </span>
                                    )}
                                    {lesson.materials && lesson.materials.length > 0 && (
                                      <span className="text-xs text-oklch-0.5-0.1-270">
                                        {lesson.materials.length} 个资料
                                      </span>
                                    )}
                                    {lesson.isFree && (
                                      <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 text-xs">
                                        免费
                                      </Badge>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
