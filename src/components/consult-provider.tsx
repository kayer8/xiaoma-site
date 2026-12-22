'use client';

import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { ConsultModal } from './ConsultModal';

interface ConsultContextValue {
  openConsult: (topic?: string) => void;
}

const ConsultContext = createContext<ConsultContextValue>({ openConsult: () => undefined });

/** 读取全局咨询弹窗控制器。 */
export function useConsult(): ConsultContextValue {
  return useContext(ConsultContext);
}

/**
 * 全站咨询弹窗的 Provider：导航、页脚、各内容区块都通过它打开同一个弹窗。
 */
export function ConsultProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState<string | undefined>(undefined);

  const openConsult = useCallback((nextTopic?: string) => {
    setTopic(nextTopic);
    setOpen(true);
  }, []);

  const value = useMemo(() => ({ openConsult }), [openConsult]);

  return (
    <ConsultContext.Provider value={value}>
      {children}
      <ConsultModal open={open} onClose={() => setOpen(false)} contextTopic={topic} />
    </ConsultContext.Provider>
  );
}
