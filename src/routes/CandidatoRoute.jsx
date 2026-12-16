
import { Navigate } from "react-router-dom";

export default function CandidatoRoute({ children }) {
    const token = localStorage.getItem("token");
    const userRaw = localStorage.getItem("user");
    const user = userRaw ? JSON.parse(userRaw) : null;

    if (!token || !user) {
        return <Navigate to="/login" replace />;
    }

    if (user.tipo !== "candidato") {
        return <Navigate to="/" replace />;
    }

    return children;
}
