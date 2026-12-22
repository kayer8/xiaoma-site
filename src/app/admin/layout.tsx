import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '内容后台',
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-slate-50">{children}</div>;
}
