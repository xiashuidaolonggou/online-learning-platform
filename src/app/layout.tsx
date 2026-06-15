import type { Metadata } from 'next';
import { Inspector } from 'react-dev-inspector';
import './globals.css';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: {
    default: '智慧学堂 | 在线学习平台',
    template: '%s | 智慧学堂',
  },
  description:
    '智慧学堂 - 现代化在线课程学习平台，提供优质课程、互动学习、证书认证等功能',
  keywords: [
    '在线学习',
    '课程平台',
    '智慧学堂',
    '在线教育',
    '技能培训',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isDev = process.env.COZE_PROJECT_ENV === 'DEV';

  return (
    <html lang="zh-CN">
      <body className="antialiased apple-bg min-h-screen">
        {isDev && <Inspector />}
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
