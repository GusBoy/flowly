import { Navigate, Route, Routes } from 'react-router-dom';
import AskPage from './pages/AskPage';

export default function AiRoutes() {
    return (
        <Routes>
            <Route index element={<Navigate to="ask" replace />} />
            <Route path="ask" element={<AskPage />} />
        </Routes>
    );
}
