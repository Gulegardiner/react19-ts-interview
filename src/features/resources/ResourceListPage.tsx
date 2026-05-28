import { useCallback, useMemo, useReducer, useRef, useState, useTransition } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Button, Empty, Input, Pagination, Segmented, Space, message } from 'antd';
import type { InputRef } from 'antd';
import { SearchOutlined, UndoOutlined } from '@ant-design/icons';
import { getHotBookList } from '@/common/interface/home';
import { addCollection } from '@/common/interface/personalCollections';
import { PageShell } from '@/components/PageShell';
import { ResourceCard } from '@/components/ResourceCard';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import type { BookResource, SearchParams } from '@/types/domain';
import './ResourceListPage.scss';

type FilterAction =
  | { type: 'keyword'; payload: string }
  | { type: 'documentType'; payload: SearchParams['documentType'] }
  | { type: 'page'; payload: number }
  | { type: 'reset' };

const initialParams: SearchParams = {
  keyword: '',
  page: 1,
  pageSize: 6,
  documentType: 'all',
};

function filterReducer(state: SearchParams, action: FilterAction): SearchParams {
  switch (action.type) {
    case 'keyword':
      return { ...state, keyword: action.payload, page: 1 };
    case 'documentType':
      return { ...state, documentType: action.payload, page: 1 };
    case 'page':
      return { ...state, page: action.payload };
    case 'reset':
      return initialParams;
    default:
      return state;
  }
}

export default function ResourceListPage() {
  const [params, dispatch] = useReducer(filterReducer, initialParams);
  const [draftKeyword, setDraftKeyword] = useState('');
  const [isPending, startTransition] = useTransition();
  const searchInputRef = useRef<InputRef>(null);
  const queryClient = useQueryClient();
  const debouncedKeyword = useDebouncedValue(params.keyword, 250);

  const queryParams = useMemo(
    () => ({ ...params, keyword: debouncedKeyword }),
    [params, debouncedKeyword],
  );

  const booksQuery = useQuery({
    queryKey: ['resources', queryParams],
    queryFn: () => getHotBookList(queryParams),
  });

  const collectMutation = useMutation({
    mutationFn: (book: BookResource) => addCollection(book.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['collections'] });
      message.success('已加入我的教参');
    },
  });

  const handleSearch = useCallback(() => {
    // 面试点：startTransition 把列表筛选标记为非紧急更新，输入反馈等紧急交互可以优先渲染。
    startTransition(() => dispatch({ type: 'keyword', payload: draftKeyword }));
  }, [draftKeyword]);

  return (
    <PageShell
      title="教参资源"
      description="对应原项目 collection/list 与首页 BookList，演示 useReducer、React Query、事件类型、列表 key 和性能优化。"
      extra={
        <Button
          icon={<UndoOutlined />}
          onClick={() => {
            setDraftKeyword('');
            dispatch({ type: 'reset' });
            searchInputRef.current?.focus();
          }}
        >
          重置
        </Button>
      }
    >
      <div className="resource-list__toolbar surface">
        <Input
          ref={searchInputRef}
          allowClear
          value={draftKeyword}
          placeholder="请输入教参题名、作者、ISBN、课程名"
          prefix={<SearchOutlined />}
          onChange={(event: React.ChangeEvent<HTMLInputElement>) => setDraftKeyword(event.target.value)}
          onPressEnter={handleSearch}
        />
        {/* 面试点：React 合成事件屏蔽浏览器差异；TS 可精确标注 ChangeEvent<HTMLInputElement>。 */}
        <Button type="primary" loading={isPending} onClick={handleSearch}>
          检索
        </Button>
        <Segmented<SearchParams['documentType']>
          value={params.documentType}
          options={[
            { label: '全部', value: 'all' },
            { label: '基础文献', value: 'basic' },
            { label: '精读文献', value: 'intensive' },
            { label: '泛读文献', value: 'extensive' },
            { label: '未指定', value: 'other' },
          ]}
          onChange={(value) => dispatch({ type: 'documentType', payload: value })}
        />
      </div>

      {booksQuery.data?.list.length ? (
        <div className="resource-list__grid">
          {booksQuery.data.list.map((book) => (
            <ResourceCard
              key={book.id}
              resource={book}
              onCollect={(resource) => collectMutation.mutate(resource)}
            />
          ))}
        </div>
      ) : (
        <Empty description="暂无匹配资源" />
      )}

      <Pagination
        current={params.page}
        pageSize={params.pageSize}
        total={booksQuery.data?.total}
        onChange={(page) => dispatch({ type: 'page', payload: page })}
      />
    </PageShell>
  );
}
