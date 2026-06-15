'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { BookOpen, GraduationCap, LayoutDashboard, MessageSquare, Award, Menu, X, LogOut, User, BarChart3, Settings, Users, Bell, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { useApp } from '@/context/AppContext';

const studentNavItems = [
  { href: '/', label: '首页', icon: LayoutDashboard },
  { href: '/courses', label: '课程中心', icon: BookOpen },
  { href: '/my-learning', label: '我的学习', icon: GraduationCap },
  { href: '/discussions', label: '学习社区', icon: MessageSquare },
  { href: '/certificates', label: '成就证书', icon: Award },
];
const teacherNavItems = [
  { href: '/teacher', label: '工作台', icon: LayoutDashboard },
  { href: '/teacher/courses', label: '课程管理', icon: BookOpen },
  { href: '/teacher/students', label: '学生管理', icon: Users },
  { href: '/teacher/analytics', label: '数据分析', icon: BarChart3 },
  { href: '/discussions', label: '社区互动', icon: MessageSquare },
];

export function Navbar() {
  const pathname = usePathname(); const router = useRouter();
  const { user, isAuthenticated, userRole, logout } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const navItems = userRole === 'teacher' ? teacherNavItems : studentNavItems;
  if (pathname === '/login') return null;

  return (
    <nav className="sticky top-0 z-50 premium-nav">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href={userRole === 'teacher' ? '/teacher' : '/'} className="flex items-center space-x-3">
              <div className="w-9 h-9 premium-icon-container flex items-center justify-center"><GraduationCap className="h-5 w-5" /></div>
              <span className="text-base font-semibold tracking-wide text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>智慧学堂</span>
              {userRole && <Badge className="premium-badge ml-2 text-[0.55rem]">{userRole === 'teacher' ? '教师' : '学员'}</Badge>}
            </Link>
          </div>
          <div className="hidden lg:flex items-center space-x-1">
            {isAuthenticated ? (<>
              {navItems.map((item) => { const isActive = pathname === item.href; const Icon = item.icon; return (<Link key={item.href} href={item.href} className={`group relative px-3 py-2 text-xs font-medium transition-all duration-200 ${isActive ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'}`}><span className="flex items-center space-x-1.5"><Icon className="h-3.5 w-3.5" /><span>{item.label}</span></span>{isActive && <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-foreground" />}</Link>); })}
              <div className="w-px h-6 bg-border mx-3" />
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground hover:bg-secondary h-8 w-8"><Bell className="h-4 w-4" /></Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild><Button variant="ghost" className="relative h-8 px-2 hover:bg-secondary ml-1"><Avatar className="h-7 w-7 ring-1 ring-border"><AvatarImage src={user?.avatar} alt={user?.name} /><AvatarFallback className="bg-secondary text-foreground text-xs">{user?.name?.[0] || 'U'}</AvatarFallback></Avatar></Button></DropdownMenuTrigger>
                <DropdownMenuContent className="w-56 bg-card border-border shadow-xl" align="end">
                  <DropdownMenuLabel><div className="flex flex-col space-y-1"><p className="text-sm font-medium text-foreground">{user?.name}</p><p className="text-xs text-muted-foreground">{user?.email}</p></div></DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-border" />
                  <DropdownMenuItem onClick={() => router.push('/my-learning')} className="text-foreground hover:text-primary cursor-pointer"><User className="mr-2 h-4 w-4" />个人中心</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push('/')} className="text-foreground hover:text-primary cursor-pointer"><Settings className="mr-2 h-4 w-4" />设置</DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-border" />
                  <DropdownMenuItem onClick={() => { logout(); router.push('/login'); }} className="text-destructive hover:text-destructive cursor-pointer"><LogOut className="mr-2 h-4 w-4" />退出登录</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>) : (<div className="flex items-center space-x-3"><Link href="/login"><Button variant="ghost" className="text-muted-foreground hover:text-foreground text-xs">登录</Button></Link><Link href="/login"><Button className="premium-btn text-xs h-9 px-5">立即开始</Button></Link></div>)}
          </div>
          <div className="lg:hidden flex items-center space-x-2">
            {!isAuthenticated && <Link href="/login"><Button className="premium-btn text-xs h-8 px-4">开始</Button></Link>}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild><Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground hover:bg-secondary"><Menu className="h-5 w-5" /></Button></SheetTrigger>
              <SheetContent side="right" className="w-80 bg-card border-l border-border">
                <div className="flex flex-col space-y-6 py-6">
                  <div className="flex items-center justify-between"><div className="flex items-center space-x-2"><div className="w-8 h-8 premium-icon-container flex items-center justify-center"><GraduationCap className="h-4 w-4" /></div><span className="text-sm font-semibold" style={{ fontFamily: 'var(--font-serif)' }}>智慧学堂</span></div><Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="hover:bg-secondary"><X className="h-5 w-5 text-muted-foreground" /></Button></div>
                  {isAuthenticated && user && (<div className="flex items-center space-x-3 p-4 premium-card"><Avatar className="h-10 w-10 ring-1 ring-border"><AvatarImage src={user.avatar} alt={user.name} /><AvatarFallback className="bg-secondary text-foreground">{user.name[0]}</AvatarFallback></Avatar><div><p className="font-semibold text-foreground text-sm">{user.name}</p><p className="text-xs text-muted-foreground">{user.email}</p></div></div>)}
                  <div className="space-y-0.5">
                    {isAuthenticated ? (<>{navItems.map((item) => { const isActive = pathname === item.href; const Icon = item.icon; return (<Link key={item.href} href={item.href} onClick={() => setIsOpen(false)} className={`flex items-center px-4 py-3 text-sm font-medium transition-all ${isActive ? 'bg-secondary text-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'}`}><Icon className="h-4 w-4 mr-3" />{item.label}</Link>); })}<div className="pt-4 mt-4 border-t border-border"><button onClick={() => { logout(); router.push('/login'); setIsOpen(false); }} className="w-full flex items-center px-4 py-3 text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"><LogOut className="h-4 w-4 mr-3" />退出登录</button></div></>) : (<div className="space-y-3 px-2"><Link href="/login" onClick={() => setIsOpen(false)}><Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-foreground">登录</Button></Link><Link href="/login" onClick={() => setIsOpen(false)}><Button className="w-full premium-btn justify-start">立即开始 <ChevronRight className="ml-2 h-4 w-4" /></Button></Link></div>)}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}