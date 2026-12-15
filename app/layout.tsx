import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'Ethan Snacks · 个人作品集',
  description: 'Ethan 的个人作品集。打开《卡布的小世界》，和孩子一起探索森林，认识扫地机器人。',
};

export const viewport: Viewport = { themeColor: '#fafaf6' };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <header>
          <h1><span className="orange" aria-hidden="true" />Ethan Snacks</h1>
          <a href="https://github.com/nightsu" className="github">
            GitHub <span aria-hidden="true">↗</span>
          </a>
        </header>
        <main>{children}</main>
        <footer>
          <span>© {new Date().getFullYear()} Ethan</span>
          <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">
            京ICP备2026088662号-1
          </a>
        </footer>
      </body>
    </html>
  );
}
