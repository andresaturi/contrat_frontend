import { Navigate } from "react-router-dom";

export default function CandidatoRoute({ children }) {
    const token = localStorage.getItem("token");

    let user = null;

    try {
        const userRaw = localStorage.getItem("user");
        user = userRaw ? JSON.parse(userRaw) : null;
    } catch (error) {
        console.error("Erro ao recuperar usuário:", error);
        localStorage.removeItem("user");
    }

    if (!token || !user) {
        return <Navigate to="/login" replace />;
    }

    if (user.tipo !== "candidato") {
        return <Navigate to="/" replace />;
    }

    return children;
}