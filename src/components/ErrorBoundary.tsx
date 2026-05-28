import { Component, type ErrorInfo, type PropsWithChildren, type ReactNode } from 'react';
import { Result } from 'antd';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<PropsWithChildren, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('页面渲染异常', error, info);
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return <Result status="500" title="页面异常" subTitle="请稍后刷新重试" />;
    }

    // 面试点：Class 组件仍适合 Error Boundary；函数组件负责主业务，生命周期逻辑用 Hooks 表达。
    return this.props.children;
  }
}
