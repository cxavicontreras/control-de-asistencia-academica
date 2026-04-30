import { Navigate } from "react-router-dom";
import { getUser } from "../services/authService";

function ProtectedRoute({ children }) {
  const user = getUser();

  if (!user) {
    return <Navigate to="/" />;
  }

  return children;
}

export default ProtectedRoute;