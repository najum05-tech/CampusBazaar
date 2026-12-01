import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import DashboardLayout from "./DashboardLayout.jsx";

import {
  handleGetFavoritesFunction,
} from "../../api.js";

import {
  toggleFavorite,
  notifyFavoritesUpdated,
} from "../../utils/favorites.js";

import "../../styles/favorites.css";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [removingId, setRemovingId] = useState("");

  const fetchFavorites = async () => {
    try {
      setError("");

      const response = await handleGetFavoritesFunction();

      setFavorites(
        Array.isArray(response.data) ? response.data : []
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load your favorite products."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavorites();

    const handleUpdate = () => {
      fetchFavorites();
    };

    window.addEventListener(
      "campusbazaar-favorites-updated",
      handleUpdate
    );

    return () => {
      window.removeEventListener(
        "campusbazaar-favorites-updated",
        handleUpdate
      );
    };
  }, []);

  const handleRemoveFavorite = async (product) => {
    try {
      setRemovingId(String(product._id));

      await toggleFavorite(product);

      setFavorites((previous) =>
        previous.filter(
          (favorite) =>
            String(favorite.product?._id) !== String(product._id)
        )
      );

      notifyFavoritesUpdated();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to remove this product from favorites."
      );
    } finally {
      setRemovingId("");
    }
  };

  return (
    <DashboardLayout activePage="favorites">
      <section className="favorites-page">

        <div className="favorites-heading">
          <div>
            <span className="favorites-label">
              YOUR COLLECTION
            </span>

            <h1>My Favorites</h1>

            <p>
              Products you have saved to view later.
            </p>
          </div>

          <div className="favorites-count">
            <i className="bi bi-heart-fill"></i>
            <span>{favorites.length} Saved Items</span>
          </div>
        </div>

        {error && (
          <div className="favorites-error">
            <i className="bi bi-exclamation-circle"></i>
            {error}
          </div>
        )}

        {loading ? (
          <div className="favorites-empty">
            <div className="favorites-empty-icon">
              <i className="bi bi-heart"></i>
            </div>
            <h3>Loading your favorites...</h3>
            <p>Please wait while we load your saved products.</p>
          </div>
        ) : favorites.length === 0 ? (
          <div className="favorites-empty">
            <div className="favorites-empty-icon">
              <i className="bi bi-heart"></i>
            </div>

            <h3>No favorites yet</h3>

            <p>
              When you find a product you like, click the heart
              icon to save it here.
            </p>

            <Link to="/browse" className="favorites-browse-btn">
              <i className="bi bi-search"></i>
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="favorites-grid">
            {favorites.map((favorite) => {
              const product = favorite.product;

              if (!product) return null;

              return (
                <div
                  className="favorites-card"
                  key={favorite._id}
                >
                  <div className="favorites-card-image">
                    {product.images?.[0] ? (
                      <img
                        src={product.images[0]}
                        alt={product.title}
                      />
                    ) : (
                      <i className="bi bi-image"></i>
                    )}

                    <span className="favorites-saved-icon">
                      <i className="bi bi-heart-fill"></i>
                    </span>
                  </div>

                  <div className="favorites-card-body">
                    <span className="favorites-category">
                      {product.category}
                    </span>

                    <h3>{product.title}</h3>

                    <strong className="favorites-price">
                      Rs {Number(product.price || 0).toLocaleString()}
                    </strong>

                    <div className="favorites-location">
                      <i className="bi bi-geo-alt"></i>
                      <span>
                        {product.city || product.location || "Campus"}
                      </span>
                    </div>

                    <div className="favorites-campus">
                      {product.university && (
                        <span>{product.university}</span>
                      )}

                      {product.campus && (
                        <span>{product.campus}</span>
                      )}
                    </div>

                    <button
                      type="button"
                      className="favorites-remove-btn"
                      onClick={() => handleRemoveFavorite(product)}
                      disabled={removingId === String(product._id)}
                    >
                      <i className="bi bi-heartbreak"></i>

                      {removingId === String(product._id)
                        ? "Removing..."
                        : "Remove from Favorites"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </section>
    </DashboardLayout>
  );
}