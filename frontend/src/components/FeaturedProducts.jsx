// src/components/FeaturedProducts.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "./ProductCard.jsx";
import { handleGetProductsFunction } from "../api.js";
import "../styles/products.css";

export default function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoading(true);
        setError("");
        const res = await handleGetProductsFunction({ limit: 4 });
        const items = Array.isArray(res.data) ? res.data : [];
        // newest first; assume Mongo ObjectId/time order is reflected by createdAt or _id
        items.sort((a, b) => {
          const da = a.createdAt ? new Date(a.createdAt).getTime() : 0;
          const db = b.createdAt ? new Date(b.createdAt).getTime() : 0;
          if (da !== db) return db - da;
          return String(b._id || "").localeCompare(String(a._id || ""));
        });
        if (mounted) setProducts(items.slice(0, 4));
      } catch (err) {
        if (mounted) setError(err.response?.data?.message || "Unable to load featured listings.");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  return (
    <section className="section">
      <div className="container">
        <div className="section-head d-flex justify-content-between align-items-end">
          <div>
            <div className="section-label">Marketplace</div>
            <h2 className="section-title">Featured Listings</h2>
          </div>
          <Link to="/browse" className="view-all-link">
            View all <i className="bi bi-arrow-right"></i>
          </Link>
        </div>

        {loading && <p className="text-muted">Loading featured listings...</p>}
        {!loading && error && <p className="text-danger">{error}</p>}
        {!loading && !error && products.length === 0 && (
          <p className="text-muted">No listings available yet.</p>
        )}

        <div className="row g-4">
          {!loading && !error && products.map((p) => (
            <div className="col-6 col-md-3" key={p._id || p.id}>
              <ProductCard product={{ ...p, image: p.images?.[0] || p.image }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
