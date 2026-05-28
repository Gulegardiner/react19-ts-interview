import { memo, useMemo } from 'react';
import { Button, Card, Tag } from 'antd';
import { BookOutlined, StarOutlined } from '@ant-design/icons';
import type { BookResource } from '@/types/domain';
import './ResourceCard.scss';

interface ResourceCardProps {
  resource: BookResource;
  onCollect?: (resource: BookResource) => void;
}

function ResourceCardComponent({ resource, onCollect }: ResourceCardProps) {
  const tagColor = useMemo(() => {
    const map: Record<BookResource['documentType'], string> = {
      basic: 'red',
      intensive: 'blue',
      extensive: 'green',
      other: 'default',
    };
    return map[resource.documentType];
  }, [resource.documentType]);

  return (
    <Card className="resource-card" hoverable>
      <div className="resource-card__cover">
        <img src={resource.coverpath || '/assets/book-default.png'} alt={resource.title} />
      </div>
      <div className="resource-card__body">
        <div className="resource-card__title" title={resource.title}>
          {resource.hasObject ? <BookOutlined /> : null}
          <span>{resource.title}</span>
        </div>
        <p>{resource.author || '作者暂缺'}</p>
        <p>{resource.courseName || '暂未绑定课程'}</p>
        <div className="resource-card__meta">
          <Tag color={tagColor}>{resource.documentType}</Tag>
          <span>{resource.publishYear}</span>
        </div>
        <Button
          block
          icon={<StarOutlined />}
          onClick={() => onCollect?.(resource)}
        >
          收藏
        </Button>
      </div>
    </Card>
  );
}

// 面试点：React.memo 只在 props 稳定且渲染成本较高时使用；React Compiler 未来会减少这类手写记忆化负担。
export const ResourceCard = memo(ResourceCardComponent);
