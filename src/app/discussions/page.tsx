'use client';
import { useState } from 'react';
import { MessageSquare, Plus, Search, ThumbsUp, MessageCircle, Clock, Send, TrendingUp, Users as UsersIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { useApp } from '@/context/AppContext';


export default function DiscussionsPage() {
  const { user, courses: useAppCourses, discussions, addDiscussion, addReply, toggleDiscussionLike } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [selectedCourse, setSelectedCourse] = useState('all');
  const [showNewDiscussion, setShowNewDiscussion] = useState(false);
  const [newDiscussion, setNewDiscussion] = useState({ title: '', content: '', courseId: '' });
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState('');
  const courses = useAppCourses;
  const allDiscussions = discussions.map(d => { const course = courses.find(c => c.id === d.courseId); return { ...d, courseTitle: course?.title || '未知课程' }; });
  const myDiscussions = user ? allDiscussions.filter(d => d.author.id === user.id) : [];
  let filtered = activeTab === 'all' ? allDiscussions : myDiscussions;
  if (selectedCourse !== 'all') filtered = filtered.filter(d => d.courseId === selectedCourse);
  filtered = filtered.filter(d => d.title.toLowerCase().includes(searchTerm.toLowerCase()) || d.content.toLowerCase().includes(searchTerm.toLowerCase()));
  const handleCreate = () => { if (!newDiscussion.title || !newDiscussion.content || !newDiscussion.courseId) return; addDiscussion(newDiscussion.courseId, newDiscussion.title, newDiscussion.content); setNewDiscussion({ title: '', content: '', courseId: '' }); setShowNewDiscussion(false); };
  const handleReply = (discussionId: string) => { if (!replyContent.trim()) return; addReply(discussionId, replyContent); setReplyContent(''); setReplyingTo(null); };
  const hotTopics = allDiscussions.sort((a,b) => (b.replies?.length||0) - (a.replies?.length||0)).slice(0, 5);

  return (
    <div className="space-y-12 pb-16">
      <div className="pt-8 sm:pt-12 border-b border-border pb-12">
        <div className="flex items-center space-x-3 mb-4"><div className="w-8 h-px bg-foreground/40" /><span className="text-[0.7rem] tracking-[0.25em] uppercase text-muted-foreground font-semibold">社区</span></div>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div><h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight mb-2 text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>学习社区</h1><p className="text-muted-foreground">与教师和同学交流学习心得</p></div>
          {user && (<Dialog open={showNewDiscussion} onOpenChange={setShowNewDiscussion}><DialogTrigger asChild><Button className="premium-btn text-xs h-11 px-6"><Plus className="h-4 w-4 mr-2" />发起讨论</Button></DialogTrigger><DialogContent className="bg-card border-border"><DialogHeader><DialogTitle className="text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>发起新讨论</DialogTitle></DialogHeader><div className="space-y-4 mt-4"><div className="space-y-2"><Label className="text-xs text-muted-foreground">选择课程</Label><select value={newDiscussion.courseId} onChange={(e) => setNewDiscussion({ ...newDiscussion, courseId: e.target.value })} className="w-full premium-input px-3 py-2.5 text-sm"><option value="">请选择课程</option>{courses.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}</select></div><div className="space-y-2"><Label className="text-xs text-muted-foreground">标题</Label><Input value={newDiscussion.title} onChange={(e) => setNewDiscussion({ ...newDiscussion, title: e.target.value })} placeholder="输入讨论标题..." className="premium-input text-sm" /></div><div className="space-y-2"><Label className="text-xs text-muted-foreground">内容</Label><Textarea value={newDiscussion.content} onChange={(e) => setNewDiscussion({ ...newDiscussion, content: e.target.value })} placeholder="分享你的想法..." rows={4} className="premium-input text-sm" /></div><div className="flex gap-3 pt-2"><DialogClose asChild><Button variant="ghost" className="premium-btn-ghost text-xs flex-1">取消</Button></DialogClose><Button onClick={handleCreate} className="premium-btn text-xs flex-1">发布</Button></div></div></DialogContent></Dialog>)}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" /><Input placeholder="搜索讨论..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10 h-11 premium-input text-sm" /></div>
        <select value={selectedCourse} onChange={(e) => setSelectedCourse(e.target.value)} className="premium-input px-4 h-11 text-sm w-full sm:w-48"><option value="all">全部课程</option>{courses.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}</select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="premium-card p-1 mb-6"><TabsTrigger value="all" className="text-xs data-[state=active]:bg-secondary data-[state=active]:text-foreground px-4 py-2">全部讨论</TabsTrigger><TabsTrigger value="my" className="text-xs data-[state=active]:bg-secondary data-[state=active]:text-foreground px-4 py-2">我的帖子</TabsTrigger></TabsList>
            <TabsContent value="all" className="space-y-4">
              {filtered.length > 0 ? filtered.map(d => (<Card key={d.id} className="premium-card"><CardContent className="p-6"><div className="flex items-start space-x-4"><Avatar className="h-10 w-10 ring-1 ring-border flex-shrink-0"><AvatarImage src={d.author.avatar} /><AvatarFallback className="bg-secondary text-foreground text-xs">{d.author.name[0]}</AvatarFallback></Avatar><div className="flex-1 min-w-0"><div className="flex items-center gap-2 mb-1"><h3 className="font-semibold text-foreground">{d.title}</h3><Badge className="premium-tag px-2 py-0.5">{d.courseTitle}</Badge></div><p className="text-sm text-muted-foreground mb-3 leading-relaxed">{d.content}</p><div className="flex items-center gap-5 text-xs text-muted-foreground"><span className="flex items-center"><Clock className="h-3 w-3 mr-1" />{d.createdAt}</span><button onClick={() => toggleDiscussionLike(d.id)} className="flex items-center hover:text-foreground transition-colors"><ThumbsUp className="h-3.5 w-3.5 mr-1" />{d.likes || 0}</button><button onClick={() => setReplyingTo(replyingTo === d.id ? null : d.id)} className="flex items-center hover:text-foreground transition-colors"><MessageCircle className="h-3.5 w-3.5 mr-1" />{d.replies?.length || 0} 回复</button></div>{replyingTo === d.id && (<div className="mt-4 pt-4 border-t border-border flex gap-2"><Input value={replyContent} onChange={(e) => setReplyContent(e.target.value)} placeholder="写下你的回复..." className="flex-1 premium-input text-sm h-9" /><Button onClick={() => handleReply(d.id)} size="sm" className="premium-btn h-9 px-3"><Send className="h-3.5 w-3.5" /></Button></div>)}{d.replies && d.replies.length > 0 && (<div className="mt-4 space-y-2 pl-4 border-l-2 border-border">{d.replies.map((r: any, i: number) => (<div key={i} className="text-sm"><span className="font-medium text-foreground">{r.authorName}</span><span className="text-muted-foreground ml-2">{r.content}</span></div>))}</div>)}</div></div></CardContent></Card>)) : (<div className="premium-card py-20 text-center"><MessageSquare className="h-10 w-10 text-muted-foreground mx-auto mb-4" /><p className="text-muted-foreground">暂无相关讨论</p></div>)}
            </TabsContent>
            <TabsContent value="my" className="space-y-4">
              {filtered.length > 0 ? filtered.map(d => (<Card key={d.id} className="premium-card"><CardContent className="p-6"><div className="flex items-start space-x-4"><Avatar className="h-10 w-10 ring-1 ring-border flex-shrink-0"><AvatarImage src={d.author.avatar} /><AvatarFallback className="bg-secondary text-foreground text-xs">{d.author.name[0]}</AvatarFallback></Avatar><div className="flex-1"><div className="flex items-center gap-2 mb-1"><h3 className="font-semibold text-foreground">{d.title}</h3><Badge className="premium-tag px-2 py-0.5">{d.courseTitle}</Badge></div><p className="text-sm text-muted-foreground mb-3 leading-relaxed">{d.content}</p><div className="flex items-center gap-5 text-xs text-muted-foreground"><span className="flex items-center"><Clock className="h-3 w-3 mr-1" />{d.createdAt}</span><span className="flex items-center"><MessageCircle className="h-3.5 w-3.5 mr-1" />{d.replies?.length || 0} 条回复</span></div></div></div></CardContent></Card>)) : (<div className="premium-card py-20 text-center"><MessageSquare className="h-10 w-10 text-muted-foreground mx-auto mb-4" /><p className="text-muted-foreground mb-6">你还没有发起过讨论</p><Button onClick={() => setShowNewDiscussion(true)} className="premium-btn text-xs"><Plus className="h-4 w-4 mr-2" />发起讨论</Button></div>)}
            </TabsContent>
          </Tabs>
        </div>
        <div className="space-y-4">
          <div className="premium-card p-5 space-y-4">
            <h3 className="text-sm font-semibold text-foreground tracking-wide flex items-center"><TrendingUp className="h-4 w-4 mr-2" />热门话题</h3>
            {hotTopics.map((d,i) => (<div key={i} className="py-2 border-b border-border last:border-0"><p className="text-sm font-medium text-foreground truncate">{d.title}</p><p className="text-xs text-muted-foreground mt-1">{d.replies?.length||0} 条回复 · {d.courseTitle}</p></div>))}
            {hotTopics.length === 0 && <p className="text-xs text-muted-foreground">暂无热门话题</p>}
          </div>
          <div className="premium-card p-5 space-y-4">
            <h3 className="text-sm font-semibold text-foreground tracking-wide flex items-center"><UsersIcon className="h-4 w-4 mr-2" />社区指南</h3>
            <div className="text-xs text-muted-foreground space-y-2">
              <p>· 请保持友善和尊重的交流氛围</p>
              <p>· 发帖时请选择对应的课程分类</p>
              <p>· 鼓励分享学习心得和项目经验</p>
              <p>· 禁止发布广告或不当内容</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}