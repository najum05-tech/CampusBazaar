import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import {
  handleGetLandingContentFunction,
  handleGetProductsFunction,
} from "../api";

import "../styles/categories.css";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchCategories = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const [categoryResponse, productResponse] = await Promise.all([
        handleGetLandingContentFunction(),
        handleGetProductsFunction(),
      ]);

      const availableCategories = categoryResponse.data?.categories || [];
      const availableProducts = Array.isArray(productResponse.data)
        ? productResponse.data
        : [];

      setCategories(availableCategories);
      setProducts(availableProducts);
    } catch (err) {
      console.error("Error loading categories:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load categories. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const categoriesWithCounts = useMemo(() => {
    return categories.map((category) => {
      const count = products.filter(
        (product) =>
          (product.category || "").toLowerCase() ===
          (category.name || "").toLowerCase()
      ).length;

      return {
        ...category,
        productCount: count,
      };
    });
  }, [categories, products]);

  const filteredCategories = useMemo(() => {
    return categoriesWithCounts.filter((category) =>
      category.name.toLowerCase().includes(search.trim().toLowerCase())
    );
  }, [categoriesWithCounts, search]);

  return (
    <>
      <Navbar />

      <main className="categories-page">
        <div className="container">
          <div className="categories-heading">
            <span className="categories-label">
              CAMPUS MARKETPLACE
            </span>

            <h1>Explore Categories</h1>

            <p>
              Find exactly what you need for your campus life.
              Explore products listed by students.
            </p>
          </div>

          {!loading && !error && categories.length > 0 && (
            <div className="categories-toolbar">
              <div className="categories-search">
                <i className="bi bi-search"></i>

                <input
                  type="text"
                  placeholder="Search categories..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  aria-label="Search categories"
                />

                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    aria-label="Clear search"
                  >
                    <i className="bi bi-x-lg"></i>
                  </button>
                )}
              </div>

              <span className="categories-total">
                {filteredCategories.length}{" "}
                {filteredCategories.length === 1 ? "Category" : "Categories"}
              </span>
            </div>
          )}

          {loading && (
            <div className="categories-message">
              <div
                className="spinner-border categories-spinner"
                role="status"
              >
                <span className="visually-hidden">Loading...</span>
              </div>

              <p>Loading categories...</p>
            </div>
          )}

          {!loading && error && (
            <div className="categories-message categories-error">
              <i className="bi bi-exclamation-circle"></i>

              <h5>Something went wrong</h5>

              <p>{error}</p>

              <button
                type="button"
                className="categories-retry-btn"
                onClick={fetchCategories}
              >
                Try Again
              </button>
            </div>
          )}

          {!loading && !error && categories.length === 0 && (
            <div className="categories-message">
              <i className="bi bi-grid"></i>

              <h5>No categories available</h5>

              <p>
                Categories will appear here when they are added by the Admin.
              </p>
            </div>
          )}

          {!loading &&
            !error &&
            categories.length > 0 &&
            filteredCategories.length === 0 && (
              <div className="categories-message">
                <i className="bi bi-search"></i>

                <h5>No categories found</h5>

                <p>
                  We couldn't find any category matching "{search}".
                </p>

                <button
                  type="button"
                  className="categories-retry-btn"
                  onClick={() => setSearch("")}
                >
                  Clear Search
                </button>
              </div>
            )}

          {!loading && !error && filteredCategories.length > 0 && (
            <div className="categories-grid">
              {filteredCategories.map((category) => (
                <Link
                  to={`/browse?category=${encodeURIComponent(category.name)}`}
                  className="categories-card"
                  key={category.id || category.name}
                >
                  <div className="categories-card-top">
                    <div className="categories-icon">
                      <i className={`bi ${category.icon || "bi-tag"}`}></i>
                    </div>

                    <i className="bi bi-arrow-up-right categories-arrow"></i>
                  </div>

                  <div className="categories-card-content">
                    <h5>{category.name}</h5>

                    <div className="categories-card-bottom">
                      <span>
                        {category.productCount}{" "}
                        {category.productCount === 1 ? "Product" : "Products"}
                      </span>

                      <span className="categories-explore">
                        Explore
                        <i className="bi bi-arrow-right"></i>
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}