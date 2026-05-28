import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Button, Input, Space, Tag, type TableColumnsType } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { getCourseList } from '@/common/interface/course';
import { GenericTable } from '@/components/GenericTable';
import { PageShell } from '@/components/PageShell';
import type { CourseInfo } from '@/types/domain';

export default function CourseListPage() {
  const [keyword, setKeyword] = useState('');
  const [submittedKeyword, setSubmittedKeyword] = useState('');

  const coursesQuery = useQuery({
    queryKey: ['courses', submittedKeyword],
    queryFn: () => getCourseList({ keyword: submittedKeyword, page: 1, pageSize: 20 }),
  });

  const columns = useMemo<TableColumnsType<CourseInfo>>(
    () => [
      { title: '课程号', dataIndex: 'kch', align: 'left' },
      { title: '课程名称', dataIndex: 'kcm', align: 'left' },
      { title: '教师', dataIndex: 'teacherName', align: 'left' },
      { title: '院系', dataIndex: 'department', align: 'left' },
      {
        title: '类型',
        dataIndex: 'type',
        align: 'left',
        render: (value: string) => <Tag color="blue">{value}</Tag>,
      },
      { title: '教参数', dataIndex: 'textbookCount', align: 'left' },
      { title: '学期', dataIndex: 'semester', align: 'left' },
    ],
    [],
  );

  return (
    <PageShell title="课程浏览" description="对应原项目 course/list，使用泛型表格组件与 React Query 管理课程服务端状态。">
      <Space.Compact className="mb-16 w-full">
        <Input
          value={keyword}
          placeholder="请输入课程名、课程号、教师或院系"
          onChange={(event) => setKeyword(event.target.value)}
          onPressEnter={() => setSubmittedKeyword(keyword)}
        />
        <Button type="primary" icon={<SearchOutlined />} onClick={() => setSubmittedKeyword(keyword)}>
          查询
        </Button>
      </Space.Compact>

      {/* 面试点：泛型组件 GenericTable<T> 让 columns 与 dataSource 类型同步，减少 any 和运行期字段错误。 */}
      <GenericTable<CourseInfo>
        loading={coursesQuery.isFetching}
        dataSource={coursesQuery.data?.list ?? []}
        columns={columns}
      />
    </PageShell>
  );
}
