import { useOptimistic } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Button, Card, Descriptions, Empty, List, Popconfirm, Space } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';
import { deleteCollection, getCollectionList } from '@/common/interface/personalCollections';
import { PageShell } from '@/components/PageShell';
import { useSessionStore } from '@/stores/sessionStore';
import type { BookResource } from '@/types/domain';
import './ProfilePage.scss';

export default function ProfilePage() {
  const queryClient = useQueryClient();
  const user = useSessionStore((state) => state.user);
  const collectionsQuery = useQuery({
    queryKey: ['collections'],
    queryFn: getCollectionList,
  });
  const [optimisticCollections, removeOptimisticCollection] = useOptimistic(
    collectionsQuery.data ?? [],
    (state: BookResource[], bookId: string) => state.filter((item) => item.id !== bookId),
  );

  const deleteMutation = useMutation({
    mutationFn: deleteCollection,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['collections'] }),
  });

  const handleDelete = (bookId: string) => {
    // 面试点：useOptimistic 先更新 UI，服务端确认后再同步缓存；适合收藏、点赞、评论等高频交互。
    removeOptimisticCollection(bookId);
    deleteMutation.mutate(bookId);
  };

  return (
    <PageShell title="个人中心" description="对应原项目 myInfo/myCollection，演示 Zustand 用户态和 React 19 乐观更新。">
      <Card className="mb-16">
        <Descriptions column={{ xs: 1, md: 2, xl: 4 }}>
          <Descriptions.Item label="姓名">{user.nickname}</Descriptions.Item>
          <Descriptions.Item label="工号">{user.jobid}</Descriptions.Item>
          <Descriptions.Item label="院系">{user.department}</Descriptions.Item>
          <Descriptions.Item label="角色">{user.role}</Descriptions.Item>
        </Descriptions>
      </Card>

      <Card title="我的教参">
        {optimisticCollections.length ? (
          <List
            dataSource={optimisticCollections}
            renderItem={(book) => (
              <List.Item
                key={book.id}
                actions={[
                  <Popconfirm
                    key="delete"
                    title="确认移除收藏？"
                    onConfirm={() => handleDelete(book.id)}
                  >
                    <Button danger icon={<DeleteOutlined />} />
                  </Popconfirm>,
                ]}
              >
                <List.Item.Meta
                  avatar={<img className="profile-book-cover" src="/assets/book-default.png" alt={book.title} />}
                  title={book.title}
                  description={
                    <Space split="|">
                      <span>{book.author}</span>
                      <span>{book.isbn}</span>
                      <span>{book.courseName}</span>
                    </Space>
                  }
                />
              </List.Item>
            )}
          />
        ) : (
          <Empty description="暂无收藏" />
        )}
      </Card>
    </PageShell>
  );
}
