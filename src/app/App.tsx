import { ConfigProvider, theme } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import { QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider } from 'react-router-dom';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { queryClient } from '@/app/queryClient';
import { router } from '@/router/routes';
import { useSessionStore } from '@/stores/sessionStore';

export function App() {
  const systemInfo = useSessionStore((state) => state.systemInfo);

  return (
    <ConfigProvider
      locale={zhCN}
      theme={{
        algorithm: theme.defaultAlgorithm,
        token: {
          colorPrimary: systemInfo.themeColor,
          borderRadius: 6,
        },
      }}
    >
      <QueryClientProvider client={queryClient}>
        <ErrorBoundary>
          <RouterProvider router={router} />
        </ErrorBoundary>
      </QueryClientProvider>
    </ConfigProvider>
  );
}
