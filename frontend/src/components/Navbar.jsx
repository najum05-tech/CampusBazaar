import '../styles/Navbar.css';
import { Link, useNavigate } from "react-router-dom";
//import { getToken, getRole, dashboardFor } from "../auth/roleAccess.js";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { dashboardFor } from "../auth/roleAccess.js";

function Navbar() {
  const navigate = useNavigate();
  const { user, setUser } = useContext(UserContext);

  const token = localStorage.getItem("token");
  const role = user?.role;
  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("userId");
    localStorage.removeItem("userName");

    setUser(null);
    navigate("/login");
  }

  return (
    <nav className="navbar navbar-expand-lg campus-navbar">
      <div className="container">
        <Link className="navbar-brand campus-logo" to="/">
          <div className="logo-icon"><i className="bi bi-mortarboard-fill"></i></div>
          <span>Campus<span>Bazaar</span></span>
        </Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar">
          <i className="bi bi-list"></i>
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav mx-auto">
            <li className="nav-item"><Link className="nav-link active" to="/">Home</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/browse">Browse</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/categories">Categories</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/about">About</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/contact">Contact</Link></li>
            {token && <li className="nav-item"><Link className="nav-link" to="/profile">Profile</Link></li>}
          </ul>

          <div className="nav-actions">
            <Link to="/cart" className="nav-icon" title="Cart"><i className="bi bi-cart3"></i></Link>

            {token && role !== "Admin" && (
              <Link to={dashboardFor(role)} className="nav-icon" title="Dashboard">
                <i className="bi bi-grid-1x2-fill"></i>
              </Link>
            )}

            {role === "Admin" && (
              <Link to="/admin" className="nav-icon" title="Admin Panel">
                <i className="bi bi-shield-lock-fill"></i>
              </Link>
            )}

            {role === "Seller" && (
              <Link to="/dashboard/add-product" className="sell-nav-btn">
                <i className="bi bi-plus-lg"></i> Sell an Item
              </Link>
            )}

            {!token ? (
              <Link to="/login" className="nav-icon" title="Log in"><i className="bi bi-person"></i></Link>
            ) : (
              <button type="button" className="nav-icon" title="Log out" onClick={logout}>
                <i className="bi bi-box-arrow-right"></i>
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
