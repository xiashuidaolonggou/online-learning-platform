'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { User, Lock, Mail, GraduationCap, Briefcase, Eye, EyeOff, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import { useApp } from '@/context/AppContext';

export default function LoginPage() {
  const router = useRouter();
  const { login, register } = useApp();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [selectedRole, setSelectedRole] = useState<'student' | 'teacher'>('student');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [registerName, setRegisterName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [registerConfirmPassword, setRegisterConfirmPassword] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault(); if (!loginEmail || !loginPassword) { alert('请填写邮箱和密码'); return; }
    setIsLoading(true);
    try { const success = await login(loginEmail, loginPassword, selectedRole); if (success) router.push(selectedRole === 'teacher' ? '/teacher' : '/'); else alert('登录失败，请检查邮箱和密码'); } finally { setIsLoading(false); }
  };
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault(); if (!registerName || !registerEmail || !registerPassword || !registerConfirmPassword) { alert('请填写所有必填字段'); return; }
    if (registerPassword !== registerConfirmPassword) { alert('两次输入的密码不一致'); return; }
    if (registerPassword.length < 6) { alert('密码长度不能少于6位'); return; }
    setIsLoading(true);
    try { const success = await register(registerName, registerEmail, registerPassword, selectedRole); if (success) router.push(selectedRole === 'teacher' ? '/teacher' : '/'); else alert('注册失败，该邮箱可能已被注册'); } finally { setIsLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 bg-background">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <div className="w-16 h-16 premium-icon-container flex items-center justify-center mx-auto mb-4"><GraduationCap className="h-8 w-8" /></div>
          <h1 className="text-2xl font-semibold text-foreground tracking-wide" style={{ fontFamily: 'var(--font-serif)' }}>智慧学堂</h1>
          <p className="text-sm text-muted-foreground mt-2">在线课程学习平台</p>
        </div>
        <div className="flex justify-center mb-6">
          <div className="premium-card p-1 flex">
            {(['student', 'teacher'] as const).map((role) => { const isActive = selectedRole === role; const Icon = role === 'student' ? GraduationCap : Briefcase; return (<button key={role} onClick={() => setSelectedRole(role)} className={`flex items-center px-5 py-2 text-xs font-medium transition-all ${isActive ? 'bg-foreground text-background' : 'text-muted-foreground hover:text-foreground'}`}><Icon className="h-3.5 w-3.5 mr-2" />{role === 'student' ? '学员' : '教师'}</button>); })}
          </div>
        </div>
        <Card className="premium-card border-border"><CardContent className="p-8">
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'login' | 'register')}>
            <TabsList className="premium-card p-1 w-full mb-8"><TabsTrigger value="login" className="flex-1 text-xs data-[state=active]:bg-secondary data-[state=active]:text-foreground px-4 py-2">登录</TabsTrigger><TabsTrigger value="register" className="flex-1 text-xs data-[state=active]:bg-secondary data-[state=active]:text-foreground px-4 py-2">注册</TabsTrigger></TabsList>
            <TabsContent value="login">
              <form onSubmit={handleLogin} className="space-y-5">
                <div className="space-y-2"><Label className="text-xs text-muted-foreground">邮箱</Label><div className="relative"><Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" /><Input type="email" placeholder="your@email.com" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} className="pl-10 premium-input text-sm" /></div></div>
                <div className="space-y-2"><Label className="text-xs text-muted-foreground">密码</Label><div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" /><Input type={showPassword ? 'text' : 'password'} placeholder="········" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} className="pl-10 pr-10 premium-input text-sm" /><button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">{showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button></div></div>
                <Button type="submit" className="w-full premium-btn text-xs h-11" disabled={isLoading}>{isLoading ? '登录中...' : <><Sparkles className="mr-2 h-4 w-4" />立即登录</>}</Button>
              </form>
            </TabsContent>
            <TabsContent value="register">
              <form onSubmit={handleRegister} className="space-y-4">
                <div className="space-y-2"><Label className="text-xs text-muted-foreground">姓名 <span className="text-destructive">*</span></Label><div className="relative"><User className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" /><Input placeholder="你的真实姓名" value={registerName} onChange={(e) => setRegisterName(e.target.value)} className="pl-10 premium-input text-sm" /></div></div>
                <div className="space-y-2"><Label className="text-xs text-muted-foreground">邮箱 <span className="text-destructive">*</span></Label><div className="relative"><Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" /><Input type="email" placeholder="your@email.com" value={registerEmail} onChange={(e) => setRegisterEmail(e.target.value)} className="pl-10 premium-input text-sm" /></div></div>
                <div className="space-y-2"><Label className="text-xs text-muted-foreground">密码 <span className="text-destructive">*</span></Label><div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" /><Input type={showPassword ? 'text' : 'password'} placeholder="至少6位密码" value={registerPassword} onChange={(e) => setRegisterPassword(e.target.value)} className="pl-10 pr-10 premium-input text-sm" /><button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">{showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button></div></div>
                <div className="space-y-2"><Label className="text-xs text-muted-foreground">确认密码 <span className="text-destructive">*</span></Label><div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" /><Input type={showPassword ? 'text' : 'password'} placeholder="再次输入密码" value={registerConfirmPassword} onChange={(e) => setRegisterConfirmPassword(e.target.value)} className="pl-10 premium-input text-sm" /></div></div>
                <Button type="submit" className="w-full premium-btn text-xs h-11" disabled={isLoading}>{isLoading ? '注册中...' : <><Sparkles className="mr-2 h-4 w-4" />创建账号</>}</Button>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent></Card>
        <p className="text-center text-xs text-muted-foreground mt-6">注册即表示同意服务条款和隐私政策</p>
      </div>
    </div>
  );
}