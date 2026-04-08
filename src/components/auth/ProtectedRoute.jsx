import { Navigate } from "react-router-dom";
import { readSession } from "../../utils/auth";

export default function ProtectedRoute({ children }) {
  const session = readSession();

  if (!session) {
    return <Navigate replace to="/auth" />;
  }

  return children;
}
