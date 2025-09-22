"use client";
import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store';

interface AuthorizedComponentProps {
  children: React.ReactNode;
  requiredRole?: string;
  requiredPermission?: string;
  fallback?: React.ReactNode;
}

const AuthorizedComponent = ({ 
  children, 
  requiredRole, 
  requiredPermission, 
  fallback = null 
}: AuthorizedComponentProps) => {
  const { role, permissions } = useSelector((state: RootState) => state.auth);

  const hasRole = !requiredRole || role === requiredRole;
  const hasPermission = !requiredPermission || permissions.includes(requiredPermission);

  if (hasRole && hasPermission) {
    return <>{children}</>;
  }

  return <>{fallback}</>;
};

export default AuthorizedComponent;