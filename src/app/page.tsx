import Link from 'next/link';
import { GraduationCap, BookOpen, Award, Users, Globe, Shield, TrendingUp, Clock, Star, ArrowRight, ChevronRight, CheckCircle, Target, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CourseCard } from '@/components/CourseCard';
import { getCourses } from '@/lib/mockData';

export default function Home() {
  const courses = getCourses();
  const featuredCourses = courses.slice(0, 4);
  const stats = [
    { number: '500+', label: '精品课程' },
    { number: '12,000+', label: '活跃学员' },
    { number: '150+', label: '专家讲师' },
    { number: '98%', label: '学员好评率' },
  ];
  const features = [
    { icon: BookOpen, title: '精选课程体系', desc: '行业专家精心打磨每门课程，从基础到进阶，覆盖技术、商业、设计等多个领域，确保你掌握最前沿的技能与知识。' },
    { icon: Users, title: '精英导师指导', desc: '与经验丰富的行业专家直接学习，每位导师均拥有十年以上实战经验，为你提供真实项目案例与专业洞察。' },
    { icon: Globe, title: '全球学习社区', desc: '连接来自世界各地的学习者，在讨论区交流思想、分享经验，与志同道合的伙伴共同成长。' },
    { icon: Shield, title: '权威认证证书', desc: '完成课程后获得行业广泛认可的权威证书，为你的简历添上有力的一笔，加速职业晋升。' },
    { icon: TrendingUp, title: '职业加速引擎', desc: '专属职业发展服务和行业合作企业资源，涵盖简历优化、模拟面试、岗位内推等一站式支持。' },
    { icon: Clock, title: '灵活学习节奏', desc: '自主掌控学习进度，终身访问课程资源与更新内容，支持多端同步，随时随地想学就学。' },
  ];
  const testimonials = [
    { name: '张伟', role: '高级软件工程师', text: '这个平台彻底改变了我的职业轨迹。课程体系深度和导师指导都达到了世界级水准，让我在三个月内完成了从初级到高级的跨越。' },
    { name: '李娜', role: '首席数据科学家', text: '作为一名转行者，从零基础到数据科学负责人仅用了8个月。系统化的学习路径和实战项目起了决定性作用。' },
    { name: '王浩', role: '产品总监', text: '学习社区和同行讨论的价值远远超出了我的预期。与志同道合者同行，不仅学到了知识，更建立了珍贵的人脉。' },
  ];
  const partners = ['腾讯课堂', '网易云课堂', '中国大学MOOC', '学堂在线', '华为云', '阿里云大学'];

  return (
    <div className="space-y-0">
      {/* ===== HERO ===== */}
      <section className="relative min-h-[95vh] flex items-center border-b border-border">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-20 sm:py-28 lg:py-36 w-full">
          <div className="max-w-3xl">
            <div className="flex items-center space-x-3 mb-8"><div className="w-8 h-px bg-foreground/40" /><span className="text-[0.7rem] tracking-[0.25em] uppercase text-muted-foreground font-semibold">高端在线教育平台</span></div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight mb-6 leading-[1.06]" style={{ fontFamily: 'var(--font-serif)' }}>
              <span className="text-foreground">掌握未来。</span><br /><span className="text-foreground">成就非凡。</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed max-w-2xl">
              汇聚世界级师资与精选课程体系，为每一位追求卓越的学习者提供最优质的教育体验。我们相信，真正的学习应该是一种享受。
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/courses"><Button className="premium-btn h-12 px-8 text-sm">探索课程 <ChevronRight className="ml-2 h-4 w-4" /></Button></Link>
              <Link href="/login"><Button variant="ghost" className="premium-btn-ghost h-12 px-8 text-sm">开启旅程 <ArrowRight className="ml-2 h-4 w-4" /></Button></Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-border">
            {stats.map((stat, i) => (
              <div key={i} className="px-6 py-10 sm:px-10 sm:py-12 text-center">
                <div className="premium-stat-number text-3xl sm:text-4xl lg:text-5xl mb-2">{stat.number}</div>
                <p className="text-xs tracking-wide text-muted-foreground font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="py-20 sm:py-28 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="text-center mb-16 sm:mb-20">
            <div className="flex items-center justify-center space-x-3 mb-6"><div className="w-6 h-px bg-foreground/30" /><span className="text-[0.7rem] tracking-[0.25em] uppercase text-muted-foreground font-semibold">核心优势</span><div className="w-6 h-px bg-foreground/30" /></div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight mb-4 text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>为什么选择智慧学堂</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">六大核心优势，重新定义在线学习标准</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => { const Icon = feature.icon; return (
              <div key={i} className="premium-card p-8 group">
                <div className="w-12 h-12 premium-icon-container flex items-center justify-center mb-6"><Icon className="h-6 w-6" /></div>
                <h3 className="text-base font-semibold text-foreground mb-3">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            );})}
          </div>
        </div>
      </section>

      {/* ===== COURSES ===== */}
      <section className="py-20 sm:py-28 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-6">
            <div>
              <div className="flex items-center space-x-3 mb-4"><div className="w-6 h-px bg-foreground/30" /><span className="text-[0.7rem] tracking-[0.25em] uppercase text-muted-foreground font-semibold">精选推荐</span></div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>精选课程</h2>
            </div>
            <Link href="/courses"><Button variant="ghost" className="premium-btn-ghost text-xs h-10 px-6">查看全部 <ArrowRight className="ml-2 h-4 w-4" /></Button></Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCourses.map((course) => (<CourseCard key={course.id} course={course} />))}
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="py-20 sm:py-28 border-b border-border bg-secondary/30">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center space-x-3 mb-6"><div className="w-6 h-px bg-foreground/30" /><span className="text-[0.7rem] tracking-[0.25em] uppercase text-muted-foreground font-semibold">学习路径</span><div className="w-6 h-px bg-foreground/30" /></div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>如何开始学习</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[{ step: '01', icon: Target, title: '选择课程', desc: '浏览课程目录，找到适合你水平和兴趣的课程' },
              { step: '02', icon: Zap, title: '注册报名', desc: '创建账号并报名课程，即刻获得完整课程访问权限' },
              { step: '03', icon: BookOpen, title: '系统学习', desc: '按章节循序渐进，完成视频、练习和项目实战' },
              { step: '04', icon: Award, title: '获取证书', desc: '完成全部课程内容后获得权威认证结业证书' },
            ].map((s, i) => (
              <div key={i} className="text-center premium-card p-8">
                <div className="text-4xl font-bold text-foreground/10 mb-4" style={{ fontFamily: 'var(--font-serif)' }}>{s.step}</div>
                <div className="w-10 h-10 premium-icon-container flex items-center justify-center mx-auto mb-4"><s.icon className="h-5 w-5" /></div>
                <h3 className="font-semibold text-foreground mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-20 sm:py-28 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center space-x-3 mb-6"><div className="w-6 h-px bg-foreground/30" /><span className="text-[0.7rem] tracking-[0.25em] uppercase text-muted-foreground font-semibold">学员心声</span><div className="w-6 h-px bg-foreground/30" /></div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>学员真实评价</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="premium-card p-8">
                <div className="flex mb-4">{[...Array(5)].map((_, j) => (<Star key={j} className="h-4 w-4 fill-foreground text-foreground" />))}</div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">{t.text}</p>
                <div className="flex items-center space-x-3 pt-4 border-t border-border">
                  <div className="w-8 h-8 premium-icon-container flex items-center justify-center text-xs font-semibold">{t.name[0]}</div>
                  <div><p className="text-sm font-medium text-foreground">{t.name}</p><p className="text-xs text-muted-foreground">{t.role}</p></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PARTNERS ===== */}
      <section className="py-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="text-center mb-10"><p className="text-xs tracking-[0.2em] uppercase text-muted-foreground font-semibold">合作伙伴</p></div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4 items-center justify-items-center">
            {partners.map((p, i) => (<div key={i} className="text-sm font-medium text-muted-foreground/60 tracking-wide">{p}</div>))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="premium-card-elevated p-10 sm:p-16 text-center">
            <div className="flex items-center justify-center space-x-3 mb-6"><div className="w-6 h-px bg-foreground/30" /><Star className="h-4 w-4 text-foreground" /><div className="w-6 h-px bg-foreground/30" /></div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight mb-6 text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>准备好开始了吗？</h2>
            <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto">加入12,000+学员，开启你的学习之旅</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/login"><Button className="premium-btn h-12 px-10 text-sm">免费注册 <ChevronRight className="ml-2 h-4 w-4" /></Button></Link>
              <Link href="/courses"><Button variant="ghost" className="premium-btn-ghost h-12 px-10 text-sm">浏览课程</Button></Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="border-t border-border py-12 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            <div><h4 className="text-xs font-semibold tracking-wide text-foreground mb-4">平台</h4><div className="space-y-2"><Link href="/courses" className="block text-xs text-muted-foreground hover:text-foreground transition-colors">浏览课程</Link><Link href="/my-learning" className="block text-xs text-muted-foreground hover:text-foreground transition-colors">我的学习</Link><Link href="/certificates" className="block text-xs text-muted-foreground hover:text-foreground transition-colors">成就证书</Link></div></div>
            <div><h4 className="text-xs font-semibold tracking-wide text-foreground mb-4">社区</h4><div className="space-y-2"><Link href="/discussions" className="block text-xs text-muted-foreground hover:text-foreground transition-colors">学习社区</Link><Link href="/teacher" className="block text-xs text-muted-foreground hover:text-foreground transition-colors">教师入口</Link><Link href="/login" className="block text-xs text-muted-foreground hover:text-foreground transition-colors">登录注册</Link></div></div>
            <div><h4 className="text-xs font-semibold tracking-wide text-foreground mb-4">支持</h4><div className="space-y-2"><span className="block text-xs text-muted-foreground">帮助中心</span><span className="block text-xs text-muted-foreground">联系我们</span><span className="block text-xs text-muted-foreground">意见反馈</span></div></div>
            <div><h4 className="text-xs font-semibold tracking-wide text-foreground mb-4">法律</h4><div className="space-y-2"><span className="block text-xs text-muted-foreground">隐私政策</span><span className="block text-xs text-muted-foreground">服务条款</span><span className="block text-xs text-muted-foreground">&copy; 2026 智慧学堂</span></div></div>
          </div>
          <div className="premium-divider mb-6" />
          <p className="text-center text-[0.6rem] tracking-wide text-muted-foreground">智慧学堂 — 卓越在线教育</p>
        </div>
      </footer>
    </div>
  );
}