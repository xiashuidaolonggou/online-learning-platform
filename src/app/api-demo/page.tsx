'use client';

import { useState, useEffect } from 'react';
import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { 
  User, 
  Lock, 
  Mail, 
  Plus, 
  Trash2, 
  Edit2, 
  CheckCircle2, 
  AlertCircle,
  LogOut,
  ListTodo
} from 'lucide-react';
import { authApi } from '@/lib/auth-api';
import { todoApi } from '@/lib/todo-api';
import { Todo, User as UserType } from '@/lib/api-client';

export default function ApiDemoPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<UserType | null>(null);
  const [todos, setTodos] = useState<Todo[]>([]);
  
  // 认证表单状态
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [registerUsername, setRegisterUsername] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  
  // Todo表单状态
  const [newTodoTitle, setNewTodoTitle] = useState('');
  const [newTodoDescription, setNewTodoDescription] = useState('');
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [editTodoTitle, setEditTodoTitle] = useState('');
  const [editTodoDescription, setEditTodoDescription] = useState('');

  // 检查登录状态
  useEffect(() => {
    const currentUser = authApi.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
      loadTodos();
    }
  }, []);

  // 加载待办事项
  const loadTodos = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await todoApi.getTodos();
      setTodos(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : '加载待办事项失败');
    } finally {
      setIsLoading(false);
    }
  };

  // 登录
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      setError(null);
      const response = await authApi.login(loginUsername, loginPassword);
      authApi.saveAuth(response);
      setUser(response.user);
      setLoginUsername('');
      setLoginPassword('');
      loadTodos();
    } catch (err) {
      setError(err instanceof Error ? err.message : '登录失败');
    } finally {
      setIsLoading(false);
    }
  };

  // 注册
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      setError(null);
      const response = await authApi.register(registerUsername, registerEmail, registerPassword);
      authApi.saveAuth(response);
      setUser(response.user);
      setRegisterUsername('');
      setRegisterEmail('');
      setRegisterPassword('');
    } catch (err) {
      setError(err instanceof Error ? err.message : '注册失败');
    } finally {
      setIsLoading(false);
    }
  };

  // 登出
  const handleLogout = () => {
    authApi.logout();
    setUser(null);
    setTodos([]);
  };

  // 创建待办事项
  const handleCreateTodo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodoTitle.trim()) return;
    
    try {
      setIsLoading(true);
      setError(null);
      const newTodo = await todoApi.createTodo({
        title: newTodoTitle,
        description: newTodoDescription || undefined,
      });
      setTodos([newTodo, ...todos]);
      setNewTodoTitle('');
      setNewTodoDescription('');
    } catch (err) {
      setError(err instanceof Error ? err.message : '创建待办事项失败');
    } finally {
      setIsLoading(false);
    }
  };

  // 更新待办事项
  const handleUpdateTodo = async () => {
    if (!editingTodo || !editTodoTitle.trim()) return;
    
    try {
      setIsLoading(true);
      setError(null);
      const updatedTodo = await todoApi.updateTodo(editingTodo.id, {
        title: editTodoTitle,
        description: editTodoDescription,
      });
      setTodos(todos.map(t => t.id === editingTodo.id ? updatedTodo : t));
      setEditingTodo(null);
      setEditTodoTitle('');
      setEditTodoDescription('');
    } catch (err) {
      setError(err instanceof Error ? err.message : '更新待办事项失败');
    } finally {
      setIsLoading(false);
    }
  };

  // 删除待办事项
  const handleDeleteTodo = async (id: number) => {
    if (!confirm('确定要删除这个待办事项吗？')) return;
    
    try {
      setIsLoading(true);
      setError(null);
      await todoApi.deleteTodo(id);
      setTodos(todos.filter(t => t.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : '删除待办事项失败');
    } finally {
      setIsLoading(false);
    }
  };

  // 切换待办事项完成状态
  const handleToggleTodo = async (todo: Todo) => {
    try {
      setIsLoading(true);
      setError(null);
      const updatedTodo = await todoApi.toggleTodo(todo);
      setTodos(todos.map(t => t.id === todo.id ? updatedTodo : t));
    } catch (err) {
      setError(err instanceof Error ? err.message : '更新待办事项失败');
    } finally {
      setIsLoading(false);
    }
  };

  // 开始编辑
  const startEdit = (todo: Todo) => {
    setEditingTodo(todo);
    setEditTodoTitle(todo.title);
    setEditTodoDescription(todo.description || '');
  };

  // 取消编辑
  const cancelEdit = () => {
    setEditingTodo(null);
    setEditTodoTitle('');
    setEditTodoDescription('');
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 页面标题 */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-4 text-black apple-title">
            API 对接演示
          </h1>
          <p className="text-gray-500 apple-subtitle">
            用户认证与 TodoList API 接口对接演示
          </p>
        </div>

        {/* 错误提示 */}
        {error && (
          <Card className="mb-6 border-red-200 bg-red-50">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-2">
                <AlertCircle className="h-5 w-5 text-red-600" />
                <p className="text-red-600">{error}</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* 已登录状态 */}
        {user ? (
          <div className="space-y-8">
            {/* 用户信息 */}
            <Card className="apple-card">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                      <User className="h-6 w-6 text-gray-600" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{user.username}</CardTitle>
                      <CardDescription>{user.email}</CardDescription>
                    </div>
                  </div>
                  <Button 
                    variant="ghost" 
                    onClick={handleLogout}
                    className="text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    退出
                  </Button>
                </div>
              </CardHeader>
            </Card>

            {/* TodoList */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold text-black flex items-center">
                  <ListTodo className="h-6 w-6 mr-2" />
                  待办事项
                </h2>
                <Badge className="apple-badge">
                  {todos.filter(t => t.completed).length} / {todos.length} 已完成
                </Badge>
              </div>

              {/* 创建待办事项表单 */}
              <Card className="apple-card">
                <CardHeader>
                  <CardTitle className="text-lg">添加新待办</CardTitle>
                </CardHeader>
                <form onSubmit={handleCreateTodo}>
                  <CardContent className="space-y-4">
                    <Input
                      placeholder="待办事项标题"
                      value={newTodoTitle}
                      onChange={(e) => setNewTodoTitle(e.target.value)}
                      className="apple-input"
                    />
                    <Textarea
                      placeholder="描述（可选）"
                      value={newTodoDescription}
                      onChange={(e) => setNewTodoDescription(e.target.value)}
                      className="apple-input min-h-[80px]"
                    />
                  </CardContent>
                  <CardFooter>
                    <Button 
                      type="submit" 
                      className="apple-btn"
                      disabled={isLoading || !newTodoTitle.trim()}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      添加
                    </Button>
                  </CardFooter>
                </form>
              </Card>

              {/* 待办事项列表 */}
              <div className="space-y-3">
                {todos.length === 0 ? (
                  <Card className="apple-card">
                    <CardContent className="py-12 text-center">
                      <ListTodo className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500">暂无待办事项，添加一个开始吧！</p>
                    </CardContent>
                  </Card>
                ) : (
                  todos.map((todo) => (
                    <Card key={todo.id} className="apple-card">
                      <CardContent className="pt-6">
                        {editingTodo?.id === todo.id ? (
                          // 编辑模式
                          <div className="space-y-4">
                            <Input
                              value={editTodoTitle}
                              onChange={(e) => setEditTodoTitle(e.target.value)}
                              className="apple-input"
                            />
                            <Textarea
                              value={editTodoDescription}
                              onChange={(e) => setEditTodoDescription(e.target.value)}
                              className="apple-input min-h-[80px]"
                            />
                            <div className="flex items-center space-x-2">
                              <Button 
                                onClick={handleUpdateTodo}
                                className="apple-btn"
                                disabled={isLoading}
                              >
                                保存
                              </Button>
                              <Button 
                                variant="ghost"
                                onClick={cancelEdit}
                                className="apple-btn-secondary"
                              >
                                取消
                              </Button>
                            </div>
                          </div>
                        ) : (
                          // 查看模式
                          <div className="flex items-start space-x-4">
                            <Checkbox
                              checked={todo.completed}
                              onCheckedChange={() => handleToggleTodo(todo)}
                              disabled={isLoading}
                              className="mt-1"
                            />
                            <div className="flex-1 min-w-0">
                              <h3 className={`font-medium ${todo.completed ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
                                {todo.title}
                              </h3>
                              {todo.description && (
                                <p className="text-sm text-gray-500 mt-1">{todo.description}</p>
                              )}
                              <p className="text-xs text-gray-400 mt-2">
                                创建于: {new Date(todo.created_at).toLocaleDateString('zh-CN')}
                              </p>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => startEdit(todo)}
                                disabled={isLoading}
                                className="text-gray-400 hover:text-gray-600 hover:bg-gray-100"
                              >
                                <Edit2 className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleDeleteTodo(todo.id)}
                                disabled={isLoading}
                                className="text-gray-400 hover:text-red-600 hover:bg-red-50"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </div>
          </div>
        ) : (
          // 未登录状态
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-gray-100">
              <TabsTrigger value="login" className="data-[state=active]:bg-white data-[state=active]:text-black">
                登录
              </TabsTrigger>
              <TabsTrigger value="register" className="data-[state=active]:bg-white data-[state=active]:text-black">
                注册
              </TabsTrigger>
            </TabsList>

            {/* 登录 */}
            <TabsContent value="login">
              <Card className="apple-card">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <User className="h-5 w-5 mr-2" />
                    用户登录
                  </CardTitle>
                  <CardDescription>输入你的账号密码登录系统</CardDescription>
                </CardHeader>
                <form onSubmit={handleLogin}>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">用户名</label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          type="text"
                          placeholder="请输入用户名"
                          value={loginUsername}
                          onChange={(e) => setLoginUsername(e.target.value)}
                          className="apple-input pl-10"
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">密码</label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          type="password"
                          placeholder="请输入密码"
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                          className="apple-input pl-10"
                          required
                        />
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button 
                      type="submit" 
                      className="apple-btn w-full"
                      disabled={isLoading}
                    >
                      {isLoading ? '登录中...' : '登录'}
                    </Button>
                  </CardFooter>
                </form>
              </Card>
            </TabsContent>

            {/* 注册 */}
            <TabsContent value="register">
              <Card className="apple-card">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <User className="h-5 w-5 mr-2" />
                    用户注册
                  </CardTitle>
                  <CardDescription>创建一个新账号</CardDescription>
                </CardHeader>
                <form onSubmit={handleRegister}>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">用户名</label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          type="text"
                          placeholder="请输入用户名"
                          value={registerUsername}
                          onChange={(e) => setRegisterUsername(e.target.value)}
                          className="apple-input pl-10"
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">邮箱</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          type="email"
                          placeholder="请输入邮箱"
                          value={registerEmail}
                          onChange={(e) => setRegisterEmail(e.target.value)}
                          className="apple-input pl-10"
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">密码</label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          type="password"
                          placeholder="请输入密码"
                          value={registerPassword}
                          onChange={(e) => setRegisterPassword(e.target.value)}
                          className="apple-input pl-10"
                          required
                        />
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button 
                      type="submit" 
                      className="apple-btn w-full"
                      disabled={isLoading}
                    >
                      {isLoading ? '注册中...' : '注册'}
                    </Button>
                  </CardFooter>
                </form>
              </Card>
            </TabsContent>
          </Tabs>
        )}

        {/* API文档说明 */}
        <Card className="apple-card mt-12">
          <CardHeader>
            <CardTitle>API 接口说明</CardTitle>
            <CardDescription>本演示对接以下接口</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="font-medium text-gray-900">用户认证</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• POST /api/auth/register - 用户注册</li>
                  <li>• POST /api/auth/login - 用户登录</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium text-gray-900">待办事项</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• GET /api/todos - 获取列表</li>
                  <li>• POST /api/todos - 创建待办</li>
                  <li>• PUT /api/todos/:id - 更新待办</li>
                  <li>• DELETE /api/todos/:id - 删除待办</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
