// src/pages/Admin/ViewSellCTA.jsx
import { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout.jsx";
import { Link, useParams } from "react-router-dom";
import { handleGetAdminContentItemFunction } from "/src/api.js";

export default function ViewSellCTA() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    handleGetAdminContentItemFunction("SellCTA", id)
      .then((response) => setItem(response.data))
      .catch((err) => setError(err.response?.data?.message || "Unable to load content"));
  }, [id]);

  if (error) {
    return (
      <AdminLayout activePage="sell-cta">
        <section className="admin-form-card">
          <p>{error}</p>
          <Link to="/admin/sell-cta" className="btn-admin btn-admin-outline">Back to List</Link>
        </section>
      </AdminLayout>
    );
  }

  if (!item) {
    return (
      <AdminLayout activePage="sell-cta">
        <section className="admin-form-card"><p>Loading Sell CTA...</p></section>
      </AdminLayout>
    );
  }

  const d = item.data || item;

  return (
    <AdminLayout activePage="sell-cta">
      <section className="admin-form-card">
        <div className="section-top">
          <div>
            <h2>View Sell CTA</h2>
            <p>Read-only details of this Sell CTA.</p>
          </div>

          <Link to={`/admin/sell-cta/${item._id}/edit`} className="btn-admin btn-admin-primary">
            <i className="bi bi-pencil"></i>
            Edit
          </Link>
        </div>

        <div className="admin-view-grid">
          <div className="admin-view-row">
            <span className="admin-view-label">Heading</span>
            <span className="admin-view-value">{d.heading}</span>
          </div>
          <div className="admin-view-row">
            <span className="admin-view-label">Description</span>
            <span className="admin-view-value">{d.description}</span>
          </div>
          <div className="admin-view-row">
            <span className="admin-view-label">Button Text</span>
            <span className="admin-view-value">{d.buttonText}</span>
          </div>
          <div className="admin-view-row">
            <span className="admin-view-label">Button Link</span>
            <span className="admin-view-value">{d.buttonLink}</span>
          </div>
          <div className="admin-view-row">
            <span className="admin-view-label">Status</span>
            <span className="admin-view-value">{d.status || "Active"}</span>
          </div>
        </div>

        <div className="form-actions">
          <Link to="/admin/sell-cta" className="btn-admin btn-admin-outline">Back to List</Link>
        </div>
      </section>
    </AdminLayout>
  );
}
