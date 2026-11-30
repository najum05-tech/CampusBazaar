import { Navigate } from 'react-router-dom';
import { getToken, getRole, dashboardFor } from '../auth/roleAccess.js';

export default function RoleRoute({ allow, children }) {
  const token = getToken();
  const role = getRole();
  const allowed = allow.map((item) => String(item).toLowerCase());

  if (!token) return <Navigate to="/login" replace />;
  if (!role) return <Navigate to="/login" replace />;
  if (!allowed.includes(String(role).toLowerCase())) return <Navigate to={dashboardFor(role)} replace />;

  return children;
}
