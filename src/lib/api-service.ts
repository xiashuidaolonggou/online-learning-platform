// API Service Layer - connects React frontend to Django backend
import { apiRequest, getToken } from './api-client';

const API = '/api';

// ==================== Auth ====================
export const authService = {
  register: (data: { username: string; email: string; password: string; role: string }) =>
    apiRequest(`${API}/auth/register/`, { method: 'POST', body: JSON.stringify(data) }),

  login: (data: { username: string; password: string }) =>
    apiRequest(`${API}/auth/login/`, { method: 'POST', body: JSON.stringify(data) }),

  getMe: () => apiRequest(`${API}/auth/me/`),
};

// ==================== Courses ====================
export const courseService = {
  list: (params?: string) => apiRequest(`${API}/courses/${params ? '?' + params : ''}`),

  getById: (id: number) => apiRequest(`${API}/courses/${id}/`),

  create: (data: { title: string; description: string; category: string; difficulty: string; duration: number; price: number; status?: string; cover_image?: string }) =>
    apiRequest(`${API}/courses/`, { method: 'POST', body: JSON.stringify(data) }),

  update: (id: number, data: any) =>
    apiRequest(`${API}/courses/${id}/`, { method: 'PATCH', body: JSON.stringify(data) }),

  delete: (id: number) =>
    apiRequest(`${API}/courses/${id}/`, { method: 'DELETE' }),

  myCourses: () => apiRequest(`${API}/courses/my/`),
};

// ==================== Chapters ====================
export const chapterService = {
  listByCourse: (courseId: number) => apiRequest(`${API}/courses/${courseId}/chapters/`),

  getById: (id: number) => apiRequest(`${API}/chapters/${id}/`),

  create: (courseId: number, data: { title: string; description?: string; order_num: number }) =>
    apiRequest(`${API}/courses/${courseId}/chapters/`, { method: 'POST', body: JSON.stringify(data) }),

  update: (id: number, data: any) =>
    apiRequest(`${API}/chapters/${id}/`, { method: 'PATCH', body: JSON.stringify(data) }),

  delete: (id: number) =>
    apiRequest(`${API}/chapters/${id}/`, { method: 'DELETE' }),
};

// ==================== Lessons ====================
export const lessonService = {
  listByChapter: (chapterId: number) => apiRequest(`${API}/chapters/${chapterId}/lessons/`),

  getById: (id: number) => apiRequest(`${API}/lessons/${id}/`),

  create: (chapterId: number, data: { title: string; content?: string; video_url?: string; duration: number; lesson_type: string; order_num: number }) =>
    apiRequest(`${API}/chapters/${chapterId}/lessons/`, { method: 'POST', body: JSON.stringify(data) }),

  update: (id: number, data: any) =>
    apiRequest(`${API}/lessons/${id}/`, { method: 'PATCH', body: JSON.stringify(data) }),

  delete: (id: number) =>
    apiRequest(`${API}/lessons/${id}/`, { method: 'DELETE' }),
};

// ==================== Enrollments ====================
export const enrollmentService = {
  list: () => apiRequest(`${API}/enrollments/`),

  getById: (id: number) => apiRequest(`${API}/enrollments/${id}/`),

  enroll: (courseId: number) =>
    apiRequest(`${API}/enrollments/`, { method: 'POST', body: JSON.stringify({ course: courseId, status: 'active', progress: 0 }) }),

  update: (id: number, data: { progress?: number; status?: string }) =>
    apiRequest(`${API}/enrollments/${id}/`, { method: 'PATCH', body: JSON.stringify(data) }),

  delete: (id: number) =>
    apiRequest(`${API}/enrollments/${id}/`, { method: 'DELETE' }),
};

// ==================== Discussions ====================
export const discussionService = {
  listByCourse: (courseId: number) => apiRequest(`${API}/courses/${courseId}/discussions/`),

  getById: (id: number) => apiRequest(`${API}/discussions/${id}/`),

  create: (courseId: number, data: { title: string; content: string }) =>
    apiRequest(`${API}/courses/${courseId}/discussions/`, { method: 'POST', body: JSON.stringify(data) }),

  update: (id: number, data: any) =>
    apiRequest(`${API}/discussions/${id}/`, { method: 'PATCH', body: JSON.stringify(data) }),

  delete: (id: number) =>
    apiRequest(`${API}/discussions/${id}/`, { method: 'DELETE' }),
};

// ==================== Assignments ====================
export const assignmentService = {
  listByCourse: (courseId: number) => apiRequest(`${API}/courses/${courseId}/assignments/`),

  getById: (id: number) => apiRequest(`${API}/assignments/${id}/`),

  create: (courseId: number, data: { title: string; description: string; deadline: string; total_score: number }) =>
    apiRequest(`${API}/courses/${courseId}/assignments/`, { method: 'POST', body: JSON.stringify(data) }),

  delete: (id: number) => apiRequest(`${API}/assignments/${id}/`, { method: 'DELETE' }),
};

// ==================== Submissions ====================
export const submissionService = {
  list: () => apiRequest(`${API}/submissions/`),

  submit: (data: { assignment: number; content: string }) =>
    apiRequest(`${API}/submissions/`, { method: 'POST', body: JSON.stringify(data) }),
};

// ==================== Notifications ====================
export const notificationService = {
  list: () => apiRequest(`${API}/notifications/`),

  markRead: (id: number) =>
    apiRequest(`${API}/notifications/${id}/`, { method: 'PATCH', body: JSON.stringify({ is_read: true }) }),
};

// ==================== Stats ====================
export const statsService = {
  get: () => apiRequest(`${API}/stats/`),
};