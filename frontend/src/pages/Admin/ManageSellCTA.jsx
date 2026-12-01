import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AdminLayout from "./AdminLayout.jsx";
import {
  handleAdminContentFunction,
  handleDeleteAdminContentFunction,
} from "/src/api.js";

export default function ManageSellCTA() {
  const [items, setItems] = useState([]);
  const [message, setMessage] = useState("");

  const load = async () => {
    try {
      const response = await handleAdminContentFunction("SellCTA");
      setItems(response.data);
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to load Sell CTA content");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (id) => {
    try {
      await handleDeleteAdminContentFunction("SellCTA", id);
      setMessage("Sell CTA deleted successfully.");
      await load();
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to delete Sell CTA");
    }
  };

  return (
    <AdminLayout activePage="sell-cta">
      <section className="admin-list-card">
        <div className="section-top">
          <div>
            <h2>Sell CTA</h2>
            <p>Call-to-action shown on the homepage sell section.</p>
          </div>

          <Link to="/admin/sell-cta/add" className="btn-admin btn-admin-primary">
            Add New Sell CTA
          </Link>
        </div>

        {message && <p>{message}</p>}

        <table className="admin-table">
          <thead>
            <tr>
              <th>Heading</th>
              <th>Button</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {items.map((item) => (
              <tr key={item._id}>
                <td>{item.data.heading}</td>
                <td>{item.data.buttonText}</td>
                <td>{item.data.status || "Active"}</td>
                <td>
                  <Link to={`/admin/sell-cta/${item._id}`} className="icon-btn">
                    <i className="bi bi-eye"></i>
                  </Link>

                  <Link to={`/admin/sell-cta/${item._id}/edit`} className="icon-btn">
                    <i className="bi bi-pencil"></i>
                  </Link>

                  <button type="button" className="icon-btn danger" onClick={() => remove(item._id)}>
                    <i className="bi bi-trash"></i>
                  </button>
                </td>
              </tr>
            ))}

            {items.length === 0 && (
              <tr>
                <td colSpan="4" className="admin-table-empty">
                  No Sell CTA content yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
    </AdminLayout>
  );
}
