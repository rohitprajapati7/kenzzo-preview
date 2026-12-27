import { lazy } from 'react';
import { createBrowserRouter, type RouteObject } from 'react-router';
import { content, hasBranches } from '@/content';
import { pageEnabled, paths } from '@/config/site';
import { RootLayout } from '@/layouts/RootLayout';
import { RouteError } from '@/components/common/RouteError';
import HomePage from '@/pages/HomePage';

// Home is bundled eagerly for the fastest first paint; other pages load on demand.
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const ProgramsPage = lazy(() => import('@/pages/ProgramsPage'));
const MembershipPage = lazy(() => import('@/pages/MembershipPage'));
const TrainersPage = lazy(() => import('@/pages/TrainersPage'));
const BranchesPage = lazy(() => import('@/pages/BranchesPage'));
const BranchPage = lazy(() => import('@/pages/BranchPage'));
const FranchisePage = lazy(() => import('@/pages/FranchisePage'));
const ContactPage = lazy(() => import('@/pages/ContactPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

const optionalRoutes: RouteObject[] = [
  ...(pageEnabled.trainers ? [{ path: paths.trainers, element: <TrainersPage /> }] : []),
  ...(pageEnabled.franchise ? [{ path: paths.franchise, element: <FranchisePage /> }] : []),
  ...(hasBranches
    ? [
        { path: paths.branches, element: <BranchesPage /> },
        // Each branch keeps its own URL (e.g. /gym-in-vashi) so existing search rankings carry over.
        ...content.branches.map((b) => ({ path: b.path, element: <BranchPage key={b.id} branchId={b.id} /> })),
      ]
    : []),
];

export const router = createBrowserRouter([
  {
    path: paths.home,
    element: <RootLayout />,
    errorElement: <RouteError />,
    children: [
      { index: true, element: <HomePage /> },
      { path: paths.about, element: <AboutPage /> },
      { path: paths.programs, element: <ProgramsPage /> },
      { path: paths.membership, element: <MembershipPage /> },
      ...optionalRoutes,
      { path: paths.contact, element: <ContactPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
