'use client';

import { useRouter } from 'next/navigation';
import { FaqPage } from '@/components/FaqPage';
import { useConsult } from '@/components/consult-provider';

/** 常见问题页的客户端视图：返回首页与咨询弹窗通过 Next 路由和全局 Provider 处理。 */
export function FaqView() {
  const router = useRouter();
  const { openConsult } = useConsult();

  return <FaqPage onBackHome={() => router.push('/')} onOpenConsult={openConsult} />;
}
