import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, role }) {
    const user = JSON.parse(localStorage.getItem("devarena-user"));

    // 🔒 Not logged in
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // 🔒 Role check (only if role is required)
    if (role && user.role !== role) {
        return <Navigate to="/dashboard" replace />;
    }

    return children;
}

export default ProtectedRoute;