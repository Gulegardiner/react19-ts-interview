import {
  createContext,
  memo,
  type Ref,
  Suspense,
  use,
  useActionState,
  useCallback,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useFormStatus } from 'react-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { Alert, Button, Card, Col, Form, Input, Row, Space, Statistic, Tag, Typography } from 'antd';
import { PageShell } from '@/components/PageShell';
import { recommendationSchema, type RecommendationFormValues } from '@/utils/zodSchemas';
import './ReactInterviewLabPage.scss';

interface ActionState {
  status: 'idle' | 'success' | 'error';
  message: string;
}

const TeachingContext = createContext('高校教参资源平台');
const statsPromise = Promise.resolve({ fiberSlices: 12, lanePriority: 'default', suspenseTasks: 3 });

async function submitAction(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const title = String(formData.get('title') || '');
  await new Promise((resolve) => window.setTimeout(resolve, 500));

  if (title.length < 2) {
    return { status: 'error', message: '书名至少 2 个字' };
  }

  return { status: 'success', message: `《${title}》已进入荐购流程` };
}

function SubmitButton() {
  const status = useFormStatus();
  return (
    <Button type="primary" htmlType="submit" loading={status.pending}>
      提交荐购
    </Button>
  );
}

function React19ActionForm() {
  const [state, formAction] = useActionState(submitAction, { status: 'idle', message: '' });

  return (
    <Card title="React 19 Actions">
      {/* 面试点：React 19 支持 form 的 action 直接接收函数；useActionState 管理 pending/error/success 状态。 */}
      <form action={formAction} className="react-lab__native-form">
        <Input name="title" placeholder="请输入荐购书名" />
        <SubmitButton />
      </form>
      {state.message ? (
        <Alert
          className="react-lab__alert"
          type={state.status === 'success' ? 'success' : 'error'}
          message={state.message}
        />
      ) : null}
    </Card>
  );
}

function RefAsPropInput({ ref, placeholder }: { ref?: Ref<HTMLInputElement>; placeholder: string }) {
  // 面试点：React 19 允许函数组件直接把 ref 当作 prop 接收，很多场景不再需要 forwardRef 包一层。
  return <input ref={ref} className="react-lab__raw-input" placeholder={placeholder} />;
}

function SuspenseStats() {
  const contextName = use(TeachingContext);
  const stats = use(statsPromise);

  return (
    <Row gutter={[16, 16]}>
      <Col xs={24} md={8}>
        <Statistic title={`${contextName} Fiber 切片`} value={stats.fiberSlices} />
      </Col>
      <Col xs={24} md={8}>
        <Statistic title="Lane 优先级" value={stats.lanePriority} />
      </Col>
      <Col xs={24} md={8}>
        <Statistic title="Suspense 数据任务" value={stats.suspenseTasks} />
      </Col>
    </Row>
  );
}

const MemoKnowledgeCard = memo(function MemoKnowledgeCard({ title, tags }: { title: string; tags: string[] }) {
  return (
    <Card size="small" title={title}>
      <Space wrap>
        {tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </Space>
    </Card>
  );
});

export default function ReactInterviewLabPage() {
  const renderCountRef = useRef(0);
  const rawInputRef = useRef<HTMLInputElement>(null);
  const [keyword, setKeyword] = useState('');
  const renderCount = ++renderCountRef.current;
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RecommendationFormValues>({
    resolver: zodResolver(recommendationSchema),
    defaultValues: {
      title: '',
      author: '',
      isbn: '',
      reason: '',
    },
  });

  const knowledgeTags = useMemo(
    () => ['React.memo', 'useMemo', 'useCallback', 'React Compiler 迁移策略'],
    [],
  );
  const handleKeywordChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    setKeyword(event.target.value);
  }, []);

  const onSubmit = (values: RecommendationFormValues) => {
    console.info('类型安全荐购表单', values);
  };

  return (
    <PageShell
      title="React 面试实战"
      description="把 React 面试题放进真实教参平台代码里理解，而不是停留在概念清单。"
    >
      <Row gutter={[16, 16]}>
        <Col xs={24} xl={12}>
          <Card title="JSX、Props、事件与 Hooks">
            <Input
              value={keyword}
              placeholder="输入任意关键词观察状态更新"
              onChange={handleKeywordChange}
            />
            <Typography.Paragraph className="react-lab__note">
              当前输入：{keyword || '空'}，当前组件渲染次数：{renderCount}
            </Typography.Paragraph>
            <Space wrap>
              <Tag color="red">useState</Tag>
              <Tag color="blue">useRef</Tag>
              <Tag color="green">合成事件</Tag>
              <Tag color="purple">函数式组件</Tag>
            </Space>
            <div className="react-lab__ref-row">
              <RefAsPropInput ref={rawInputRef} placeholder="React 19 ref as prop 示例" />
              <Button onClick={() => rawInputRef.current?.focus()}>聚焦</Button>
            </div>
          </Card>
        </Col>

        <Col xs={24} xl={12}>
          <React19ActionForm />
        </Col>

        <Col xs={24}>
          <Card title="use Hook + Suspense">
            {/* 面试点：use 可以在渲染中读取 Promise 或 Context；Promise 未完成时交给最近的 Suspense fallback。 */}
            <TeachingContext value="教参平台">
              <Suspense fallback={<Alert type="info" message="正在读取并发数据" />}>
                <SuspenseStats />
              </Suspense>
            </TeachingContext>
          </Card>
        </Col>

        <Col xs={24} xl={12}>
          <Card title="React Hook Form + Zod">
            <form onSubmit={handleSubmit(onSubmit)}>
              {(['title', 'author', 'isbn', 'reason'] as const).map((name) => (
                <Form.Item
                  key={name}
                  label={{ title: '书名', author: '作者', isbn: 'ISBN', reason: '推荐理由' }[name]}
                  validateStatus={errors[name] ? 'error' : undefined}
                  help={errors[name]?.message}
                >
                  <Controller
                    name={name}
                    control={control}
                    render={({ field }) => <Input.TextArea {...field} autoSize={name === 'reason'} />}
                  />
                </Form.Item>
              ))}
              <Button type="primary" htmlType="submit">
                校验提交
              </Button>
            </form>
          </Card>
        </Col>

        <Col xs={24} xl={12}>
          <MemoKnowledgeCard title="手动优化与 React Compiler" tags={knowledgeTags} />
          <Alert
            className="react-lab__alert"
            type="warning"
            message="面试点：useMemo/useCallback 不是默认必用，只有当引用稳定性影响 memo 子组件、依赖数组或昂贵计算时才有收益。React Compiler 的目标是自动完成大量记忆化。"
          />
          <Alert
            className="react-lab__alert"
            type="info"
            message="面试点：虚拟 DOM 是描述 UI 的对象树；Reconciliation 根据 type/key 做 diff；Fiber 把渲染拆成可中断工作单元；Lane 表达任务优先级。"
          />
          <Alert
            className="react-lab__alert"
            type="success"
            message="面试点：Hooks 必须顶层调用，因为 React 通过 Fiber 上的 Hook 链表顺序关联 useState/useEffect；条件调用会让链表错位。"
          />
          <Alert
            className="react-lab__alert"
            type="info"
            message="面试点：React 19 的 Asset Loading 理念是让样式、字体、脚本等资源预加载与 Suspense 协同，减少页面闪烁和瀑布加载。"
          />
        </Col>
      </Row>
    </PageShell>
  );
}
