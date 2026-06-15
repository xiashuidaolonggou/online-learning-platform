'use client';

import { useCallback, useState } from 'react';
import { Upload, X, FileText, Image as ImageIcon, Video, FileSpreadsheet, File } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface FileUploadProps {
  accept?: string;
  multiple?: boolean;
  maxFiles?: number;
  onFilesSelected?: (files: File[]) => void;
  className?: string;
}

const FileIcon = ({ type }: { type: string }) => {
  if (type.startsWith('image/')) {
    return <ImageIcon className="h-8 w-8 text-purple-400" />;
  } else if (type.startsWith('video/')) {
    return <Video className="h-8 w-8 text-pink-400" />;
  } else if (type.includes('pdf')) {
    return <FileText className="h-8 w-8 text-red-400" />;
  } else if (type.includes('word') || type.includes('document')) {
    return <FileText className="h-8 w-8 text-blue-400" />;
  } else if (type.includes('sheet') || type.includes('excel')) {
    return <FileSpreadsheet className="h-8 w-8 text-green-400" />;
  } else if (type.includes('presentation') || type.includes('powerpoint')) {
    return <FileSpreadsheet className="h-8 w-8 text-orange-400" />;
  }
  return <File className="h-8 w-8 text-oklch-0.6-0.1-270" />;
};

const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

export function FileUpload({ 
  accept, 
  multiple = false, 
  maxFiles = 10, 
  onFilesSelected,
  className = ''
}: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    processFiles(files);
  }, []);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    processFiles(files);
  }, []);

  const processFiles = (files: File[]) => {
    let validFiles = files;
    
    // 如果指定了accept，过滤文件
    if (accept) {
      const acceptTypes = accept.split(',').map(t => t.trim());
      validFiles = files.filter(file => {
        return acceptTypes.some(type => {
          if (type.startsWith('.')) {
            return file.name.toLowerCase().endsWith(type.toLowerCase());
          }
          return file.type.includes(type.replace('/*', ''));
        });
      });
    }
    
    // 限制文件数量
    if (validFiles.length > maxFiles) {
      validFiles = validFiles.slice(0, maxFiles);
    }
    
    if (validFiles.length > 0) {
      setSelectedFiles(prev => {
        const newFiles = [...prev, ...validFiles];
        const uniqueFiles = newFiles.filter((file, index, self) =>
          index === self.findIndex(f => f.name === file.name && f.size === file.size)
        );
        return uniqueFiles.slice(0, maxFiles);
      });
      
      if (onFilesSelected) {
        onFilesSelected(validFiles);
      }
    }
  };

  const removeFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className={className}>
      {/* 拖放区域 */}
      <Card
        className={`border-2 border-dashed transition-all cursor-pointer ${
          isDragging 
            ? 'border-pink-500 bg-pink-500/10' 
            : 'border-oklch-0.32-0.08-270/50 bg-oklch-0.23-0.04-270/60 hover:border-pink-500/50 hover:bg-pink-500/5'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => document.getElementById('file-input')?.click()}
      >
        <div className="p-8 text-center">
          <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center transition-all ${
            isDragging 
              ? 'bg-pink-500/20 scale-110' 
              : 'bg-oklch-0.25-0.05-270/80'
          }`}>
            <Upload className={`h-8 w-8 ${isDragging ? 'text-pink-400' : 'text-oklch-0.6-0.1-270'}`} />
          </div>
          <h3 className="text-lg font-semibold text-oklch-0.9-0.2-150 mb-2">
            {isDragging ? '松开鼠标上传文件' : '拖拽文件到这里'}
          </h3>
          <p className="text-oklch-0.55-0.1-270 mb-4">
            或者点击选择文件
          </p>
          <Button 
            variant="ghost" 
            className="text-oklch-0.85-0.15-200 hover:text-oklch-0.9-0.25-150 hover:bg-oklch-0.25-0.05-270/50"
            type="button"
          >
            <Upload className="h-4 w-4 mr-2" />
            选择文件
          </Button>
        </div>
        <input
          id="file-input"
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleFileInput}
          className="hidden"
        />
      </Card>

      {/* 已选择的文件列表 */}
      {selectedFiles.length > 0 && (
        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between text-sm text-oklch-0.6-0.1-270">
            <span>已选择 {selectedFiles.length} 个文件</span>
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-oklch-0.55-0.1-270 hover:text-oklch-0.7-0.1-270"
              type="button"
              onClick={() => setSelectedFiles([])}
            >
              清空全部
            </Button>
          </div>
          <div className="space-y-2">
            {selectedFiles.map((file, index) => (
              <div 
                key={`${file.name}-${file.size}-${index}`}
                className="flex items-center justify-between p-3 bg-oklch-0.23-0.04-270/60 rounded-xl border border-oklch-0.32-0.08-270/30"
              >
                <div className="flex items-center space-x-3 flex-1 min-w-0">
                  <FileIcon type={file.type} />
                  <div className="flex-1 min-w-0">
                    <p className="text-oklch-0.85-0.15-200 text-sm font-medium truncate">
                      {file.name}
                    </p>
                    <p className="text-oklch-0.55-0.1-270 text-xs">
                      {formatFileSize(file.size)}
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-oklch-0.5-0.1-270 hover:text-red-400 hover:bg-red-500/10 ml-2"
                  type="button"
                  onClick={() => removeFile(index)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
