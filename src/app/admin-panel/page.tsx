'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
export default function AdminPanelRoot() {
  const router = useRouter();
  useEffect(() => { router.replace('/admin-panel/dashboard'); }, [router]);
  return <div className="py-32 text-center text-muted-foreground text-sm">跳转中...</div>;
}