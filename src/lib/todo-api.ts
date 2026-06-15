import { apiRequest, Todo, CreateTodoRequest, UpdateTodoRequest } from './api-client';

// TodoList相关API
export const todoApi = {
  /**
   * 获取待办事项列表
   */
  getTodos: async (): Promise<Todo[]> => {
    return apiRequest<Todo[]>('/api/todos', {
      method: 'GET',
    });
  },

  /**
   * 获取单个待办事项详情
   */
  getTodo: async (id: number): Promise<Todo> => {
    return apiRequest<Todo>(`/api/todos/${id}`, {
      method: 'GET',
    });
  },

  /**
   * 创建待办事项
   */
  createTodo: async (data: CreateTodoRequest): Promise<Todo> => {
    return apiRequest<Todo>('/api/todos', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  /**
   * 更新待办事项
   */
  updateTodo: async (id: number, data: UpdateTodoRequest): Promise<Todo> => {
    return apiRequest<Todo>(`/api/todos/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  /**
   * 删除待办事项
   */
  deleteTodo: async (id: number): Promise<{ message: string }> => {
    return apiRequest<{ message: string }>(`/api/todos/${id}`, {
      method: 'DELETE',
    });
  },

  /**
   * 切换待办事项完成状态
   */
  toggleTodo: async (todo: Todo): Promise<Todo> => {
    return todoApi.updateTodo(todo.id, {
      completed: !todo.completed,
    });
  },
};
