'use client';
import { useState } from 'react';
import Link from 'next/link';
import { BookOpen, Clock, Award, Star, GraduationCap, Play, TrendingUp, Target } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useApp } from '@/context/AppContext';
import { getCourseById } from '@/lib/mockData';

export default function MyLearningPage() {
  const { user, enrollments } = useApp();
  const [activeTab, setActiveTab] = useState('in-progress');
  if (!user) { return (<div className="py-32 text-center"><div className="w-16 h-16 premium-icon-container flex items-center justify-center mx-auto mb-6"><GraduationCap className="h-8 w-8" /></div><h2 className="text-2xl font-semibold mb-4 text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>请先登录</h2><p className="text-muted-foreground mb-8">登录后即可查看你的学习仪表盘</p><Link href="/login"><Button className="premium-btn text-sm px-8">立即登录</Button></Link></div>); }

  const userEnrollments = enrollments.filter(e => e.studentId === user.id);
  const inProgressCourses = userEnrollments.filter(e => e.progress < 100).map(e => ({ enrollment: e, course: getCourseById(e.courseId) })).filter(item => item.course);
  const completedCourses = userEnrollments.filter(e => e.progress === 100).map(e => ({ enrollment: e, course: getCourseById(e.courseId) })).filter(item => item.course);
  const totalStudyTime = userEnrollments.reduce((sum, e) => sum + e.totalStudyTime, 0);
  const formatStudyTime = (minutes: number) => { const hours = Math.floor(minutes / 60); const mins = minutes % 60; return hours > 0 ? `${hours}小时${mins > 0 ? mins + '分钟' : ''}` : `${mins}分钟`; };

  const stats = [
    { icon: BookOpen, label: '进行中', value: inProgressCourses.length, color: 'text-foreground' },
    { icon: Award, label: '已完成', value: completedCourses.length, color: 'text-foreground' },
    { icon: Clock, label: '学习时长', value: formatStudyTime(totalStudyTime), color: 'text-foreground' },
    { icon: Target, label: '平均进度', value: userEnrollments.length > 0 ? Math.round(userEnrollments.reduce((s, e) => s + e.progress, 0) / userEnrollments.length) + '%' : '0%', color: 'text-foreground' },
  ];

  return (
    <div className="space-y-12 pb-16">
      <div className="pt-8 sm:pt-12 border-b border-border pb-12">
        <div className="flex items-center space-x-3 mb-4"><div className="w-8 h-px bg-foreground/40" /><span className="text-[0.7rem] tracking-[0.25em] uppercase text-muted-foreground font-semibold">学习仪表盘</span></div>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div><h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight mb-2 text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>我的学习</h1><p className="text-muted-foreground">欢迎回来，{user.name}</p></div>
          <Avatar className="h-12 w-12 ring-1 ring-border"><AvatarImage src={user.avatar} alt={user.name} /><AvatarFallback className="bg-secondary text-foreground text-lg">{user.name[0]}</AvatarFallback></Avatar>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (<div key={i} className="premium-card p-5"><div className="flex items-center justify-between mb-3"><span className="text-[0.6rem] tracking-wide text-muted-foreground font-medium">{stat.label}</span><stat.icon className={`h-4 w-4 ${stat.color}`} /></div><p className="text-2xl font-bold text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>{stat.value}</p></div>))}
      </div>

      {/* Study streak / motivation */}
      <div className="premium-card p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3"><TrendingUp className="h-5 w-5 text-foreground" /><span className="text-sm font-semibold text-foreground">学习趋势</span></div>
        </div>
        <div className="mt-4 grid grid-cols-7 gap-2">
          {['一','二','三','四','五','六','日'].map((d,i) => (<div key={i} className={`py-2 text-center text-xs ${i < 5 ? 'bg-foreground text-background' : 'bg-secondary text-muted-foreground'}`}>{d}</div>))}
        </div>
        <p className="text-xs text-muted-foreground mt-3">本周已学习 5 天，保持良好节奏！</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="premium-card p-1">
          <TabsTrigger value="in-progress" className="text-xs data-[state=active]:bg-secondary data-[state=active]:text-foreground px-4 py-2">进行中 ({inProgressCourses.length})</TabsTrigger>
          <TabsTrigger value="completed" className="text-xs data-[state=active]:bg-secondary data-[state=active]:text-foreground px-4 py-2">已完成 ({completedCourses.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="in-progress" className="space-y-6 mt-8">
          {inProgressCourses.length > 0 ? (<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {inProgressCourses.map(({ enrollment, course }) => course && (<div key={course.id} className="premium-card overflow-hidden group"><div className="relative h-44 overflow-hidden"><img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-white/80 to-transparent" /><div className="absolute bottom-4 left-4"><span className="premium-tag px-3 py-1">{course.category}</span></div></div><div className="p-5 space-y-4"><h3 className="font-semibold text-foreground line-clamp-2">{course.title}</h3><div className="space-y-2"><div className="flex justify-between text-xs text-muted-foreground"><span>学习进度</span><span className="text-foreground font-medium">{enrollment.progress}%</span></div><Progress value={enrollment.progress} className="h-1.5 bg-secondary [&>div]:bg-foreground" /></div><div className="flex items-center justify-between text-xs text-muted-foreground"><span className="flex items-center"><Clock className="h-3 w-3 mr-1" />{formatStudyTime(enrollment.totalStudyTime)}</span><span>{course.teacher?.name}</span></div><Link href={`/courses/${course.id}/learn`}><Button className="w-full premium-btn text-xs h-9"><Play className="h-3.5 w-3.5 mr-2" />继续学习</Button></Link></div></div>))}
          </div>) : (<div className="premium-card py-20 text-center"><BookOpen className="h-10 w-10 text-muted-foreground mx-auto mb-4" /><p className="text-muted-foreground mb-4">暂无进行中的课程，去探索吧！</p><Link href="/courses"><Button variant="ghost" className="premium-btn-ghost text-xs">浏览课程</Button></Link></div>)}
        </TabsContent>
        <TabsContent value="completed" className="space-y-6 mt-8">
          {completedCourses.length > 0 ? (<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {completedCourses.map(({ enrollment, course }) => course && (<div key={course.id} className="premium-card overflow-hidden"><div className="relative h-40"><img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-white/80 to-transparent" /><div className="absolute top-3 right-3 premium-badge px-3 py-1">已完成</div></div><div className="p-5 space-y-3"><h3 className="font-semibold text-foreground line-clamp-2">{course.title}</h3><div className="flex items-center text-xs text-foreground"><Award className="h-3.5 w-3.5 mr-1" />已获得证书</div><div className="flex gap-2"><Link href={`/courses/${course.id}`} className="flex-1"><Button variant="ghost" className="w-full premium-btn-ghost text-xs h-9">回顾</Button></Link><Link href="/certificates" className="flex-1"><Button className="w-full premium-btn text-xs h-9">查看证书</Button></Link></div></div></div>))}
          </div>) : (<div className="premium-card py-20 text-center"><Award className="h-10 w-10 text-muted-foreground mx-auto mb-4" /><p className="text-muted-foreground">完成课程后即可获得证书</p></div>)}
        </TabsContent>
      </Tabs>
    </div>
  );
}