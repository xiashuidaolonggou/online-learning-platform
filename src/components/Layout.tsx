'use client';

import { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  // 现在 AppProvider 和 Navbar 已经在根布局中了
  // 这个组件保持简洁，主要用于向后兼容
  return <>{children}</>;
}
