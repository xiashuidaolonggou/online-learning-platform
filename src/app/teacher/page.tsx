'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Plus, BookOpen, Users, BarChart3, Award, Sparkles, TrendingUp, Clock, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { useApp } from '@/context/AppContext';

export default function TeacherDashboardPage() {
  const { user, userRole, getTeacherCourses, getCourseStudents } = useApp();
  const [activeTab, setActiveTab] = useState('courses');
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => { const timer = setTimeout(() => setIsLoading(false), 100); const hash = window.location.hash.replace('#', ''); if (['students', 'courses', 'analytics'].includes(hash)) setActiveTab(hash); return () => clearTimeout(timer); }, []);
  useEffect(() => { if (!isLoading) window.history.replaceState(null, '', `#${activeTab}`); }, [activeTab, isLoading]);

  if (isLoading || !user || userRole !== 'teacher') { return (<div className="py-32 text-center"><div className="w-16 h-16 premium-icon-container flex items-center justify-center mx-auto mb-6"><Sparkles className="h-8 w-8" /></div><p className="text-muted-foreground">加载中...</p></div>); }

  const teacherCourses = getTeacherCourses(user.id);
  const allStudents = teacherCourses.flatMap(c => getCourseStudents(c.id));
  const uniqueStudents = allStudents.filter((s, i, arr) => arr.findIndex(x => x.id === s.id) === i);
  const totalEnrollments = teacherCourses.reduce((sum, c) => sum + (c.enrolledCount || 0), 0);

  const stats = [
    { icon: BookOpen, label: '我的课程', value: teacherCourses.length },
    { icon: Users, label: '学生总数', value: uniqueStudents.length },
    { icon: BarChart3, label: '报名人次', value: totalEnrollments },
    { icon: Award, label: '平均评分', value: '4.8' },
  ];

  return (
    <div className="space-y-12 pb-16">
      <div className="pt-8 sm:pt-12 border-b border-border pb-12">
        <div className="flex items-center space-x-3 mb-4"><div className="w-8 h-px bg-foreground/40" /><span className="text-[0.7rem] tracking-[0.25em] uppercase text-muted-foreground font-semibold">教师工作台</span></div>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div><h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight mb-2 text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>工作台</h1><p className="text-muted-foreground">欢迎回来，{user.name} 老师</p></div>
          <Link href="/teacher/courses/create"><Button className="premium-btn text-xs h-11 px-6"><Plus className="h-4 w-4 mr-2" />创建课程</Button></Link>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (<div key={i} className="premium-card p-5"><div className="flex items-center justify-between mb-3"><span className="text-[0.6rem] tracking-wide text-muted-foreground font-medium">{stat.label}</span><stat.icon className="h-4 w-4 text-foreground" /></div><p className="text-2xl font-bold text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>{stat.value}</p></div>))}
      </div>

      {/* Recent Activity */}
      <div className="premium-card p-6">
        <div className="flex items-center space-x-3 mb-4"><TrendingUp className="h-5 w-5 text-foreground" /><h3 className="text-sm font-semibold text-foreground">近期动态</h3></div>
        <div className="space-y-3">
          {teacherCourses.slice(0, 3).map(c => (<div key={c.id} className="flex items-center justify-between py-2 border-b border-border last:border-0 text-sm"><span className="text-muted-foreground truncate max-w-[250px]">{c.title}</span><span className="text-xs text-muted-foreground">{c.enrolledCount || 0} 名学生</span></div>))}
          {teacherCourses.length === 0 && <p className="text-xs text-muted-foreground">暂无课程动态</p>}
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="premium-card p-1"><TabsTrigger value="courses" className="text-xs data-[state=active]:bg-secondary data-[state=active]:text-foreground px-4 py-2">课程</TabsTrigger><TabsTrigger value="students" className="text-xs data-[state=active]:bg-secondary data-[state=active]:text-foreground px-4 py-2">学生</TabsTrigger><TabsTrigger value="analytics" className="text-xs data-[state=active]:bg-secondary data-[state=active]:text-foreground px-4 py-2">数据</TabsTrigger></TabsList>
        <TabsContent value="courses" className="space-y-6 mt-8">
          {teacherCourses.length > 0 ? (<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teacherCourses.map(course => (<Card key={course.id} className="premium-card overflow-hidden"><div className="relative h-40"><img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-white/80 to-transparent" /><Badge className="absolute top-3 left-3 premium-badge px-3 py-1">{course.category}</Badge></div><CardContent className="p-5 space-y-3"><h3 className="font-semibold text-foreground line-clamp-2">{course.title}</h3><div className="flex items-center gap-4 text-xs text-muted-foreground"><span className="flex items-center"><Users className="h-3 w-3 mr-1" />{course.enrolledCount || 0} 名学生</span><span className="flex items-center"><Award className="h-3 w-3 mr-1 text-foreground" />{course.rating || '5.0'}</span></div><div className="flex gap-2"><Link href={`/teacher/courses/${course.id}`} className="flex-1"><Button variant="ghost" className="w-full premium-btn-ghost text-xs h-9">管理</Button></Link><Link href={`/courses/${course.id}`} className="flex-1"><Button className="w-full premium-btn text-xs h-9">预览</Button></Link></div></CardContent></Card>))}
          </div>) : (<div className="premium-card py-20 text-center"><BookOpen className="h-10 w-10 text-muted-foreground mx-auto mb-4" /><p className="text-muted-foreground mb-4">暂无课程，创建你的第一门课程吧！</p><Link href="/teacher/courses/create"><Button className="premium-btn text-xs"><Plus className="h-4 w-4 mr-2" />创建课程</Button></Link></div>)}
        </TabsContent>
        <TabsContent value="students" className="mt-8">
          {uniqueStudents.length > 0 ? (<div className="space-y-3">{uniqueStudents.map(student => (<div key={student.id} className="premium-card p-4 flex items-center justify-between"><div className="flex items-center space-x-3"><div className="w-10 h-10 premium-icon-container flex items-center justify-center text-sm font-semibold">{student.name?.[0]}</div><div><p className="font-medium text-foreground text-sm">{student.name}</p><p className="text-xs text-muted-foreground">{student.email}</p></div></div><Badge className="premium-tag px-3 py-1">学员</Badge></div>))}</div>) : (<div className="premium-card py-20 text-center"><Users className="h-10 w-10 text-muted-foreground mx-auto mb-4" /><p className="text-muted-foreground">暂无学生报名</p></div>)}
        </TabsContent>
        <TabsContent value="analytics" className="mt-8"><div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="premium-card p-8"><h3 className="text-sm font-semibold text-foreground mb-6">课程概览</h3><div className="space-y-4">{teacherCourses.slice(0, 5).map(course => (<div key={course.id} className="flex items-center justify-between"><span className="text-sm text-muted-foreground truncate max-w-[200px]">{course.title}</span><div className="flex items-center gap-4 text-xs text-muted-foreground"><span>{course.enrolledCount || 0} 名学生</span><span className="text-foreground">{course.rating || '5.0'}</span></div></div>))}{teacherCourses.length === 0 && <p className="text-xs text-muted-foreground">暂无数据</p>}</div></div>
          <div className="premium-card p-8"><h3 className="text-sm font-semibold text-foreground mb-6">数据统计</h3><div className="space-y-3 text-sm text-muted-foreground"><div className="flex justify-between py-2 border-b border-border"><span>课程总数</span><span className="text-foreground font-medium">{teacherCourses.length}</span></div><div className="flex justify-between py-2 border-b border-border"><span>学生总数</span><span className="text-foreground font-medium">{uniqueStudents.length}</span></div><div className="flex justify-between py-2 border-b border-border"><span>报名人次</span><span className="text-foreground font-medium">{totalEnrollments}</span></div><div className="flex justify-between py-2"><span>平台评分</span><span className="text-foreground font-medium">4.8 / 5.0</span></div></div></div>
        </div></TabsContent>
      </Tabs>
    </div>
  );
}