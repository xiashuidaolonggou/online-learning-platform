'use client';

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { VideoPlayer } from '@/components/VideoPlayer';
import { PDFViewer } from '@/components/PDFViewer';
import { DocumentViewer } from '@/components/DocumentViewer';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

// 示例数据
const sampleVideoUrl = 'https://www.w3schools.com/html/mov_bbb.mp4';
const samplePdfUrl = 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf';

export default function LearningDemoPage() {
  const [activeTab, setActiveTab] = useState('video');

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/10 to-gray-900 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 页面标题 */}
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center text-pink-400 hover:text-pink-300 mb-4 transition-colors">
            <ArrowLeft className="h-4 w-4 mr-2" />
            返回首页
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent mb-2">
            课程学习模块演示
          </h1>
          <p className="text-oklch-0.6-0.1-270">
            展示专业的在线学习平台核心组件，包括视频播放器、PDF预览器、文档预览器等
          </p>
        </div>

        {/* 功能介绍 */}
        <Card className="glass-card border-0 mb-8">
          <CardHeader>
            <CardTitle className="text-xl text-oklch-0.95-0.25-150">✨ 已实现的核心功能</CardTitle>
            <CardDescription className="text-oklch-0.6-0.1-270">
              以下是为在线学习平台设计并实现的专业组件
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start space-x-3 p-4 rounded-lg bg-oklch-0.23-0.04-270/40">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="h-5 w-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-medium text-oklch-0.85-0.15-200 mb-1">视频播放器</h3>
                  <p className="text-sm text-oklch-0.55-0.1-270">
                    专业的HTML5视频播放器，支持播放、暂停、进度条、音量控制、全屏等功能
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-4 rounded-lg bg-oklch-0.23-0.04-270/40">
                <div className="w-10 h-10 bg-gradient-to-br from-red-500/20 to-orange-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="h-5 w-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-medium text-oklch-0.85-0.15-200 mb-1">PDF预览器</h3>
                  <p className="text-sm text-oklch-0.55-0.1-270">
                    内嵌PDF预览，支持缩放、下载、新标签页打开等功能
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-4 rounded-lg bg-oklch-0.23-0.04-270/40">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="h-5 w-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-medium text-oklch-0.85-0.15-200 mb-1">文档预览器</h3>
                  <p className="text-sm text-oklch-0.55-0.1-270">
                    支持Word、PowerPoint、Excel等Office文档的多种预览方案
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-4 rounded-lg bg-oklch-0.23-0.04-270/40">
                <div className="w-10 h-10 bg-gradient-to-br from-green-500/20 to-teal-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="h-5 w-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-medium text-oklch-0.85-0.15-200 mb-1">课程目录导航</h3>
                  <p className="text-sm text-oklch-0.55-0.1-270">
                    可折叠的章节-小节导航，支持学习进度跟踪和完成状态
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 组件演示 */}
        <Tabs defaultValue="video" value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="w-full justify-start border-b border-oklch-0.32-0.08-270/50 bg-transparent rounded-none mb-6">
            <TabsTrigger value="video" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-b-pink-500 data-[state=active]:shadow-none rounded-none">
              视频播放器
            </TabsTrigger>
            <TabsTrigger value="pdf" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-b-pink-500 data-[state=active]:shadow-none rounded-none">
              PDF预览器
            </TabsTrigger>
            <TabsTrigger value="document" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-b-pink-500 data-[state=active]:shadow-none rounded-none">
              文档预览器
            </TabsTrigger>
          </TabsList>

          {/* 视频播放器演示 */}
          <TabsContent value="video" className="space-y-6">
            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle className="text-xl text-oklch-0.95-0.25-150">视频播放器演示</CardTitle>
                <CardDescription className="text-oklch-0.6-0.1-270">
                  支持播放、暂停、进度条、音量控制、全屏等功能
                </CardDescription>
              </CardHeader>
              <CardContent>
                <VideoPlayer 
                  src={sampleVideoUrl}
                  title="示例视频 - Big Buck Bunny"
                  className="rounded-xl overflow-hidden"
                />
                <div className="mt-6 p-4 rounded-lg bg-oklch-0.23-0.04-270/40">
                  <h4 className="font-medium text-oklch-0.85-0.15-200 mb-2">🎬 功能特性</h4>
                  <ul className="space-y-2 text-sm text-oklch-0.6-0.1-270">
                    <li>• 播放/暂停控制</li>
                    <li>• 进度条拖拽</li>
                    <li>• 音量调节和静音</li>
                    <li>• 全屏播放</li>
                    <li>• 自动隐藏控制栏</li>
                    <li>• 时间显示</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* PDF预览器演示 */}
          <TabsContent value="pdf" className="space-y-6">
            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle className="text-xl text-oklch-0.95-0.25-150">PDF预览器演示</CardTitle>
                <CardDescription className="text-oklch-0.6-0.1-270">
                  支持缩放、下载、新标签页打开等功能
                </CardDescription>
              </CardHeader>
              <CardContent>
                <PDFViewer 
                  src={samplePdfUrl}
                  title="示例PDF文档"
                  className="rounded-xl overflow-hidden"
                />
                <div className="mt-6 p-4 rounded-lg bg-oklch-0.23-0.04-270/40">
                  <h4 className="font-medium text-oklch-0.85-0.15-200 mb-2">📄 功能特性</h4>
                  <ul className="space-y-2 text-sm text-oklch-0.6-0.1-270">
                    <li>• 内嵌iframe预览</li>
                    <li>• 缩放控制（50%-200%）</li>
                    <li>• 一键下载</li>
                    <li>• 新标签页打开</li>
                    <li>• 错误处理</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 文档预览器演示 */}
          <TabsContent value="document" className="space-y-6">
            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle className="text-xl text-oklch-0.95-0.25-150">文档预览器演示</CardTitle>
                <CardDescription className="text-oklch-0.6-0.1-270">
                  支持Word、PowerPoint、Excel等Office文档的多种预览方案
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <Button 
                    variant="ghost" 
                    className="h-auto py-6 flex-col items-center justify-center border border-oklch-0.32-0.08-270/30 hover:bg-oklch-0.23-0.04-270/60"
                  >
                    <svg className="h-12 w-12 text-blue-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span className="text-oklch-0.85-0.15-200 font-medium">Word文档</span>
                  </Button>
                  <Button 
                    variant="ghost" 
                    className="h-auto py-6 flex-col items-center justify-center border border-oklch-0.32-0.08-270/30 hover:bg-oklch-0.23-0.04-270/60"
                  >
                    <svg className="h-12 w-12 text-orange-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                    <span className="text-oklch-0.85-0.15-200 font-medium">PowerPoint</span>
                  </Button>
                  <Button 
                    variant="ghost" 
                    className="h-auto py-6 flex-col items-center justify-center border border-oklch-0.32-0.08-270/30 hover:bg-oklch-0.23-0.04-270/60"
                  >
                    <svg className="h-12 w-12 text-green-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span className="text-oklch-0.85-0.15-200 font-medium">Excel表格</span>
                  </Button>
                </div>

                <DocumentViewer 
                  src={samplePdfUrl}
                  title="示例文档"
                  type="pdf"
                  className="rounded-xl overflow-hidden"
                />

                <div className="mt-6 p-4 rounded-lg bg-oklch-0.23-0.04-270/40">
                  <h4 className="font-medium text-oklch-0.85-0.15-200 mb-2">📁 预览方案</h4>
                  <ul className="space-y-2 text-sm text-oklch-0.6-0.1-270">
                    <li>• <strong>下载查看：</strong>推荐方案，下载到本地获得最佳体验</li>
                    <li>• <strong>Microsoft预览：</strong>使用Office Online Viewer在线预览</li>
                    <li>• <strong>Google预览：</strong>使用Google Docs Viewer在线预览</li>
                    <li>• <strong>支持格式：</strong>.doc, .docx, .ppt, .pptx, .xls, .xlsx, .pdf</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* 技术说明 */}
        <Card className="glass-card border-0 mt-8">
          <CardHeader>
            <CardTitle className="text-xl text-oklch-0.95-0.25-150">🛠️ 技术实现</CardTitle>
            <CardDescription className="text-oklch-0.6-0.1-270">
              组件技术栈和实现说明
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-oklch-0.85-0.15-200 mb-3">技术栈</h4>
                <ul className="space-y-2 text-sm text-oklch-0.6-0.1-270">
                  <li>• React 19 + TypeScript 5</li>
                  <li>• Next.js 16 (App Router)</li>
                  <li>• Tailwind CSS 4</li>
                  <li>• shadcn/ui 组件库</li>
                  <li>• Lucide Icons 图标库</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-oklch-0.85-0.15-200 mb-3">文件结构</h4>
                <ul className="space-y-2 text-sm text-oklch-0.6-0.1-270">
                  <li>• <code className="text-pink-300">src/components/VideoPlayer.tsx</code> - 视频播放器</li>
                  <li>• <code className="text-pink-300">src/components/PDFViewer.tsx</code> - PDF预览器</li>
                  <li>• <code className="text-pink-300">src/components/DocumentViewer.tsx</code> - 文档预览器</li>
                  <li>• <code className="text-pink-300">src/components/CourseNavigator.tsx.temp</code> - 课程目录导航</li>
                  <li>• <code className="text-pink-300">src/app/learning-demo/page.tsx</code> - 演示页面</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
