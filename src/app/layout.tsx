import type { Metadata } from 'next';
import '../index.css';
import siteConfig from '@/src/site.config';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.baseUrl),
  alternates: {
    canonical: '/',
  },
  title: {
    template: `欧易|%s | ${siteConfig.titleSuffix}`,
    default: `欧易|${siteConfig.titleDefault}`,
  },
  description: siteConfig.description,
  icons: {
    icon: '/favicon.ico',
    apple: '/favicon.ico',
  },
};

export default function RootLayout({ children }: { children: import('react').ReactNode }) {
  return (
    <html lang="zh-CN">
      <head>
        <script defer src="https://umamimy.vercel.app/script.js" data-website-id="f908f277-d9c2-4cab-82e5-6d46cf0b88d3" />
      </head>
      <body>{children}</body>
    </html>
  );
}
