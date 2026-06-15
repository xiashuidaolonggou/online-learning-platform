'use client';
import { Award, Calendar, Download, Share2, ExternalLink, ChevronRight, Star, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useApp } from '@/context/AppContext';
import Link from 'next/link';

export default function CertificatesPage() {
  const { user, certificates } = useApp();
  if (!user) { return (<div className="py-32 text-center"><div className="w-16 h-16 premium-icon-container flex items-center justify-center mx-auto mb-6"><Award className="h-8 w-8" /></div><h2 className="text-2xl font-semibold mb-4 text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>请先登录</h2><Link href="/login"><Button className="premium-btn text-xs px-8">立即登录</Button></Link></div>); }
  const userCerts = certificates.filter(c => c.studentId === user.id);

  return (
    <div className="space-y-12 pb-16">
      <div className="pt-8 sm:pt-12 border-b border-border pb-12 text-center">
        <div className="w-20 h-20 premium-icon-container flex items-center justify-center mx-auto mb-6"><Award className="h-10 w-10" /></div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight mb-4 text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>成就证书</h1>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">已获得 <span className="text-foreground font-semibold">{userCerts.length}</span> 个证书</p>
      </div>

      {userCerts.length > 0 ? (<>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {userCerts.map((cert) => (
            <Card key={cert.id} className="premium-card overflow-hidden">
              <div className="bg-secondary/30 p-8">
                <div className="bg-card p-8 border border-border text-center">
                  <Award className="h-16 w-16 text-foreground mx-auto mb-4" />
                  <h3 className="text-2xl font-semibold text-foreground mb-1" style={{ fontFamily: 'var(--font-serif)' }}>结业证书</h3>
                  <p className="text-xs text-muted-foreground tracking-wide mb-6">Certificate of Completion</p>
                  <div className="space-y-3 mb-6"><p className="text-xs text-muted-foreground tracking-wide">兹证明</p><p className="text-xl font-bold text-foreground">{cert.studentName}</p><p className="text-xs text-muted-foreground tracking-wide">已成功完成</p><p className="text-lg font-semibold text-foreground">{cert.courseTitle}</p></div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground pt-4 border-t border-border"><span className="flex items-center"><Calendar className="h-3 w-3 mr-1" />{cert.issueDate}</span><span className="font-mono text-[0.6rem]">{cert.certificateNumber}</span></div>
                </div>
              </div>
              <CardContent className="p-5"><div className="flex gap-3">
                <Dialog><DialogTrigger asChild><Button variant="ghost" className="flex-1 premium-btn-ghost text-xs h-10"><ExternalLink className="h-3.5 w-3.5 mr-2" />预览</Button></DialogTrigger><DialogContent className="max-w-xl bg-card border-border"><DialogHeader><DialogTitle className="text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>证书预览</DialogTitle></DialogHeader><div className="bg-secondary/30 p-8 border border-border text-center space-y-4"><Award className="h-20 w-20 text-foreground mx-auto" /><h3 className="text-3xl font-bold text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>结业证书</h3><p className="text-muted-foreground">兹证明</p><p className="text-2xl font-bold text-foreground">{cert.studentName}</p><p className="text-muted-foreground">已成功完成</p><p className="text-xl font-semibold text-foreground">{cert.courseTitle}</p><div className="flex justify-between pt-4 border-t border-border text-xs text-muted-foreground"><span>颁发日期: {cert.issueDate}</span><span className="font-mono">{cert.certificateNumber}</span></div></div></DialogContent></Dialog>
                <Button className="flex-1 premium-btn text-xs h-10" onClick={() => alert('正在下载: ' + cert.certificateNumber)}><Download className="h-3.5 w-3.5 mr-2" />下载</Button>
                <Button variant="ghost" className="premium-btn-ghost h-10 px-3" onClick={() => { if (navigator.share) navigator.share({ title: `${user.name}的证书`, text: `已完成${cert.courseTitle}`, url: window.location.href }); else alert('链接已复制！'); }}><Share2 className="h-3.5 w-3.5" /></Button>
              </div></CardContent>
            </Card>
          ))}
        </div>
        <div className="premium-card p-6">
          <div className="flex items-center space-x-3 mb-4"><TrendingUp className="h-5 w-5 text-foreground" /><h3 className="text-sm font-semibold text-foreground">证书统计</h3></div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4"><div className="text-center py-4"><p className="text-2xl font-bold text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>{userCerts.length}</p><p className="text-xs text-muted-foreground mt-1">总证书数</p></div><div className="text-center py-4"><p className="text-2xl font-bold text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>{userCerts.length}</p><p className="text-xs text-muted-foreground mt-1">完成课程</p></div><div className="text-center py-4"><p className="text-2xl font-bold text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>100%</p><p className="text-xs text-muted-foreground mt-1">通过率</p></div><div className="text-center py-4"><p className="text-2xl font-bold text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>A+</p><p className="text-xs text-muted-foreground mt-1">平均评级</p></div></div>
        </div>
      </>) : (<div className="premium-card py-20 text-center"><Award className="h-12 w-12 text-muted-foreground mx-auto mb-6" /><h3 className="text-xl font-semibold text-foreground mb-2" style={{ fontFamily: 'var(--font-serif)' }}>暂无证书</h3><p className="text-muted-foreground mb-8 max-w-md mx-auto">完成课程学习后，这里将展示你的荣誉证书</p><Link href="/courses"><Button className="premium-btn text-xs px-8">探索课程 <ChevronRight className="ml-2 h-4 w-4" /></Button></Link></div>)}
    </div>
  );
}