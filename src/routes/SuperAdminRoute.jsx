import { Navigate } from "react-router-dom";

export default function SuperAdminRoute({ children }) {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (user.tipo !== "superadmin") {
    return <Navigate to="/" />;
  }

  return children;
}