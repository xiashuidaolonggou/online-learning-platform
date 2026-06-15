export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'student' | 'teacher';
}

// 课程章节类型
export interface CourseChapter {
  id: string;
  title: string;
  lessons: CourseLesson[];
  order?: number;
}

// 课程课时类型
export interface CourseLesson {
  id: string;
  title: string;
  duration: string;
  videoUrl?: string;
  description?: string;
  isFree?: boolean;
  order?: number;
  materials?: CourseMaterial[];
}

// 课程资料类型
export interface CourseMaterial {
  id: string;
  name: string;
  type: string;
  size: string;
  url?: string;
}

// 学习资料类型 - 新版
export type MaterialType = 'video' | 'pdf' | 'word' | 'powerpoint' | 'excel' | 'image' | 'other';

// 小节（Section）类型 - 章节下的具体内容节点（新版）
export interface CourseSection {
  id: string;
  title: string;
  order: number;
  description?: string;
  duration?: string;
  materials: CourseMaterial[];
  isCompleted?: boolean;
  isFree?: boolean;
}

// 章节（Chapter）类型（新版）
export interface CourseChapterV2 {
  id: string;
  title: string;
  order: number;
  description?: string;
  sections: CourseSection[];
  isExpanded?: boolean;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  teacher: User;
  category: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  duration: string;
  price: number;
  enrolledCount: number;
  rating: number;
  isPublished: boolean;
  chapters?: CourseChapter[];
  materials?: CourseMaterial[];
  createdAt: string;
  updatedAt: string;
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  description: string;
  videoUrl: string;
  duration: string;
  order: number;
  materials: Material[];
  isCompleted?: boolean;
}

export interface Material {
  id: string;
  name: string;
  type: 'pdf' | 'doc' | 'ppt' | 'video' | 'other';
  url: string;
  size: string;
}

export interface Assignment {
  id: string;
  courseId: string;
  title: string;
  description: string;
  dueDate: string;
  totalPoints: number;
  type: 'assignment' | 'exam';
  questions: Question[];
}

export interface Question {
  id: string;
  title: string;
  type: 'multiple-choice' | 'true-false' | 'short-answer' | 'essay';
  options?: string[];
  correctAnswer?: string;
  points: number;
}

export interface Submission {
  id: string;
  assignmentId: string;
  studentId: string;
  answers: Record<string, string>;
  score?: number;
  gradedAt?: string;
  feedback?: string;
  submittedAt: string;
}

export interface Enrollment {
  id: string;
  courseId: string;
  studentId: string;
  progress: number;
  enrolledAt: string;
  completedAt?: string;
  lastAccessedAt: string;
  totalStudyTime: number;
}

export interface Discussion {
  id: string;
  courseId: string;
  author: User;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  replies: DiscussionReply[];
  likes: string[]; // 用户ID数组
}

export interface DiscussionReply {
  id: string;
  discussionId: string;
  author: User;
  content: string;
  createdAt: string;
  likes: string[]; // 用户ID数组
}

export interface Certificate {
  id: string;
  courseId: string;
  studentId: string;
  courseTitle: string;
  studentName: string;
  issueDate: string;
  certificateNumber: string;
}

export interface LearningReport {
  studentId: string;
  courseId: string;
  totalStudyTime: number;
  completionRate: number;
  assignmentScores: { [key: string]: number };
  averageScore: number;
  strengths: string[];
  areasForImprovement: string[];
  generatedAt: string;
}
