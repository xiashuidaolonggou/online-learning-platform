import Link from 'next/link';
import { Course } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Star, Users, Clock } from 'lucide-react';

interface CourseCardProps { course: Course; showEnrollButton?: boolean; }
export function CourseCard({ course, showEnrollButton = true }: CourseCardProps) {
  const levelLabels: Record<string, string> = { beginner: '入门', intermediate: '中级', advanced: '高级' };
  return (
    <Card className="premium-card overflow-hidden border-border group">
      <div className="relative h-48 overflow-hidden">
        <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-white/60 to-transparent" />
        <Badge className="absolute top-3 right-3 premium-tag px-3 py-1 text-[0.6rem]">{levelLabels[course.level] || course.level}</Badge>
        <div className="absolute bottom-3 left-3 flex items-center space-x-1.5 bg-white/90 px-2.5 py-1 border border-border/50"><Star className="h-3 w-3 fill-foreground text-foreground" /><span className="text-xs font-medium text-foreground">{course.rating}</span></div>
      </div>
      <CardContent className="p-5 space-y-4">
        <div><h3 className="font-semibold text-foreground line-clamp-2 leading-snug">{course.title}</h3><p className="text-xs text-muted-foreground mt-1.5 line-clamp-2 leading-relaxed">{course.description}</p></div>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2"><Avatar className="h-6 w-6 ring-1 ring-border"><AvatarImage src={course.teacher?.avatar} /><AvatarFallback className="bg-secondary text-foreground text-[0.6rem]">{course.teacher?.name?.[0] || 'T'}</AvatarFallback></Avatar><span className="text-xs text-muted-foreground font-medium">{course.teacher?.name}</span></div>
          <div className="flex items-center gap-3 text-xs text-muted-foreground"><span className="flex items-center"><Clock className="h-3 w-3 mr-1" />{course.duration}</span><span className="flex items-center"><Users className="h-3 w-3 mr-1" />{course.enrolledCount}</span></div>
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-border"><span className="text-lg font-semibold text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>{course.price > 0 ? `¥${course.price}` : '免费'}</span><Link href={`/courses/${course.id}`}><Button className="premium-btn text-xs h-8 px-4">查看详情</Button></Link></div>
      </CardContent>
    </Card>
  );
}