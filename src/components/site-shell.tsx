'use client';

import React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { useConsult } from './consult-provider';

/** 站点统一外壳：导航、内容、页脚。路由跳转与锚点滚动都在这里适配 Next。 */
export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { openConsult } = useConsult();

  const gotoSection = (sectionId: string) => {
    if (pathname === '/') {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    router.push(`/#${sectionId}`);
  };

  const openFaq = () => {
    router.push('/faq');
  };

  return (
    <>
      <Navbar
        currentPage={pathname === '/faq' ? 'faq' : 'home'}
        onNavigateSection={gotoSection}
        onOpenFaqPage={openFaq}
        onOpenConsult={() => openConsult('了解小马名片通个人版或企业版方案')}
      />
      <main className="flex-1">{children}</main>
      <Footer
        onNavigateSection={gotoSection}
        onOpenFaqPage={openFaq}
        onOpenConsult={openConsult}
      />
    </>
  );
}
