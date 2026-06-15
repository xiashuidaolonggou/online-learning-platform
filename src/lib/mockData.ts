import { Course, User, Lesson, Assignment, Discussion, Certificate, Enrollment, LearningReport, CourseChapter, CourseLesson, CourseMaterial } from '@/types';

export const mockTeachers: User[] = [
  {
    id: 't1',
    name: '张教授',
    email: 'zhang@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=teacher1',
    role: 'teacher',
  },
  {
    id: 't2',
    name: '李博士',
    email: 'li@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=teacher2',
    role: 'teacher',
  },
];

export const mockStudents: User[] = [
  {
    id: 's1',
    name: '王同学',
    email: 'wang@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=student1',
    role: 'student',
  },
  {
    id: 's2',
    name: '赵同学',
    email: 'zhao@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=student2',
    role: 'student',
  },
];

// 为Python课程添加章节和课时数据
const pythonChapters: CourseChapter[] = [
  {
    id: 'ch1',
    title: '第一章：Python基础入门',
    order: 1,
    lessons: [
      {
        id: 'cl1',
        title: 'Python环境搭建',
        description: '学习如何安装Python配置开发环境',
        order: 1,
        duration: '30分钟',
        materials: [
          { id: 'cm1', name: '安装指南.pdf', type: 'pdf', url: '#', size: '2MB' },
        ],
        videoUrl: 'https://example.com/video1.mp4',
      },
      {
        id: 'cl2',
        title: '变量与数据类型',
        description: '学习Python的基本变量和数据类型',
        order: 2,
        duration: '45分钟',
        materials: [],
        videoUrl: 'https://example.com/video2.mp4',
      },
      {
        id: 'cl3',
        title: '控制流程',
        description: '学习if语句、循环等控制流程',
        order: 3,
        duration: '50分钟',
        materials: [
          { id: 'cm2', name: '练习代码.py', type: 'other', url: '#', size: '5KB' },
        ],
        videoUrl: 'https://example.com/video3.mp4',
      },
    ],
  },
];

export const mockCourses: Course[] = [
  {
    id: 'c1',
    title: 'Python编程入门到精通',
    description: '从零开始学习Python编程，掌握基础语法、数据结构、面向对象编程等核心概念，适合零基础学员。',
    thumbnail: 'https://picsum.photos/seed/course1/400/300',
    teacher: mockTeachers[0],
    category: '编程开发',
    level: 'beginner',
    duration: '40小时',
    price: 299,
    enrolledCount: 1256,
    rating: 4.8,
    isPublished: true,
    createdAt: '2024-01-15',
    updatedAt: '2024-02-20',
    chapters: pythonChapters,
  },
  {
    id: 'c2',
    title: 'Web前端开发实战',
    description: '学习HTML、CSS、JavaScript、React等前端技术，打造现代化Web应用。',
    thumbnail: 'https://picsum.photos/seed/course2/400/300',
    teacher: mockTeachers[1],
    category: '编程开发',
    level: 'intermediate',
    duration: '60小时',
    price: 399,
    enrolledCount: 892,
    rating: 4.9,
    isPublished: true,
    createdAt: '2024-01-20',
    updatedAt: '2024-02-25',
    chapters: [],
  },
  {
    id: 'c3',
    title: '数据分析与机器学习',
    description: '使用Python进行数据分析，学习Pandas、NumPy、Scikit-learn等库，入门机器学习。',
    thumbnail: 'https://picsum.photos/seed/course3/400/300',
    teacher: mockTeachers[0],
    category: '数据科学',
    level: 'advanced',
    duration: '80小时',
    price: 599,
    enrolledCount: 456,
    rating: 4.7,
    isPublished: true,
    createdAt: '2024-02-01',
    updatedAt: '2024-02-28',
    chapters: [],
  },
];

export const mockLessons: Lesson[] = [
  {
    id: 'l1',
    courseId: 'c1',
    title: 'Python环境搭建',
    description: '学习如何安装Python配置开发环境',
    videoUrl: 'https://example.com/video1.mp4',
    duration: '30分钟',
    order: 1,
    materials: [
      { id: 'm1', name: '安装指南.pdf', type: 'pdf', url: '#', size: '2MB' },
    ],
    isCompleted: true,
  },
  {
    id: 'l2',
    courseId: 'c1',
    title: '变量与数据类型',
    description: '学习Python的基本变量和数据类型',
    videoUrl: 'https://example.com/video2.mp4',
    duration: '45分钟',
    order: 2,
    materials: [],
    isCompleted: true,
  },
  {
    id: 'l3',
    courseId: 'c1',
    title: '控制流程',
    description: '学习if语句、循环等控制流程',
    videoUrl: 'https://example.com/video3.mp4',
    duration: '50分钟',
    order: 3,
    materials: [
      { id: 'm2', name: '练习代码.py', type: 'other', url: '#', size: '5KB' },
    ],
    isCompleted: false,
  },
];

