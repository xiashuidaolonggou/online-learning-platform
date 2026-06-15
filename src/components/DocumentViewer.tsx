'use client';

import { useState } from 'react';
import { FileText, Download, ExternalLink, FileSpreadsheet, File, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MaterialType } from '@/types';

interface DocumentViewerProps {
  src: string;
  title?: string;
  type: MaterialType;
  className?: string;
}

// Microsoft Office Online Viewer
const getOfficeViewerUrl = (url: string): string => {
  const encodedUrl = encodeURIComponent(url);
  return `https://view.officeapps.live.com/op/view.aspx?src=${encodedUrl}`;
};

// Google Docs Viewer
const getGoogleViewerUrl = (url: string): string => {
  const encodedUrl = encodeURIComponent(url);
  return `https://docs.google.com/viewer?url=${encodedUrl}&embedded=true`;
};

export function DocumentViewer({ src, title, type, className = '' }: DocumentViewerProps) {
  const [activeTab, setActiveTab] = useState<'download' | 'office' | 'google'>('download');

  // 获取文档图标
  const getDocumentIcon = () => {
    switch (type) {
      case 'word':
        return <FileText className="h-5 w-5 text-blue-400" />;
      case 'powerpoint':
        return <FileText className="h-5 w-5 text-orange-400" />;
      case 'excel':
        return <FileSpreadsheet className="h-5 w-5 text-green-400" />;
      case 'pdf':
        return <FileText className="h-5 w-5 text-red-400" />;
      default:
        return <File className="h-5 w-5 text-oklch-0.5-0.1-270" />;
    }
  };

  // 获取文档类型名称
  const getDocumentTypeName = () => {
    switch (type) {
      case 'word':
        return 'Word文档';
      case 'powerpoint':
        return 'PowerPoint演示';
      case 'excel':
        return 'Excel表格';
      case 'pdf':
        return 'PDF文档';
      default:
        return '文档';
    }
  };

  // 下载文档
  const handleDownload = () => {
    if (src && src !== '#') {
      const link = document.createElement('a');
      link.href = src;
      link.download = title || 'document';
      link.click();
    }
  };

  // 在新标签页打开
  const handleOpenInNewTab = (url: string) => {
    if (url && url !== '#') {
      window.open(url, '_blank');
    }
  };

  // 检查是否有有效的URL
  const hasValidUrl = src && src !== '#';

  return (
    <div className={`flex flex-col ${className}`}>
      {/* 工具栏 */}
      <div className="flex items-center justify-between p-3 bg-oklch-0.23-0.04-270/80 border border-oklch-0.32-0.08-270/50 rounded-t-xl">
        <div className="flex items-center space-x-2">
          {getDocumentIcon()}
          <span className="text-sm font-medium text-oklch-0.85-0.15-200">{title || getDocumentTypeName()}</span>
        </div>
        
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={handleDownload}
          className="text-oklch-0.6-0.1-270 hover:text-oklch-0.85-0.15-200"
        >
          <Download className="h-4 w-4 mr-2" />
          下载
        </Button>
      </div>

      {/* 文档预览区域 */}
      <div className="flex-1 min-h-[500px] bg-oklch-0.18-0.02-270 border border-t-0 border-oklch-0.32-0.08-270/50 rounded-b-xl">
        {!hasValidUrl ? (
          // 没有文档的情况
          <div className="flex flex-col items-center justify-center h-full p-8">
            <div className="w-16 h-16 bg-oklch-0.3-0.05-270/30 rounded-full flex items-center justify-center mb-4">
              {getDocumentIcon()}
            </div>
            <h3 className="text-lg font-medium text-oklch-0.6-0.1-270 mb-2">暂无{getDocumentTypeName()}</h3>
            <p className="text-sm text-oklch-0.5-0.1-270">请上传文档后查看</p>
          </div>
        ) : (
          // 有文档的情况 - 使用Tabs展示不同预览方案
          <Tabs defaultValue="download" value={activeTab} onValueChange={(v) => setActiveTab(v as any)}>
            <TabsList className="w-full justify-start border-b border-oklch-0.32-0.08-270/50 bg-transparent rounded-none">
              <TabsTrigger value="download" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-b-pink-500 data-[state=active]:shadow-none rounded-none">
                下载查看
              </TabsTrigger>
              <TabsTrigger value="office" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-b-pink-500 data-[state=active]:shadow-none rounded-none">
                Microsoft预览
              </TabsTrigger>
              <TabsTrigger value="google" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-b-pink-500 data-[state=active]:shadow-none rounded-none">
                Google预览
              </TabsTrigger>
            </TabsList>

            {/* 下载查看 */}
            <TabsContent value="download" className="p-6">
              <div className="flex flex-col items-center justify-center py-12">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center mb-6">
                  {getDocumentIcon()}
                </div>
                <h3 className="text-xl font-semibold text-oklch-0.85-0.15-200 mb-2">
                  {title || getDocumentTypeName()}
                </h3>
                <p className="text-oklch-0.55-0.1-270 text-center mb-6 max-w-md">
                  Word、PowerPoint、Excel等Office文档建议下载后在本地查看，以获得最佳体验
                </p>
                
                <div className="flex items-center space-x-4">
                  <Button onClick={handleDownload} className="gradient-btn text-oklch-0.145-0-0">
                    <Download className="h-4 w-4 mr-2" />
                    下载文档
                  </Button>
                  <Button 
                    variant="ghost" 
                    onClick={() => handleOpenInNewTab(src)}
                    className="text-oklch-0.75-0.1-270 hover:text-oklch-0.85-0.15-200"
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    直接打开
                  </Button>
                </div>
              </div>
            </TabsContent>

            {/* Microsoft预览 */}
            <TabsContent value="office" className="p-0">
              <div className="h-[500px]">
                <iframe
                  src={getOfficeViewerUrl(src)}
                  className="w-full h-full"
                  title="Microsoft Office预览"
                />
              </div>
            </TabsContent>

            {/* Google预览 */}
            <TabsContent value="google" className="p-0">
              <div className="h-[500px]">
                <iframe
                  src={getGoogleViewerUrl(src)}
                  className="w-full h-full"
                  title="Google Docs预览"
                />
              </div>
            </TabsContent>
          </Tabs>
        )}
      </div>

      {/* 底部提示 */}
      {hasValidUrl && (
        <div className="p-3 bg-yellow-500/10 border-t border-yellow-500/20 rounded-b-xl">
          <div className="flex items-start space-x-2">
            <AlertCircle className="h-4 w-4 text-yellow-400 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-yellow-300">
              <p className="font-medium mb-1">提示</p>
              <p>
                • 下载后在本地打开可获得最佳体验<br />
                • Microsoft/Google预览需要文档可公网访问<br />
                • 支持的格式：.doc, .docx, .ppt, .pptx, .xls, .xlsx, .pdf
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
