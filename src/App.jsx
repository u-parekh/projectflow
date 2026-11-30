import { createBrowserRouter, Navigate, RouterProvider } from 'react-router';
import AppLayout from './layout/AppLayout.jsx';
import OverviewPage from './pages/OverviewPage.jsx';
import ProjectsPage from './pages/ProjectsPage.jsx';
import SettingsPage from './pages/SettingsPage.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <OverviewPage /> },
      // /projects, /projects/in-progress, /projects/completed, ...
      { path: 'projects/:statusSlug?', element: <ProjectsPage /> },
      { path: 'settings', element: <SettingsPage /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