export const mockAssignments: Assignment[] = [
  {
    id: 'a1',
    courseId: 'c1',
    title: '第一章作业：基础语法',
    description: '完成以下基础语法练习题，巩固第一章所学内容。',
    dueDate: '2024-03-15',
    totalPoints: 100,
    type: 'assignment',
    questions: [
      {
        id: 'q1',
        title: 'Python中用于定义变量的关键字是？',
        type: 'multiple-choice',
        options: ['var', 'let', '不需要关键字', 'define'],
        correctAnswer: '不需要关键字',
        points: 20,
      },
      {
        id: 'q2',
        title: '以下哪个是Python的列表？',
        type: 'multiple-choice',
        options: ['(1, 2, 3)', '[1, 2, 3]', '{1, 2, 3}', '1, 2, 3'],
        correctAnswer: '[1, 2, 3]',
        points: 20,
      },
      {
        id: 'q3',
        title: 'Python是强类型语言。',
        type: 'true-false',
        correctAnswer: 'true',
        points: 20,
      },
      {
        id: 'q4',
        title: '简述Python中列表和元组的区别。',
        type: 'short-answer',
        points: 40,
      },
    ],
  },
];

export const mockDiscussions: Discussion[] = [
  {
    id: 'd1',
    courseId: 'c1',
    author: mockStudents[0],
    title: '关于Python环境搭建的问题',
    content: '大家好，我在安装Python时遇到了一些问题，请问有没有同学可以帮忙解答一下？',
    createdAt: '2024-02-25',
    updatedAt: '2024-02-26',
    likes: ['s2'],
    replies: [
      {
        id: 'dr1',
        discussionId: 'd1',
        author: mockTeachers[0],
        content: '你好，请问具体遇到了什么问题呢？可以详细描述一下吗？',
        createdAt: '2024-02-25',
        likes: ['s1', 's2'],
      },
      {
        id: 'dr2',
        discussionId: 'd1',
        author: mockStudents[1],
        content: '我也遇到过类似问题，后来按照官方文档安装就解决了！',
        createdAt: '2024-02-26',
        likes: [],
      },
    ],
  },
  {
    id: 'd2',
    courseId: 'c1',
    author: mockStudents[1],
    title: 'Python列表和元组的区别',
    content: '正在学习Python数据结构，想请教一下列表和元组在实际使用中的区别是什么？',
    createdAt: '2024-02-28',
    updatedAt: '2024-02-28',
    likes: [],
    replies: [],
  },
];

export const mockEnrollments: Enrollment[] = [
  {
    id: 'e1',
    courseId: 'c1',
    studentId: 's1',
    progress: 35,
    enrolledAt: '2024-02-01',
    lastAccessedAt: '2024-02-28',
    totalStudyTime: 180,
  },
];

export const mockCertificates: Certificate[] = [
  {
    id: 'cert1',
    courseId: 'c2',
    studentId: 's1',
    courseTitle: 'Web前端开发实战',
    studentName: '王同学',
    issueDate: '2024-01-30',
    certificateNumber: 'CERT-2024-001234',
  },
];

export const mockLearningReport: LearningReport = {
  studentId: 's1',
  courseId: 'c1',
  totalStudyTime: 180,
  completionRate: 35,
  assignmentScores: {},
  averageScore: 0,
  strengths: ['学习态度积极', '按时完成课程'],
  areasForImprovement: ['需要多做练习', '建议参加讨论区互动'],
  generatedAt: '2024-02-28',
};

export const getCurrentUser = (): User => mockStudents[0];

export const getCourses = (): Course[] => mockCourses;

export const getCourseById = (id: string): Course | undefined => mockCourses.find(c => c.id === id);

export const getLessonsByCourseId = (courseId: string): Lesson[] => mockLessons.filter(l => l.courseId === courseId);

export const getAssignmentsByCourseId = (courseId: string): Assignment[] => mockAssignments.filter(a => a.courseId === courseId);

export const getDiscussionsByCourseId = (courseId: string): Discussion[] => mockDiscussions.filter(d => d.courseId === courseId);
