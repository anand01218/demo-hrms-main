"use client";
import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect } from 'react';
import Preloader from '@/common/Preloader/Preloader';

interface AuthWrapperProps {
  children: React.ReactNode;
}

const AuthWrapper = ({ children }: AuthWrapperProps) => {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const router = useRouter();
  const pathname = usePathname();

  const publicRoutes = ['/auth/login', '/auth/signup-basic', '/auth/forgot-password'];
  const isPublicRoute = publicRoutes.includes(pathname);

  useEffect(() => {
    if (!isAuthenticated && !isPublicRoute) {
      router.push('/auth/login');
    } else if (isAuthenticated && isPublicRoute) {
      router.push('/');
    }
  }, [isAuthenticated, isPublicRoute, router, pathname]);

  if (!isAuthenticated && !isPublicRoute) {
    return <div className="flex items-center justify-center min-h-screen"><Preloader /></div>;
  }

  return <>{children}</>;
};

export default AuthWrapper;