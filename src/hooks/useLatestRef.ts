import { useEffect, useRef } from 'react';

export function useLatestRef<T>(value: T) {
  const latestRef = useRef(value);

  useEffect(() => {
    latestRef.current = value;
  }, [value]);

  // 面试点：useRef 既可访问 DOM，也可保存可变值；修改 current 不触发渲染，适合解决闭包读取旧值的问题。
  return latestRef;
}
