'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Course, Enrollment, Certificate, Discussion, DiscussionReply, CourseChapter, CourseLesson, CourseMaterial } from '@/types';
import { getCurrentUser, getCourses, mockEnrollments, mockCertificates, mockTeachers, mockStudents, mockDiscussions } from '@/lib/mockData';
import { courseService, discussionService, enrollmentService } from '@/lib/api-service';
import { authApi } from '@/lib/auth-api';

// 扩展AppContextType
interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  isAuthenticated: boolean;
  userRole: 'student' | 'teacher' | null;
  login: (email: string, password: string, role: 'student' | 'teacher') => Promise<boolean>;
  register: (name: string, email: string, password: string, role: 'student' | 'teacher') => Promise<boolean>;
  logout: () => void;
  courses: Course[];
  enrollments: Enrollment[];
  certificates: Certificate[];
  discussions: Discussion[];
  enrollCourse: (courseId: string) => void;
  unenrollCourse: (courseId: string) => void;
  isEnrolled: (courseId: string) => boolean;
  getEnrollment: (courseId: string) => Enrollment | undefined;
  // 教师功能
  getCourseStudents: (courseId: string) => User[];
  getTeacherCourses: (teacherId: string) => Course[];
  // 课程管理功能
  createCourse: (courseData: Partial<Course>) => Course;
  updateCourse: (courseId: string, courseData: Partial<Course>) => void;
  deleteCourse: (courseId: string) => void;
  // 草稿功能
  draftCourses: Course[];
  saveDraft: (courseData: Partial<Course>) => void;
  getDraft: (courseId: string) => Course | undefined;
  deleteDraft: (courseId: string) => void;
  publishDraft: (courseId: string) => void;
  // 讨论区功能
  addDiscussion: (courseId: string, title: string, content: string) => void;
  addReply: (discussionId: string, content: string) => void;
  deleteReply: (discussionId: string, replyId: string) => void;
  toggleDiscussionLike: (discussionId: string) => void;
  toggleReplyLike: (discussionId: string, replyId: string) => void;
  isLikedDiscussion: (discussionId: string) => boolean;
  isLikedReply: (discussionId: string, replyId: string) => boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// localStorage keys
const STORAGE_KEYS = {
  USER: 'eduplatform_user',
  ENROLLMENTS: 'eduplatform_enrollments',
  DISCUSSIONS: 'eduplatform_discussions',
};

// 扩展localStorage keys
const EXTENDED_STORAGE_KEYS = {
  ...STORAGE_KEYS,
  TEACHER_COURSES: 'eduplatform_teacher_courses',
  DRAFT_COURSES: 'eduplatform_draft_courses',
};

export function AppProvider({ children }: { children: ReactNode }) {
  // 从localStorage初始化数据
  const [user, setUser] = useState<User | null>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEYS.USER);
      return saved ? JSON.parse(saved) : null;
    }
    return null;
  });
  
  // 原始课程（可编辑）
  
// Transform Django API course to frontend Course type
function transformApiCourse(apiCourse: any): Course {
  const instructorDetail = apiCourse.instructor_detail || {};
  return {
    id: String(apiCourse.id),
    title: apiCourse.title,
    description: apiCourse.description || '',
    thumbnail: apiCourse.cover_image || 'https://picsum.photos/seed/' + apiCourse.id + '/400/300',
    teacher: {
      id: String(instructorDetail.id || apiCourse.instructor),
      name: instructorDetail.username || '未知教师',
      email: instructorDetail.email || '',
      avatar: instructorDetail.avatar || '',
      role: instructorDetail.role || 'teacher',
    },
    category: apiCourse.category || '',
    level: apiCourse.difficulty || 'beginner',
    duration: apiCourse.duration ? Math.floor(apiCourse.duration / 60) + '小时' : '未知',
    price: Number(apiCourse.price) || 0,
    enrolledCount: apiCourse.student_count || 0,
    rating: Number(apiCourse.rating) || 5.0,
    isPublished: apiCourse.status === 'published',
    createdAt: apiCourse.created_at || '',
    updatedAt: apiCourse.updated_at || apiCourse.created_at || '',
  };
}

