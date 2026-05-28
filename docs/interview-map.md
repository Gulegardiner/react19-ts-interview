# React 面试题与项目代码映射

| 面试题方向 | 项目位置 | 说明 |
| --- | --- | --- |
| JSX 语法与实践 | `src/features/home/HomePage.tsx` | 条件渲染、列表渲染、组件组合 |
| 函数组件 vs Class 组件 | `src/components/ErrorBoundary.tsx` | Error Boundary 仍需要 Class 组件，业务页面使用函数组件 |
| Props 与组件通信 | `src/components/ResourceCard.tsx` | `resource` 下传、`onCollect` 事件上抛 |
| PropsWithChildren | `src/components/PageShell.tsx` | 企业级页面容器组件显式声明 children |
| 合成事件与事件类型 | `src/features/resources/ResourceListPage.tsx` | `React.ChangeEvent<HTMLInputElement>` 精确类型 |
| useState | `src/features/react-lab/ReactInterviewLabPage.tsx` | 本地输入态 |
| useReducer vs useState | `src/features/resources/ResourceListPage.tsx` | 复杂筛选条件用 reducer 管理 |
| useEffect 生命周期 | `src/hooks/useDevice.ts` | 挂载监听 resize，卸载清理监听 |
| useEffect 依赖陷阱 | `src/hooks/useDebouncedValue.ts` | `value/delay` 写入依赖数组 |
| useRef | `src/hooks/useLatestRef.ts`、`src/features/resources/ResourceListPage.tsx` | 保存可变值与访问 AntD Input 实例 |
| React 19 Actions | `src/features/react-lab/ReactInterviewLabPage.tsx` | `<form action={formAction}>`、`useActionState` |
| useFormStatus | `src/features/react-lab/ReactInterviewLabPage.tsx` | 提交按钮 pending 状态 |
| use Hook + Suspense | `src/features/react-lab/ReactInterviewLabPage.tsx` | 渲染中读取 Promise 和 Context |
| useOptimistic | `src/features/profile/ProfilePage.tsx` | 收藏移除乐观更新 |
| ref 作为 Prop | 可在 AntD/Input 和自定义组件扩展中使用 | React 19 不再强依赖 `forwardRef`，新组件可按普通 prop 设计 |
| React Compiler 理念 | `src/features/react-lab/ReactInterviewLabPage.tsx`、`src/components/ResourceCard.tsx` | 手动 `memo/useMemo/useCallback` 的收益边界 |
| React.memo/useMemo/useCallback | `src/components/ResourceCard.tsx`、`src/features/courses/CourseListPage.tsx` | 稳定 props、稳定列定义、减少子组件重渲染 |
| useContext 性能陷阱 | `src/app/App.tsx`、`src/stores/sessionStore.ts` | 全局低频配置使用 Provider，业务状态使用 Zustand selector |
| 自定义 Hooks 与泛型 | `src/hooks/useDebouncedValue.ts` | `useDebouncedValue<T>` 泛型 Hook |
| Zod 运行时校验 | `src/utils/zodSchemas.ts` | 表单运行时校验 + TS 类型推导 |
| Utility Types | `src/components/GenericTable.tsx` | `Pick<TableProps<T>, 'columns' | 'loading'>` 复用组件类型 |
| React Router v6 懒加载 | `src/router/routes.tsx` | `lazy + Suspense + createBrowserRouter` |
| Zustand | `src/stores/sessionStore.ts` | 登录用户、角色、系统配置 |
| React Query | `src/features/home/HomePage.tsx`、`src/features/resources/ResourceListPage.tsx` | 服务端状态、缓存、失效刷新 |
| React Hook Form + Zod | `src/features/react-lab/ReactInterviewLabPage.tsx` | 类型安全、高性能表单 |
| Virtual DOM / Diff / Fiber / Lane | `src/features/home/HomePage.tsx`、`src/features/react-lab/ReactInterviewLabPage.tsx` | `key`、协调、可中断渲染、优先级解释 |
| startTransition/useTransition | `src/features/resources/ResourceListPage.tsx` | 搜索筛选作为非紧急更新 |
| Hooks 顶层调用规则 | 所有函数组件 | Hook 调用保持在组件顶层，避免条件分支破坏链表顺序 |

## 重构取舍

- 原项目是 Vue 2 + Vuex + Element UI + Webpack；新项目迁移到 React 19 + Zustand + React Query + Ant Design + Vite。
- 原项目接口文件保留“按业务模块拆分”的思想，新项目放在 `src/common/interface`。
- 当前实现使用 mock 数据承接核心业务流，后续接真实接口时只替换 interface 层，不需要改页面组件。
- 你要求使用 SCSS + Ant Design，因此没有引入 Tailwind；面试梗概中 Tailwind 相关内容可在技术选型讨论中说明为备选方案。
