import { Navigate } from 'react-router-dom';
import { getToken, getRole, dashboardFor } from '../auth/roleAccess.js';

export default function RoleRoute({ allow, children }) {
  const token = getToken();
  const role = getRole();

  if (!token || !role) return <Navigate to="/login" replace />;
  if (!allow.includes(role)) return <Navigate to={dashboardFor(role)} replace />;

  return children;
}
