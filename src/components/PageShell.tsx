import type { PropsWithChildren, ReactNode } from 'react';
import './PageShell.scss';

interface PageShellProps {
  title: string;
  description?: string;
  extra?: ReactNode;
}

export function PageShell({ title, description, extra, children }: PropsWithChildren<PageShellProps>) {
  return (
    <section className="page-shell">
      <header className="page-shell__header">
        <div>
          <h1>{title}</h1>
          {description ? <p>{description}</p> : null}
        </div>
        {extra ? <div className="page-shell__extra">{extra}</div> : null}
      </header>
      {/* 面试点：PropsWithChildren 明确声明 children，适合企业级布局组件、弹窗组件等组合场景。 */}
      {children}
    </section>
  );
}
