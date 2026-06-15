'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
export default function RedirectPage() {
  const router = useRouter();
  useEffect(() => { router.replace('/teacher#analytics'); }, [router]);
  return <div className="py-32 text-center"><p className="text-muted-foreground font-light">Redirecting...</p></div>;
}