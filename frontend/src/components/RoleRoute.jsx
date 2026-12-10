
import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import { ROLES, dashboardFor } from "../auth/roleAccess.js";

export default function RoleRoute({ allow, children }) {
  const { user } = useContext(UserContext);

  const token = localStorage.getItem("token");
  const role = user?.role;

  const allowed = allow.map((item) =>
    String(item).toLowerCase()
  );

  const currentRole = String(role || "").toLowerCase();

  if (!token || !role) {
    return <Navigate to="/login" replace />;
  }

  if (!allowed.includes(currentRole)) {
    const normalizedRole =
      currentRole === "admin" ? ROLES.ADMIN :
      currentRole === "seller" ? ROLES.SELLER :
      ROLES.BUYER;

    return (
      <Navigate
        to={dashboardFor(normalizedRole)}
        replace
      />
    );
  }

  return children;
}

