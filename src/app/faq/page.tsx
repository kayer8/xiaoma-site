import type { Metadata } from 'next';
import { FaqView } from '@/components/faq-view';
import { FAQ_ITEMS } from '@/data/siteData';

export const metadata: Metadata = {
  title: '常见问题｜电子名片制作、企业名片管理与席位规则',
  description:
    '小马名片通常见问题：电子名片能展示哪些内容、企业免费席位规则、员工离职后席位如何处理、名片访问数据可以看什么、如何咨询开通企业名片。',
  alternates: { canonical: '/faq' },
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
};

export default function FaqRoute() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <FaqView />
    </>
  );
}
