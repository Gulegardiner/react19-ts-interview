import { Button, Card, Form, Input, Typography, message } from 'antd';
import { useNavigate } from 'react-router-dom';
import './LoginPage.scss';

export default function LoginPage() {
  const navigate = useNavigate();

  return (
    <main className="login-page">
      <Card className="login-page__panel">
        <Typography.Title level={3}>本地演示登录</Typography.Title>
        <Form
          layout="vertical"
          onFinish={() => {
            localStorage.setItem('managerTokenPre', 'mock-token');
            message.success('登录成功');
            navigate('/');
          }}
        >
          <Form.Item label="账号" name="account" rules={[{ required: true, message: '请输入账号' }]}>
            <Input placeholder="teacher" />
          </Form.Item>
          <Form.Item label="密码" name="password" rules={[{ required: true, message: '请输入密码' }]}>
            <Input.Password placeholder="password" />
          </Form.Item>
          <Button block type="primary" htmlType="submit">
            登录
          </Button>
        </Form>
      </Card>
    </main>
  );
}
