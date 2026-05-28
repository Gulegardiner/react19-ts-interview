import { useQuery } from '@tanstack/react-query';
import { Button, Card, Col, Row, Space, Statistic, Typography } from 'antd';
import { ArrowRightOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { getHomeNews, getHotBookList } from '@/common/interface/home';
import { PageShell } from '@/components/PageShell';
import { ResourceCard } from '@/components/ResourceCard';
import './HomePage.scss';

export default function HomePage() {
  const navigate = useNavigate();
  const booksQuery = useQuery({
    queryKey: ['home', 'hotBooks'],
    queryFn: () => getHotBookList({ page: 1, pageSize: 6, documentType: 'all' }),
  });
  const newsQuery = useQuery({
    queryKey: ['home', 'news'],
    queryFn: getHomeNews,
  });

  return (
    <PageShell title="首页总览" description="从原 Vue 首页重构而来，聚合热门教参、课程资源和平台动态。">
      <section className="home-hero">
        <div>
          <Typography.Title>让课程、教材、阅读数据形成闭环</Typography.Title>
          <Typography.Paragraph>
            面向教师、研究生、本科生的教参服务门户，支持检索、收藏、课程绑定和荐购流程。
          </Typography.Paragraph>
          <Space>
            <Button type="primary" icon={<ArrowRightOutlined />} onClick={() => navigate('/collection/list')}>
              浏览教参
            </Button>
            <Button onClick={() => navigate('/react-interview-lab')}>查看</Button>
          </Space>
        </div>
      </section>

      <Row gutter={[16, 16]} className="mb-24">
        {[
          ['教参资源', booksQuery.data?.total ?? 0],
          ['课程关联', 26],
          ['本月阅读', 1208],
          ['教师荐购', 18],
        ].map(([label, value]) => (
          <Col xs={12} lg={6} key={label}>
            <Card>
              <Statistic title={label} value={value} />
            </Card>
          </Col>
        ))}
      </Row>

      <Typography.Title level={4}>热门教参</Typography.Title>
      <Row gutter={[16, 16]} className="mb-24">
        {booksQuery.data?.list.map((book) => (
          // 面试点：列表渲染必须使用稳定 key；Fiber 协调阶段会据此判断节点复用、移动或销毁。
          <Col xs={24} md={12} xl={8} key={book.id}>
            <ResourceCard resource={book} />
          </Col>
        ))}
      </Row>

      <Typography.Title level={4}>平台动态</Typography.Title>
      <Row gutter={[16, 16]}>
        {newsQuery.data?.map((item) => (
          <Col xs={24} md={12} key={item.id}>
            <Card title={item.title}>
              <p>{item.summary}</p>
              <span className="text-secondary">{item.publishedAt}</span>
            </Card>
          </Col>
        ))}
      </Row>
    </PageShell>
  );
}
