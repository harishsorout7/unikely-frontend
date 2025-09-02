import { lazy } from 'react';
import { Navigate } from 'react-router-dom';

// @project
import Loadable from '@/components/Loadable';
import AdminLayout from '@/layouts/AdminLayout';

// Dashboard
const AnalyticsPage = Loadable(lazy(() => import('@/views/admin/dashboard')));
const Setting = Loadable(lazy(() => import('@/views/admin/setting')));
//const NewLogin = Loadable(lazy(() => import('@/views/auth/NewLogin')));
const LoginPage = Loadable(lazy(() => import('@/views/auth/login')));
// Utils
// const ColorPage = Loadable(lazy(() => import('@/views/components/utils/colors')));
// const ShadowPage = Loadable(lazy(() => import('@/views/components/utils/shadow')));
// const TypographyPage = Loadable(lazy(() => import('@/views/components/utils/typography')));

// Sample Page
//const SamplePage = Loadable(lazy(() => import('@/views/admin/sample-page')));

const DataSourcePage = Loadable(lazy(() => import('@/views/admin/datasource')));
const DataSourceListPage = Loadable(lazy(() => import('@/views/admin/datasourcelist')));

const MainRoutes = {
  path: '/',
  children: [
    { index: true, element: <Navigate to="auth/login" /> }, // 👈 default route
    { path: '/login', element: <LoginPage /> },

    {
      path: '/',
      element: <AdminLayout />,
      children: [
        { path: 'dashboard', element: <AnalyticsPage /> },
        { path: 'datasource', element: <DataSourcePage /> },
        { path: 'datasource-list', element: <DataSourceListPage /> },
        { path: 'setting', element: <Setting /> }
      ]
    }
  ]
};

export default MainRoutes;
