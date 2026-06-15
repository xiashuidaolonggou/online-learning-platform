'use client';

import { useState } from 'react';
import { FileText, Download, ExternalLink, ZoomIn, ZoomOut, RotateCw, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface PDFViewerProps {
  src: string;
  title?: string;
  className?: string;
}

export function PDFViewer({ src, title, className = '' }: PDFViewerProps) {
  const [scale, setScale] = useState(100);
  const [error, setError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // 缩放控制
  const zoomIn = () => setScale(Math.min(200, scale + 25));
  const zoomOut = () => setScale(Math.max(50, scale - 25));
  const resetZoom = () => setScale(100);

  // 下载PDF
  const handleDownload = () => {
    if (src && src !== '#') {
      const link = document.createElement('a');
      link.href = src;
      link.download = title || 'document.pdf';
      link.click();
    }
  };

  // 在新标签页打开
  const handleOpenInNewTab = () => {
    if (src && src !== '#') {
      window.open(src, '_blank');
    }
  };

  const handleLoad = () => {
    setIsLoading(false);
    setError(false);
  };

  const handleError = () => {
    setIsLoading(false);
    setError(true);
  };

  return (
    <div className={`flex flex-col ${className}`}>
      {/* 工具栏 */}
      <div className="flex items-center justify-between p-3 bg-oklch-0.23-0.04-270/80 border border-oklch-0.32-0.08-270/50 rounded-t-xl">
        <div className="flex items-center space-x-2">
          <FileText className="h-5 w-5 text-red-400" />
          <span className="text-sm font-medium text-oklch-0.85-0.15-200">{title || 'PDF文档'}</span>
        </div>
        
        <div className="flex items-center space-x-2">
          {/* 缩放控制 */}
          <div className="flex items-center space-x-1 bg-oklch-0.18-0.02-270 rounded-lg p-1">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={zoomOut}
              className="h-8 w-8 text-oklch-0.6-0.1-270 hover:text-oklch-0.85-0.15-200"
            >
              <ZoomOut className="h-4 w-4" />
            </Button>
            <span className="text-sm text-oklch-0.6-0.1-270 w-12 text-center">{scale}%</span>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={zoomIn}
              className="h-8 w-8 text-oklch-0.6-0.1-270 hover:text-oklch-0.85-0.15-200"
            >
              <ZoomIn className="h-4 w-4" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={resetZoom}
              className="h-8 w-8 text-oklch-0.6-0.1-270 hover:text-oklch-0.85-0.15-200"
            >
              <RotateCw className="h-4 w-4" />
            </Button>
          </div>

          {/* 操作按钮 */}
          <div className="flex items-center space-x-2">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={handleDownload}
              className="text-oklch-0.6-0.1-270 hover:text-oklch-0.85-0.15-200"
            >
              <Download className="h-4 w-4 mr-2" />
              下载
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={handleOpenInNewTab}
              className="text-oklch-0.6-0.1-270 hover:text-oklch-0.85-0.15-200"
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              新标签页
            </Button>
          </div>
        </div>
      </div>

      {/* PDF预览区域 */}
      <div className="flex-1 min-h-[500px] bg-oklch-0.18-0.02-270 border border-t-0 border-oklch-0.32-0.08-270/50 rounded-b-xl overflow-hidden">
        {error ? (
          // 错误状态
          <div className="flex flex-col items-center justify-center h-full p-8">
            <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mb-4">
              <AlertCircle className="h-8 w-8 text-red-400" />
            </div>
            <h3 className="text-lg font-medium text-red-300 mb-2">无法预览PDF文档</h3>
            <p className="text-oklch-0.5-0.1-270 text-center mb-4 max-w-md">
              该PDF文档可能无法直接在浏览器中预览，请尝试下载后查看
            </p>
            <div className="flex items-center space-x-3">
              <Button onClick={handleDownload} className="gradient-btn text-oklch-0.145-0-0">
                <Download className="h-4 w-4 mr-2" />
                下载文档
              </Button>
              <Button 
                variant="ghost" 
                onClick={handleOpenInNewTab}
                className="text-oklch-0.75-0.1-270 hover:text-oklch-0.85-0.15-200"
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                新标签页打开
              </Button>
            </div>
          </div>
        ) : (
          // 正常预览
          <div 
            className="w-full h-full flex items-center justify-center bg-gray-200"
            style={{ 
              transform: `scale(${scale / 100})`,
              transformOrigin: 'top center'
            }}
          >
            {src && src !== '#' ? (
              <iframe
                src={`${src}#toolbar=1&navpanes=1&scrollbar=1`}
                className="w-full h-full min-h-[500px]"
                onLoad={handleLoad}
                onError={handleError}
                title={title || 'PDF预览'}
              />
            ) : (
              <div className="flex flex-col items-center justify-center h-full p-8 text-center">
                <FileText className="h-16 w-16 text-oklch-0.4-0.1-270 mb-4" />
                <h3 className="text-lg font-medium text-oklch-0.6-0.1-270 mb-2">暂无PDF文档</h3>
                <p className="text-sm text-oklch-0.5-0.1-270">请上传PDF文档后预览</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
