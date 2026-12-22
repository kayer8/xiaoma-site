'use client';

import { AnalyticsSection } from '@/components/AnalyticsSection';
import { CardShowcaseSection } from '@/components/CardShowcaseSection';
import { EnterpriseOnboardingSection } from '@/components/EnterpriseOnboardingSection';
import { FaqPreviewSection } from '@/components/FaqPreviewSection';
import { HeroSection } from '@/components/HeroSection';
import { IndustryShowcaseSection } from '@/components/IndustryShowcaseSection';
import { OverseasSection } from '@/components/OverseasSection';
import { PosterQrSection } from '@/components/PosterQrSection';
import { PricingSection } from '@/components/PricingSection';
import { PrivateDeploymentSection } from '@/components/PrivateDeploymentSection';
import { TeamManagementSection } from '@/components/TeamManagementSection';
import { WorkflowSection } from '@/components/WorkflowSection';
import { useConsult } from '@/components/consult-provider';

/** 首页内容骨架：12 个内容区块，顺序与旧版 Vite 站点保持一致。 */
export function HomeSections() {
  const { openConsult } = useConsult();

  const gotoSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <HeroSection
        onLearnMore={() => gotoSection('card-showcase')}
        onOpenConsult={() => openConsult('咨询小马名片通产品与企业开通方案')}
      />
      <CardShowcaseSection />
      <WorkflowSection />
      <PosterQrSection onOpenConsult={openConsult} />
      <TeamManagementSection />
      <EnterpriseOnboardingSection />
      <IndustryShowcaseSection />
      <AnalyticsSection />
      <PrivateDeploymentSection onOpenConsult={openConsult} />
      <OverseasSection onOpenConsult={openConsult} />
      <PricingSection onOpenConsult={openConsult} />
      <FaqPreviewSection onOpenFaqPage={() => {}} onOpenConsult={openConsult} />
    </>
  );
}
