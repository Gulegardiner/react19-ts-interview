import { useEffect, useState } from 'react';

export type DeviceType = 'mobile' | 'pad' | 'desktop';

function resolveDevice(width: number): DeviceType {
  if (width < 768) return 'mobile';
  if (width < 1280) return 'pad';
  return 'desktop';
}

export function useDevice() {
  const [device, setDevice] = useState<DeviceType>(() => resolveDevice(window.innerWidth));

  useEffect(() => {
    const handleResize = () => setDevice(resolveDevice(window.innerWidth));
    window.addEventListener('resize', handleResize);

    // 面试点：useEffect 返回清理函数等价于 class 组件 componentWillUnmount，用于移除订阅/定时器。
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return device;
}
