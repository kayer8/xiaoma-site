import type { Metadata } from 'next';
import './globals.css';
import { ConsultProvider } from '@/components/consult-provider';
import { SiteShell } from '@/components/site-shell';

const SITE_URL = 'https://xiaomarun.com';
const SITE_NAME = '小马名片通';
const SITE_TITLE = '小马名片通｜微信电子名片小程序，名片制作与企业名片管理';
const SITE_DESCRIPTION =
  '小马名片通是微信小程序电子名片工具，3 分钟完成个人名片制作：自选名片模板、自由调整名片设计与内容模块，图文视频附件都能放进名片；企业可统一管理员工企业名片与席位，并查看名片访问数据。';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: '%s｜小马名片通',
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  verification: {
    google: 'c-tUR6gMqjd1K1OpCrRr28Y3OVBNVVevUGdORWannQY',
    other: {
      'msvalidate.01': '185CABB9FA04CDC31AD22283269D3370',
      'baidu-site-verification': 'codeva-wKDNDd9z9x',
    },
  },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: 'zh_CN',
    url: SITE_URL,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [{ url: '/og/og-cover-opt.jpg', width: 1376, height: 768, alt: '小马名片通微信小程序名片预览' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/og/og-cover-opt.jpg'],
  },
  icons: {
    icon: [
      { url: '/favicon-64.png', sizes: '64x64', type: 'image/png' },
      { url: '/favicon.ico' },
    ],
    apple: '/logo.png',
  },
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      description:
        '微信小程序电子名片工具，支持个人名片制作、名片模板与名片设计自定义，以及企业成员名片与席位统一管理，并提供名片访问数据统计。',
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      alternateName: '小马名片通企业官网',
      inLanguage: 'zh-CN',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <head>
        <meta name="theme-color" content="#1447E6" />
        <meta name="format-detection" content="telephone=no" />
        <script
          type="application/ld+json"
          // 结构化数据由服务端渲染输出，内容为固定常量。
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-slate-900 antialiased selection:bg-[#1447E6]/15 selection:text-[#1447E6]">
        <ConsultProvider>
          <SiteShell>{children}</SiteShell>
        </ConsultProvider>
      </body>
    </html>
  );
}
