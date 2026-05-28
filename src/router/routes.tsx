import { lazy, Suspense, type ReactNode } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { Spin } from 'antd';
import { BasicLayout } from '@/layouts/BasicLayout';

const HomePage = lazy(() => import('@/features/home/HomePage'));
const ResourceListPage = lazy(() => import('@/features/resources/ResourceListPage'));
const CourseListPage = lazy(() => import('@/features/courses/CourseListPage'));
const ProfilePage = lazy(() => import('@/features/profile/ProfilePage'));
const ReactInterviewLabPage = lazy(() => import('@/features/react-lab/ReactInterviewLabPage'));
const LoginPage = lazy(() => import('@/features/auth/LoginPage'));

function lazyElement(element: ReactNode) {
  return (
    <Suspense fallback={<Spin className="route-loading" tip="页面加载中" />}>
      {element}
    </Suspense>
  );
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <BasicLayout />,
    children: [
      {
        index: true,
        element: lazyElement(<HomePage />),
      },
      {
        path: 'collection/list',
        element: lazyElement(<ResourceListPage />),
      },
      {
        path: 'course/list',
        element: lazyElement(<CourseListPage />),
      },
      {
        path: 'myInfo/myCollection',
        element: lazyElement(<ProfilePage />),
      },
      {
        path: 'react-interview-lab',
        element: lazyElement(<ReactInterviewLabPage />),
      },
    ],
  },
  {
    path: '/login',
    element: lazyElement(<LoginPage />),
  },
]);
