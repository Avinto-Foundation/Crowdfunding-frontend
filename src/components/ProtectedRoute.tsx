import { ReactNode } from "react";
import {Navigate} from "react-router-dom";
import { useAuth } from "../AuthContext";

interface ProtectedRouteProps {
  children: ReactNode;
  roles?: string[];
}


export default function ProtectedRoute({ children, roles }: ProtectedRouteProps) {
  const { user } = useAuth();
  // If the user is not logged in, redirect to login page
  if (!user) return <Navigate to="/login" replace />;
 
  // If the user is logged in but doesn't have the required role, redirect to home page
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />;
  return<>{children}</> ;
}