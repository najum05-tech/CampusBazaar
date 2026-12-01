import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

import "../../styles/dashboard.css";

import {
  getRole,
  dashboardFor,
  getUserId,
  getUserName,
} from "../../auth/roleAccess.js";

import { handleGetProfileFunction } from "/src/api.js";

export default function DashboardLayout({ activePage, children }) {
  const role = getRole();
  const [userName, setUserName] = useState(getUserName());

  useEffect(() => {
    const userId = getUserId();

    if (!userId) return;

    handleGetProfileFunction(userId)
      .then(({ data }) => {
        const name = data?.fullName || "";

        if (name) {
          setUserName(name);
          localStorage.setItem("userName", name);
        }
      })
      .catch(() => {});
  }, []);

  const navItems = [
    {
      key: "dashboard",
      href: dashboardFor(role),
      icon: "bi-grid",
      label: "Dashboard",
    },

    ...((role === "Buyer" || role === "Seller") ? [
      {
        key: "add-product",
        href: "/dashboard/add-product",
        icon: "bi-plus-square",
        label: "Add Product",
      },
      {
        key: "listings",
        href: "/dashboard/listings",
        icon: "bi-bag",
        label: "My Listings",
      },
      {
        key: "favorites",
        href: "/dashboard/favorites",
        icon: "bi-heart",
        label: "Favorites",
      },
    ] : []),

    ...(role === "Buyer" ? [
      {
        key: "orders",
        href: "#",
        icon: "bi-bag-check",
        label: "Orders",
      },
    ] : []),

    {
      key: "profile",
      href: "/profile",
      icon: "bi-person",
      label: "My Profile",
    },
    {
      key: "messages",
      href: "#",
      icon: "bi-chat-square-text",
      label: "Messages",
      badge: 3,
    },
    {
      key: "settings",
      href: "#",
      icon: "bi-gear",
      label: "Settings",
    },
  ];

  return (
    <div className="dashboard-page">
      <aside className="dashboard-sidebar">
        <div>
          <Link className="navbar-brand dashboard-logo" to="#">
            <div className="logo-icon">
              <i className="bi bi-mortarboard-fill"></i>
            </div>

            <span>
              Campus<span>Bazaar</span>
            </span>
          </Link>

          <nav className="dashboard-nav">
            {navItems.map((item) => (
              <Link
                key={item.key}
                to={item.href}
                className={`dashboard-nav-item${
                  activePage === item.key ? " active" : ""
                }`}
              >
                <i className={`bi ${item.icon}`}></i>

                <span>{item.label}</span>

                {item.badge && (
                  <span className="message-count">
                    {item.badge}
                  </span>
                )}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <div className="community-note">
            <div>Campus</div>
            <div>Community</div>
            <div>Marketplace</div>
          </div>

          <Link
            to="/login"
            className="dashboard-nav-item logout-item"
            onClick={() => {
              localStorage.removeItem("token");
              localStorage.removeItem("role");
              localStorage.removeItem("userId");
              localStorage.removeItem("userName");
            }}
          >
            <i className="bi bi-box-arrow-left"></i>
            <span>Log out</span>
          </Link>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div className="dashboard-search">
            <i className="bi bi-search"></i>
            <input
              type="text"
              placeholder="Search for products, categories..."
            />
          </div>

          <div className="dashboard-header-right">
            <button className="notification-button">
              <i className="bi bi-bell"></i>
              <span></span>
            </button>

            <div className="dashboard-user">
              <div className="user-avatar">
                {(userName || role || "?")
                  .slice(0, 2)
                  .toUpperCase()}
              </div>

              <div className="user-name">
                {userName || `${role} Dashboard`}
              </div>

              <i className="bi bi-chevron-down"></i>
            </div>
          </div>
        </header>

        <div className="dashboard-content">
          {children}
        </div>
      </main>
    </div>
  );
}