// Fetch courses from Django API, fallback to mockData
async function fetchApiCourses(): Promise<Course[]> {
  try {
    const data: any = await courseService.list();
    if (data && data.results && Array.isArray(data.results)) {
      return data.results.map(transformApiCourse);
    }
    if (Array.isArray(data)) {
      return data.map(transformApiCourse);
    }
    return [];
  } catch (e) {
    console.warn('Failed to fetch courses from API, using mock data:', e);
    return [];
  }
}


  const [baseCourses, setBaseCourses] = useState<Course[]>(() => {
    const initialCourses = getCourses();
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('eduplatform_base_courses');
      return saved ? JSON.parse(saved) : initialCourses;
    }
    return initialCourses;
  });
  
  // 教师创建的课程
  const [teacherCourses, setTeacherCourses] = useState<Course[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(EXTENDED_STORAGE_KEYS.TEACHER_COURSES);
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });
  
  // 草稿课程
  const [draftCourses, setDraftCourses] = useState<Course[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(EXTENDED_STORAGE_KEYS.DRAFT_COURSES);
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });
  
  // 合并所有课程
  const courses = [...baseCourses, ...teacherCourses];
  
  const [enrollments, setEnrollments] = useState<Enrollment[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEYS.ENROLLMENTS);
      return saved ? JSON.parse(saved) : mockEnrollments;
    }
    return mockEnrollments;
  });
  
  const [certificates, setCertificates] = useState<Certificate[]>(mockCertificates);
  
  const [discussions, setDiscussions] = useState<Discussion[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEYS.DISCUSSIONS);
      return saved ? JSON.parse(saved) : mockDiscussions;
    }
    return mockDiscussions;
  });

  // 持久化用户数据
  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.USER);
    }
  }, [user]);
  // Fetch courses from API on mount
  // Fetch courses and discussions from API on mount
  useEffect(() => {
    async function loadData() {
      const apiCourses = await fetchApiCourses();
      if (apiCourses.length > 0) {
        setBaseCourses(apiCourses);
        
        const allDiscs: Discussion[] = [];
        for (const c of apiCourses) {
          try {
            const data: any = await discussionService.listByCourse(Number(c.id));
            const list = Array.isArray(data) ? data : (data?.results || []);
            for (const d of list) {
              allDiscs.push({
                id: String(d.id),
                courseId: String(d.course),
                author: {
                  id: String(d.user_detail?.id || d.user),
                  name: d.user_detail?.username || 'Unknown',
                  email: d.user_detail?.email || '',
                  avatar: d.user_detail?.avatar || '',
                  role: d.user_detail?.role || 'student',
                },
                title: d.title,
                content: d.content,
                createdAt: d.created_at?.split('T')[0] || '',
                updatedAt: d.updated_at?.split('T')[0] || '',
                likes: [],
                replies: (d.replies || []).map((r: any) => ({
                  id: String(r.id),
                  discussionId: String(r.parent || d.id),
                  author: {
                    id: String(r.user_detail?.id || r.user),
                    name: r.user_detail?.username || 'Unknown',
                    email: r.user_detail?.email || '',
                    avatar: r.user_detail?.avatar || '',
                    role: r.user_detail?.role || 'student',
                  },
                  content: r.content,
                  createdAt: r.created_at?.split('T')[0] || '',
                  likes: [],
                })),
              });
            }
          } catch (e) { /* skip */ }
        }
        if (allDiscs.length > 0) {
          setDiscussions(allDiscs);
        }

        // Fetch enrollments
        try {
          const enrollData: any = await enrollmentService.list();
          const enrollList = Array.isArray(enrollData) ? enrollData : (enrollData?.results || []);
          const mappedEnrolls: Enrollment[] = enrollList.map((e: any) => ({
            id: String(e.id),
            courseId: String(e.course),
            studentId: String(e.student),
            progress: e.progress || 0,
            enrolledAt: e.enrolled_at?.split('T')[0] || '',
            completedAt: e.completed_at?.split('T')[0] || '',
            lastAccessedAt: e.enrolled_at?.split('T')[0] || '',
            totalStudyTime: 0,
          }));
          if (mappedEnrolls.length > 0) {
            setEnrollments(mappedEnrolls);
          }
        } catch (e) { console.warn('Failed to fetch enrollments:', e); }

        // Fetch certificates
        try {
          const certResp = await fetch('http://localhost:8000/api/certificates/');
          const certData = await certResp.json();
          const certList = Array.isArray(certData) ? certData : (certData?.results || []);
          if (certList.length > 0) {
            setCertificates(certList.map((c: any) => ({
              id: String(c.id),
              courseId: String(c.course),
              studentId: String(c.student),
              courseTitle: c.course_detail?.title || '',
              studentName: c.student_detail?.username || '',
              issueDate: c.issued_at?.split('T')[0] || '',
              certificateNumber: c.certificate_number || '',
            })));
          }
        } catch (e) { console.warn('Failed to fetch certificates:', e); }
      }
    }
    loadData();
  }, []);


  // 持久化报名数据
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ENROLLMENTS, JSON.stringify(enrollments));
  }, [enrollments]);

  // 持久化讨论区数据
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.DISCUSSIONS, JSON.stringify(discussions));
  }, [discussions]);

  // 持久化教师课程数据
  useEffect(() => {
    localStorage.setItem(EXTENDED_STORAGE_KEYS.TEACHER_COURSES, JSON.stringify(teacherCourses));
  }, [teacherCourses]);

  // 持久化基础课程数据
  useEffect(() => {
    localStorage.setItem('eduplatform_base_courses', JSON.stringify(baseCourses));
  }, [baseCourses]);

  // 持久化草稿课程数据
  useEffect(() => {
    localStorage.setItem(EXTENDED_STORAGE_KEYS.DRAFT_COURSES, JSON.stringify(draftCourses));
  }, [draftCourses]);

  const isAuthenticated = user !== null;
  const userRole = user?.role || null;

  const login = async (email: string, password: string, role: 'student' | 'teacher'): Promise<boolean> => {
    try {
      // 只使用真实API登录
      const response = await authApi.login(email, password);
      authApi.saveAuth(response);
      
      // 转换API返回的用户格式到我们的User类型
      const appUser: User = {
        id: response.user.id.toString(),
        name: response.user.username,
        email: response.user.email,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${response.user.email}`,
        role, // 保留用户选择的角色
      };
      
      setUser(appUser);
      return true;
    } catch (error) {
      console.error('Login failed:', error);
      // 登录失败，直接返回false
      return false;
    }
  };

  const register = async (name: string, email: string, password: string, role: 'student' | 'teacher'): Promise<boolean> => {
    try {
      // 只使用真实API注册
      const response = await authApi.register(name, email, password);
      authApi.saveAuth(response);
      
      // 转换API返回的用户格式到我们的User类型
      const appUser: User = {
        id: response.user.id.toString(),
        name: response.user.username,
        email: response.user.email,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${response.user.email}`,
        role, // 保留用户选择的角色
      };
      
      setUser(appUser);
      return true;
    } catch (error) {
      console.error('Register failed:', error);
      // 注册失败，直接返回false
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEYS.USER);
    authApi.clearAuth();
  };

  const enrollCourse = async (courseId: string) => {
    if (!user) return;
    
    // 检查是否已经报名
    const alreadyEnrolled = enrollments.some(e => e.courseId === courseId && e.studentId === user.id);
    if (alreadyEnrolled) return;
    
    const newEnrollment: Enrollment = {
      id: `e${Date.now()}`,
      courseId,
      studentId: user.id,
      progress: 0,
      enrolledAt: new Date().toISOString().split('T')[0],
      lastAccessedAt: new Date().toISOString().split('T')[0],
      totalStudyTime: 0,
    };
    setEnrollments([...enrollments, newEnrollment]);

    // Sync to API
    try {
      await enrollmentService.enroll(Number(courseId));
    } catch (e) { console.warn('Failed to sync enrollment:', e); }
  };

  const unenrollCourse = async (courseId: string) => {
    if (!user) return;
    
    // 移除报名记录
    setEnrollments(enrollments.filter(e => !(e.courseId === courseId && e.studentId === user.id)));

    // Sync to API - find enrollment ID and delete
    const enrollment = enrollments.find(e => e.courseId === courseId && e.studentId === user.id);
    if (enrollment) {
      try {
        await enrollmentService.delete(Number(enrollment.id));
      } catch (e) { console.warn('Failed to sync unenrollment:', e); }
    }
  };

  // ==================== 课程管理功能 ====================
  
  // 创建新课程
  const createCourse = (courseData: Partial<Course>): Course => {
    if (!user || user.role !== 'teacher') {
      throw new Error('只有教师可以创建课程');
    }
    
    const newCourse: Course = {
      id: `c${Date.now()}`,
      title: courseData.title || '未命名课程',
      description: courseData.description || '',
      thumbnail: courseData.thumbnail || 'https://picsum.photos/seed/newcourse/800/450',
      price: courseData.price || 0,
      category: courseData.category || '编程开发',
      level: courseData.level || 'beginner',
      duration: courseData.duration || '0小时',
      rating: 0,
      enrolledCount: 0,
      isPublished: courseData.isPublished !== undefined ? courseData.isPublished : true, // 默认发布
      teacher: user,
      chapters: courseData.chapters || [],
      materials: courseData.materials || [],
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
    };
    
    setTeacherCourses([...teacherCourses, newCourse]);
    return newCourse;
  };

  // 更新课程
  const updateCourse = (courseId: string, courseData: Partial<Course>) => {
    if (!user || user.role !== 'teacher') return;
    
    // 先检查是否在baseCourses中
    const isInBaseCourses = baseCourses.some(c => c.id === courseId);
    if (isInBaseCourses) {
      setBaseCourses(baseCourses.map(course => {
        if (course.id === courseId) {
          return {
            ...course,
            ...courseData,
            updatedAt: new Date().toISOString().split('T')[0],
          };
        }
        return course;
      }));
      return;
    }
    
    // 否则在teacherCourses中更新
    setTeacherCourses(teacherCourses.map(course => {
      if (course.id === courseId) {
        return {
          ...course,
          ...courseData,
          updatedAt: new Date().toISOString().split('T')[0],
        };
      }
      return course;
    }));
  };

  // 删除课程
  const deleteCourse = (courseId: string) => {
    if (!user || user.role !== 'teacher') return;
    
    setTeacherCourses(teacherCourses.filter(course => course.id !== courseId));
  };

  // ==================== 草稿功能 ====================
  
  // 保存草稿
  const saveDraft = (courseData: Partial<Course>) => {
    if (!user || user.role !== 'teacher') return;
    
    // 如果有ID，则更新现有草稿；否则创建新草稿
    if (courseData.id) {
      setDraftCourses(draftCourses.map(draft => {
        if (draft.id === courseData.id) {
          return {
            ...draft,
            ...courseData,
            updatedAt: new Date().toISOString().split('T')[0],
          };
        }
        return draft;
      }));
    } else {
      const newDraft: Course = {
        id: `draft-${Date.now()}`,
        title: courseData.title || '未命名草稿',
        description: courseData.description || '',
        thumbnail: courseData.thumbnail || 'https://picsum.photos/seed/draft/800/450',
        price: courseData.price || 0,
        category: courseData.category || '编程开发',
        level: courseData.level || 'beginner',
        duration: courseData.duration || '0小时',
        rating: 0,
        enrolledCount: 0,
        isPublished: false,
        teacher: user,
        chapters: courseData.chapters || [],
        materials: courseData.materials || [],
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0],
      };
      setDraftCourses([newDraft, ...draftCourses]);
    }
  };

  // 获取草稿
  const getDraft = (courseId: string): Course | undefined => {
    return draftCourses.find(draft => draft.id === courseId);
  };

  // 删除草稿
  const deleteDraft = (courseId: string) => {
    setDraftCourses(draftCourses.filter(draft => draft.id !== courseId));
  };

  // 发布草稿
  const publishDraft = (courseId: string) => {
    if (!user || user.role !== 'teacher') return;
    
    const draft = draftCourses.find(d => d.id === courseId);
    if (!draft) return;
    
    // 创建正式课程
    const publishedCourse: Course = {
      ...draft,
      id: `c${Date.now()}`,
      isPublished: true,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
    };
    
    // 添加到正式课程，删除草稿
    setTeacherCourses([publishedCourse, ...teacherCourses]);
    setDraftCourses(draftCourses.filter(d => d.id !== courseId));
  };

  const isEnrolled = (courseId: string) => {
    if (!user) return false;
    return enrollments.some(e => e.courseId === courseId && e.studentId === user.id);
  };

  const getEnrollment = (courseId: string) => {
    if (!user) return undefined;
    return enrollments.find(e => e.courseId === courseId && e.studentId === user.id);
  };

  // 教师功能：获取课程的学生列表
  const getCourseStudents = (courseId: string): User[] => {
    const courseEnrollments = enrollments.filter(e => e.courseId === courseId);
    const studentIds = courseEnrollments.map(e => e.studentId);
    // 从mockStudents和用户中查找
    const allStudents = [...mockStudents];
    if (user && user.role === 'student') {
      allStudents.push(user);
    }
    return allStudents.filter(s => studentIds.includes(s.id));
  };

  // 教师功能：获取教师的课程列表
  const getTeacherCourses = (teacherId: string): Course[] => {
    return courses.filter(c => c.teacher.id === teacherId);
  };

  // 讨论区功能：添加新讨论
  const addDiscussion = async (courseId: string, title: string, content: string) => {
    if (!user) return;
    
    const newDiscussion: Discussion = {
      id: `d${Date.now()}`,
      courseId,
      author: user,
      title,
      content,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      likes: [],
      replies: [],
    };
    setDiscussions([newDiscussion, ...discussions]);

    // Sync to Django API
    try {
      await discussionService.create(Number(courseId), { title, content });
    } catch (e) {
      console.warn("Failed to sync discussion to API:", e);
    }
  };

  // 讨论区功能：添加回复
  const addReply = (discussionId: string, content: string) => {
    if (!user) return;
    
    const newReply: DiscussionReply = {
      id: `dr${Date.now()}`,
      discussionId,
      author: user,
      content,
      createdAt: new Date().toISOString().split('T')[0],
      likes: [],
    };
    
    setDiscussions(discussions.map(d => {
      if (d.id === discussionId) {
        return {
          ...d,
          replies: [...d.replies, newReply],
          updatedAt: new Date().toISOString().split('T')[0],
        };
      }
      return d;
    }));
  };

  // 讨论区功能：删除回复（只能删除自己的回复）
  const deleteReply = (discussionId: string, replyId: string) => {
    if (!user) return;
    
    setDiscussions(discussions.map(d => {
      if (d.id === discussionId) {
        const replyToDelete = d.replies.find(r => r.id === replyId);
        // 只能删除自己的回复
        if (replyToDelete && replyToDelete.author.id === user.id) {
          return {
            ...d,
            replies: d.replies.filter(r => r.id !== replyId),
            updatedAt: new Date().toISOString().split('T')[0],
          };
        }
      }
      return d;
    }));
  };

  // 讨论区功能：切换讨论点赞
  const toggleDiscussionLike = (discussionId: string) => {
    if (!user) return;
    
    setDiscussions(discussions.map(d => {
      if (d.id === discussionId) {
        const alreadyLiked = d.likes.includes(user.id);
        return {
          ...d,
          likes: alreadyLiked 
            ? d.likes.filter(id => id !== user.id)
            : [...d.likes, user.id],
        };
      }
      return d;
    }));
  };

  // 讨论区功能：切换回复点赞
  const toggleReplyLike = (discussionId: string, replyId: string) => {
    if (!user) return;
    
    setDiscussions(discussions.map(d => {
      if (d.id === discussionId) {
        return {
          ...d,
          replies: d.replies.map(r => {
            if (r.id === replyId) {
              const alreadyLiked = r.likes.includes(user.id);
              return {
                ...r,
                likes: alreadyLiked 
                  ? r.likes.filter(id => id !== user.id)
                  : [...r.likes, user.id],
              };
            }
            return r;
          }),
        };
      }
      return d;
    }));
  };

  // 检查用户是否已点赞讨论
  const isLikedDiscussion = (discussionId: string): boolean => {
    if (!user) return false;
    const discussion = discussions.find(d => d.id === discussionId);
    return discussion ? discussion.likes.includes(user.id) : false;
  };

  // 检查用户是否已点赞回复
  const isLikedReply = (discussionId: string, replyId: string): boolean => {
    if (!user) return false;
    const discussion = discussions.find(d => d.id === discussionId);
    if (!discussion) return false;
    const reply = discussion.replies.find(r => r.id === replyId);
    return reply ? reply.likes.includes(user.id) : false;
  };

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        isAuthenticated,
        userRole,
        login,
        register,
        logout,
        courses,
        enrollments,
        certificates,
        discussions,
        enrollCourse,
        unenrollCourse,
        isEnrolled,
        getEnrollment,
        getCourseStudents,
        getTeacherCourses,
        // 课程管理功能
        createCourse,
        updateCourse,
        deleteCourse,
        // 草稿功能
        draftCourses,
        saveDraft,
        getDraft,
        deleteDraft,
        publishDraft,
        // 讨论区功能
        addDiscussion,
        addReply,
        deleteReply,
        toggleDiscussionLike,
        toggleReplyLike,
        isLikedDiscussion,
        isLikedReply,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
