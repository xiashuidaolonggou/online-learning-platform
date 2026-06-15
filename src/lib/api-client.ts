// API客户端配置
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

// Django JWT Token key
const TOKEN_KEY = 'auth_token';
const REFRESH_KEY = 'refresh_token';

// 存储和获取token的工具函数
export const getToken = (): string | null => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('auth_token');
};

export const setToken = (token: string): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem('auth_token', token);
};

export const removeToken = (): void => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('auth_token');
};

// 通用API请求函数
export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const token = getToken();

  const headers: Record<string, string> = {
    'Content-Type': 'application/json; charset=utf-8',
    ...(options.headers as Record<string, string>),
  };

  // 如果有token，添加到请求头
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const config: RequestInit = {
    ...options,
    headers,
  };

  try {
    const response = await fetch(url, config);
    
    // 处理401未授权
    if (response.status === 401) {
      removeToken();
      // 可以在这里触发重定向到登录页
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
      throw new Error('Unauthorized');
    }

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error || 'API request failed');
    }

    return data;
  } catch (error) {
    console.error('API request error:', error);
    throw error;
  }
}

// 用户类型定义
export interface User {
  id: number;
  username: string;
  email: string;
}

// 认证响应类型
export interface AuthResponse {
  message: string;
  token: string;
  user: User;
}

// Todo类型定义
export interface Todo {
  id: number;
  user_id: number;
  title: string;
  description?: string;
  completed: boolean;
  created_at: string;
  updated_at: string;
}

// 创建Todo请求类型
export interface CreateTodoRequest {
  title: string;
  description?: string;
}

// 更新Todo请求类型
export interface UpdateTodoRequest {
  title?: string;
  description?: string;
  completed?: boolean;
}
