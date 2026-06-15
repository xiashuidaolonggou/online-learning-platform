'use client';
import { useState } from 'react';
import { Search, BookOpen, SlidersHorizontal, X, ChevronRight, Filter } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CourseCard } from '@/components/CourseCard';
import { useApp } from '@/context/AppContext';

export default function CoursesPage() {
  const { courses } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');
  const [level, setLevel] = useState('all');
  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) || course.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = category === 'all' || course.category === category;
    const matchesLevel = level === 'all' || course.level === level;
    return matchesSearch && matchesCategory && matchesLevel;
  });
  const categories = ['all', ...new Set(courses.map(c => c.category))];
  const popularCourses = courses.filter(c => (c.enrolledCount || 0) > 50).slice(0, 3);
  const newCourses = courses.slice(-3);

  return (
    <div className="space-y-16 pb-16">
      <div className="pt-8 sm:pt-12 border-b border-border pb-12">
        <div className="flex items-center space-x-3 mb-4"><div className="w-8 h-px bg-foreground/40" /><span className="text-[0.7rem] tracking-[0.25em] uppercase text-muted-foreground font-semibold">课程目录</span></div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight mb-4 text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>课程中心</h1>
        <p className="text-muted-foreground text-lg max-w-2xl">探索精选课程，发现你的知识宝藏，开启全新学习体验</p>
      </div>

      <div className="premium-card p-6">
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center">
          <div className="flex-1 w-full lg:w-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input placeholder="搜索你感兴趣的课程..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-11 h-11 premium-input text-sm" />
            {searchTerm && <button onClick={() => setSearchTerm('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"><X className="h-4 w-4" /></button>}
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <Select value={category} onValueChange={setCategory}><SelectTrigger className="w-full sm:w-44 h-11 premium-input text-sm"><SlidersHorizontal className="h-3.5 w-3.5 mr-2 text-muted-foreground" /><SelectValue placeholder="分类" /></SelectTrigger><SelectContent className="bg-card border-border">{categories.map(cat => <SelectItem key={cat} value={cat} className="text-foreground hover:bg-secondary text-sm">{cat === 'all' ? '全部分类' : cat}</SelectItem>)}</SelectContent></Select>
            <Select value={level} onValueChange={setLevel}><SelectTrigger className="w-full sm:w-36 h-11 premium-input text-sm"><SelectValue placeholder="难度" /></SelectTrigger><SelectContent className="bg-card border-border"><SelectItem value="all" className="text-foreground hover:bg-secondary text-sm">全部难度</SelectItem><SelectItem value="beginner" className="text-foreground hover:bg-secondary text-sm">入门</SelectItem><SelectItem value="intermediate" className="text-foreground hover:bg-secondary text-sm">中级</SelectItem><SelectItem value="advanced" className="text-foreground hover:bg-secondary text-sm">高级</SelectItem></SelectContent></Select>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3"><BookOpen className="h-4 w-4 text-foreground" /><p className="text-sm text-muted-foreground">找到 <span className="font-semibold text-foreground">{filteredCourses.length}</span> 门课程</p></div>
        {(category !== 'all' || level !== 'all' || searchTerm) && <Button variant="ghost" size="sm" onClick={() => { setCategory('all'); setLevel('all'); setSearchTerm(''); }} className="text-xs text-muted-foreground hover:text-foreground">清除筛选</Button>}
      </div>

      {filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{filteredCourses.map(course => (<CourseCard key={course.id} course={course} />))}</div>
      ) : (
        <div className="premium-card py-20 text-center">
          <div className="w-16 h-16 premium-icon-container flex items-center justify-center mx-auto mb-6"><Search className="h-8 w-8" /></div>
          <h3 className="text-xl font-semibold text-foreground mb-2" style={{ fontFamily: 'var(--font-serif)' }}>未找到相关课程</h3>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto text-sm">尝试调整搜索条件或筛选器</p>
          <Button variant="ghost" onClick={() => { setSearchTerm(''); setCategory('all'); setLevel('all'); }} className="premium-btn-ghost text-xs">重置筛选 <ChevronRight className="ml-2 h-4 w-4" /></Button>
        </div>
      )}

      {/* Popular & New sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="premium-card p-6 space-y-4">
          <h3 className="text-sm font-semibold text-foreground tracking-wide uppercase">热门课程</h3>
          {popularCourses.map(c => (<div key={c.id} className="flex items-center justify-between py-3 border-b border-border last:border-0"><div className="flex-1 min-w-0"><p className="text-sm font-medium text-foreground truncate">{c.title}</p><p className="text-xs text-muted-foreground">{c.teacher?.name}</p></div><span className="text-xs text-muted-foreground ml-4">{c.enrolledCount || 0} 人报名</span></div>))}
        </div>
        <div className="premium-card p-6 space-y-4">
          <h3 className="text-sm font-semibold text-foreground tracking-wide uppercase">最新上线</h3>
          {newCourses.map(c => (<div key={c.id} className="flex items-center justify-between py-3 border-b border-border last:border-0"><div className="flex-1 min-w-0"><p className="text-sm font-medium text-foreground truncate">{c.title}</p><p className="text-xs text-muted-foreground">{c.category}</p></div><span className="text-xs text-muted-foreground ml-4">{c.level === 'beginner' ? '入门' : c.level === 'intermediate' ? '中级' : '高级'}</span></div>))}
        </div>
      </div>
    </div>
  );
}