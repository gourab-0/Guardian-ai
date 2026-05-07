'use client';

import { useEffect } from 'react';
import { useDashboardStore } from '@/lib/store';

export const SimulationLoader = () => {
  const tick = useDashboardStore((state) => state.tick);

  useEffect(() => {
    const interval = setInterval(() => {
      tick();
    }, 5000);

    return () => clearInterval(interval);
  }, [tick]);

  return null;
};
