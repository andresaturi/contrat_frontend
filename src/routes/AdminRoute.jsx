import { Navigate } from "react-router-dom";

export default function AdminRoute({ children }) {
  const userRaw = localStorage.getItem("user");
  const user = userRaw ? JSON.parse(userRaw) : null;

  if (!user || user.tipo !== "admin") {
    return <Navigate to="/" />;
  }

  return children;
}
