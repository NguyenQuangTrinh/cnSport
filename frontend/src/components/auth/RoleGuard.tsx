'use client';

import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import { useRouter } from 'next/navigation';
import { UserRole } from '../../types/user';

interface RoleGuardProps {
  children: React.ReactNode;
  allowedRoles: UserRole[];
}

export const RoleGuard: React.FC<RoleGuardProps> = ({ children, allowedRoles }) => {
  const router = useRouter();
  const { user, isAuthenticated, isInitialized } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (isInitialized) {
      if (!isAuthenticated) {
        router.push('/login');
      } else if (user) {
        // Check if user has at least one of the allowed roles
        const hasPermission = user.roles.some((role) => allowedRoles.includes(role));
        if (!hasPermission) {
          router.push('/'); // Redirect to home if unauthorized
        }
      }
    }
  }, [isAuthenticated, isInitialized, user, allowedRoles, router]);

  if (!isInitialized || !isAuthenticated || !user) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary"></div>
      </div>
    );
  }

  // Check role again for the rendering part
  const hasPermission = user.roles.some((role) => allowedRoles.includes(role));
  if (!hasPermission) {
    return null; // Will be redirected by useEffect
  }

  return <>{children}</>;
};
