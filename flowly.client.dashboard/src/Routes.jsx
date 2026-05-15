import { Navigate, Route, Routes } from 'react-router-dom';
import OverviewPage from './pages/OverviewPage';
import AppsPage from './pages/AppsPage';
import AppDetailPage from './pages/AppDetailPage';
import FunnelPage from './pages/FunnelPage';
import RetentionPage from './pages/RetentionPage';
import EventsPage from './pages/EventsPage';
import AdminPage from './pages/AdminPage';

export default function DashboardRoutes() {
    return (
        <Routes>
            <Route index element={<Navigate to="overview" replace />} />
            <Route path="overview" element={<OverviewPage />} />
            <Route path="apps" element={<AppsPage />} />
            <Route path="apps/:key" element={<AppDetailPage />} />
            <Route path="funnel" element={<FunnelPage />} />
            <Route path="retention" element={<RetentionPage />} />
            <Route path="events" element={<EventsPage />} />
            <Route path="admin" element={<AdminPage />} />
        </Routes>
    );
}
