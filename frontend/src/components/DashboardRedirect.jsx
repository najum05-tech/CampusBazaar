import { Navigate } from 'react-router-dom';
import { getToken, getRole, dashboardFor } from '../auth/roleAccess.js';

export default function DashboardRedirect() {
  const token = getToken();
  const role = getRole();
  if (!token || !role) return <Navigate to="/login" replace />;
  return <Navigate to={dashboardFor(role)} replace />;
}
