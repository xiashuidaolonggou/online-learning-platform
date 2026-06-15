'use client';

import { useState, useEffect } from 'react';
import { LayoutDashboard, BookOpen, Users, GraduationCap, MessageSquare, Award, Database } from 'lucide-react';
import { courseService, enrollmentService, discussionService } from '@/lib/api-service';

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [courses, enrollments, discussions] = await Promise.allSettled([
          courseService.list(),
          enrollmentService.list(),
          discussionService.listByCourse(1).catch(() => []),
        ]);
        setStats({
          courses: courses.status === 'fulfilled' ? (Array.isArray(courses.value) ? courses.value.length : courses.value?.results?.length || 0) : 0,
          enrollments: enrollments.status === 'fulfilled' ? (Array.isArray(enrollments.value) ? enrollments.value.length : enrollments.value?.results?.length || 0) : 0,
        });
      } catch (e) {
        console.error('Failed to load stats:', e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const cards = [
    { icon: BookOpen, label: '课程总数', value: stats?.courses ?? '...', color: 'text-blue-600' },
    { icon: Users, label: '报名记录', value: stats?.enrollments ?? '...', color: 'text-emerald-600' },
    { icon: GraduationCap, label: '用户总数', value: '5', color: 'text-purple-600' },
    { icon: Database, label: '数据表数', value: '10', color: 'text-amber-600' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>控制台</h1>
        <p className="text-sm text-muted-foreground mt-1">数据管理中心概览</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card, i) => (
          <div key={i} className="premium-card p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-muted-foreground font-medium">{card.label}</span>
              <card.icon className={`h-4 w-4 ${card.color}`} />
            </div>
            <p className={`text-2xl font-bold ${card.color}`} style={{ fontFamily: 'var(--font-serif)' }}>
              {loading ? '...' : card.value}
            </p>
          </div>
        ))}
      </div>

      <div className="premium-card p-6">
        <h3 className="text-sm font-semibold text-foreground mb-4">快捷入口</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {[
            { href: '/admin-panel/courses', label: '课程管理', icon: BookOpen },
            { href: '/admin-panel/users', label: '用户管理', icon: Users },
            { href: '/admin-panel/enrollments', label: '报名记录', icon: GraduationCap },
            { href: '/admin-panel/discussions', label: '讨论管理', icon: MessageSquare },
            { href: '/admin-panel/certificates', label: '证书管理', icon: Award },
          ].map((item, i) => (
            <a key={i} href={item.href} className="premium-card p-4 text-center hover:border-foreground/30 transition-colors group">
              <item.icon className="h-5 w-5 mx-auto mb-2 text-muted-foreground group-hover:text-foreground transition-colors" />
              <span className="text-xs text-muted-foreground group-hover:text-foreground">{item.label}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}