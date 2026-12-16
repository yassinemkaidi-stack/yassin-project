import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useVisitor } from '../../context/VisitorContext';

export function VisitorRoute({ children }: { children: ReactNode }) {
  const { visitorName } = useVisitor();

  if (!visitorName) {
    return <Navigate to="/enter" replace />;
  }

  return <>{children}</>;
}
