// src/components/Categories.jsx
import { Link } from "react-router-dom";
import "../styles/products.css";

export default function Categories({ categories = [], loading, error }) {
  return (
    <section className="section categories-section">
      <div className="container">
        <div className="section-head text-center mx-auto">
          <div className="section-label">Browse</div>
          <h2 className="section-title">Popular Categories</h2>
        </div>

        {loading && <p className="text-center text-muted">Loading categories...</p>}
        {!loading && error && <p className="text-center text-danger">{error}</p>}
        {!loading && !error && categories.length === 0 && (
          <p className="text-center text-muted">No categories available yet.</p>
        )}

        <div className="categories-grid">
          {!loading && !error && categories.map((cat) => (
            <Link
              className="category-card"
              key={cat.id || cat.name}
              to={`/browse?category=${encodeURIComponent(cat.name)}`}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <i className={`bi ${cat.icon || "bi-tag"}`}></i>
              <span>{cat.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
