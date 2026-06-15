import { apiRequest, AuthResponse, User, setToken, removeToken } from './api-client';

// 认证相关API
export const authApi = {
  /**
   * 用户注册
   */
  register: async (username: string, email: string, password: string, role?: string): Promise<AuthResponse> => {
    return apiRequest<AuthResponse>('/api/auth/register/', {
      method: 'POST',
      body: JSON.stringify({ username, email, password, role: role || 'student' }),
    });
  },

  /**
   * 用户登录
   */
  login: async (username: string, password: string): Promise<AuthResponse> => {
    return apiRequest<AuthResponse>('/api/auth/login/', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });
  },

  /**
   * 保存登录状态
   */
  saveAuth: (response: { token: string; user: User }): void => {
    setToken(response.token);
    // 也可以保存用户信息
    if (typeof window !== 'undefined') {
      localStorage.setItem('auth_user', JSON.stringify(response.user));
    }
  },

  /**
   * 清除认证状态
   */
  clearAuth: (): void => {
    removeToken();
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_user');
    }
  },

  /**
   * 获取认证状态
   */
  getAuth: (): { token: string; user: User } | null => {
    if (typeof window === 'undefined') return null;
    const token = localStorage.getItem('auth_token');
    const userStr = localStorage.getItem('auth_user');
    if (!token || !userStr) return null;
    try {
      return {
        token,
        user: JSON.parse(userStr)
      };
    } catch {
      return null;
    }
  },

  /**
   * 登出
   */
  logout: (): void => {
    removeToken();
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_user');
    }
  },

  /**
   * 获取当前用户
   */
  getCurrentUser: (): User | null => {
    if (typeof window === 'undefined') return null;
    const userStr = localStorage.getItem('auth_user');
    if (!userStr) return null;
    try {
      return JSON.parse(userStr);
    } catch {
      return null;
    }
  },

  /**
   * 检查是否已登录
   */
  isAuthenticated: (): boolean => {
    if (typeof window === 'undefined') return false;
    return !!localStorage.getItem('auth_token');
  },
};
