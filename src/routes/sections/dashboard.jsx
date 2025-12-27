import { lazy, Suspense } from 'react';
import { Outlet } from 'react-router-dom';

import { CONFIG } from 'src/config-global';
import { DashboardLayout } from 'src/layouts/dashboard';

import { LoadingScreen } from 'src/components/loading-screen';

import { AuthGuard } from 'src/auth/guard';

// ----------------------------------------------------------------------

const Category = lazy(() => import('src/pages/dashboard/categories/CategoriesList'));

const PageNew = lazy(() => import('src/pages/dashboard/categories/NewCategory'));
const PageEdit = lazy(() => import('src/pages/dashboard/categories/EditCategory'));

// ----------------------------------------------------------------------

const layoutContent = (
  <DashboardLayout>
    <Suspense fallback={<LoadingScreen />}>
      <Outlet />
    </Suspense>
  </DashboardLayout>
);

export const dashboardRoutes = [
  {
    path: 'dashboard',
    element: CONFIG.auth.skip ? <>{layoutContent}</> : <AuthGuard>{layoutContent}</AuthGuard>,
    children: [
      { element: <Category />, index: true },
      {
        path: 'category',
        children: [
          { element: <Category />, index: true },
          { path: 'new', element: <PageNew /> },
          { path: ':id/edit', element: <PageEdit /> },
        ],
      },
    ],
  },
];
