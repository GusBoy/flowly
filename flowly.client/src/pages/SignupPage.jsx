// Sign-up is handled by the Entra External ID user flow inside the sign-in popup.
// This page simply redirects to /login so any bookmarked /signup links still work.
import { Navigate } from 'react-router-dom';

export default function SignupPage() {
    return <Navigate to="/login" replace />;
}
