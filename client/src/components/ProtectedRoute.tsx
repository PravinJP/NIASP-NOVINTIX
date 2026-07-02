import { Navigate } from "react-router-dom";
import { ReactNode } from "react";
import { useAuth } from "../context/AuthContext";

interface Props {
  children: ReactNode;
  role: string;
}

const ProtectedRoute = ({
  children,
  role,
}: Props) => {

  const { token, role: userRole } = useAuth();

  if (!token) {
    return <Navigate to="/login" />;
  }

  if (userRole !== role) {
    return <Navigate to="/login" />;
  }

  return children;

};

export default ProtectedRoute;