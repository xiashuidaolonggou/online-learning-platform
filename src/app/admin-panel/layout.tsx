'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, BookOpen, Users, BookMarked, PlayCircle,
  UserCheck, MessageSquare, FileText, ClipboardCheck, Award,
  ChevronDown, ChevronRight, Menu, X, Database, GraduationCap
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const menuGroups = [
  {
    title: '数据概览',
    icon: LayoutDashboard,
    items: [{ href: '/admin-panel/dashboard', label: '控制台' }]
  },
  {
    title: '用户管理',
    icon: Users,
    items: [{ href: '/admin-panel/users', label: '用户列表' }]
  },
  {
    title: '课程管理',
    icon: BookOpen,
    items: [
      { href: '/admin-panel/courses', label: '课程列表' },
      { href: '/admin-panel/chapters', label: '章节管理' },
      { href: '/admin-panel/lessons', label: '课时管理' },
    ]
  },
  {
    title: '教学管理',
    icon: GraduationCap,
    items: [
      { href: '/admin-panel/enrollments', label: '报名记录' },
      { href: '/admin-panel/assignments', label: '作业管理' },
      { href: '/admin-panel/submissions', label: '提交记录' },
    ]
  },
  {
    title: '社区与证书',
    icon: Award,
    items: [
      { href: '/admin-panel/discussions', label: '讨论管理' },
      { href: '/admin-panel/certificates', label: '证书管理' },
    ]
  },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>(
    Object.fromEntries(menuGroups.map(g => [g.title, true]))
  );

  const toggleGroup = (title: string) => {
    setExpandedGroups(prev => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 bg-black/30 z-40" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:sticky top-16 z-50 h-[calc(100vh-4rem)] w-64 bg-card border-r border-border
        transition-transform duration-200 lg:translate-x-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full">
          <div className="p-4 border-b border-border">
            <div className="flex items-center space-x-2">
              <Database className="h-4 w-4 text-muted-foreground" />
              <span className="text-xs font-semibold tracking-[0.15em] uppercase text-muted-foreground">数据管理中心</span>
            </div>
          </div>

          <nav className="flex-1 overflow-y-auto p-3 space-y-1">
            {menuGroups.map((group) => {
              const isExpanded = expandedGroups[group.title];
              const GroupIcon = group.icon;
              const hasActive = group.items.some(item => pathname === item.href);

              return (
                <div key={group.title}>
                  {/* 一级菜单 */}
                  <button
                    onClick={() => toggleGroup(group.title)}
                    className={`w-full flex items-center justify-between px-3 py-2 text-xs font-medium transition-colors ${
                      hasActive ? 'text-foreground bg-secondary' : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                    }`}
                  >
                    <span className="flex items-center space-x-2">
                      <GroupIcon className="h-3.5 w-3.5" />
                      <span className="tracking-wide">{group.title}</span>
                    </span>
                    {isExpanded ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
                  </button>

                  {/* 二级菜单 */}
                  {isExpanded && (
                    <div className="ml-4 mt-0.5 space-y-0.5">
                      {group.items.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            className={`block px-3 py-1.5 text-xs transition-colors ${
                              isActive
                                ? 'text-foreground font-medium border-l-2 border-foreground pl-2.5'
                                : 'text-muted-foreground hover:text-foreground border-l-2 border-transparent pl-2.5'
                            }`}
                          >
                            {item.label}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="p-4 border-t border-border">
            <Link href="/" className="text-xs text-muted-foreground hover:text-foreground flex items-center space-x-1">
              <GraduationCap className="h-3 w-3" /> 返回前台
            </Link>
          </div>
        </div>
      </aside>

      {/* Toggle button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed lg:hidden bottom-4 left-4 z-50 premium-card p-2 shadow-lg"
      >
        {sidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
      </button>

      {/* Main content */}
      <main className="flex-1 p-6 sm:p-8 lg:p-10 overflow-x-hidden">
        {children}
      </main>
    </div>
  );
}