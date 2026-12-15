import type { Metadata, Viewport } from 'next';
import Image from 'next/image';
import type { ReactNode } from 'react';
import policeFiling from '../police-filing.png';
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
          <a href="https://beian.mps.gov.cn/#/query/webSearch?code=11010802051750" target="_blank" rel="noopener noreferrer">
            <Image src={policeFiling} width={18} height={20} alt="" />
            京公网安备11010802051750号
          </a>
        </footer>
      </body>
    </html>
  );
}
