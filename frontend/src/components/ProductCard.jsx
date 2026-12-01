import { useEffect, useState } from "react";
import { addToCart, getCartItems } from "../utils/cart.js";
import {
  getFavoriteIds,
  toggleFavorite,
} from "../utils/favorites.js";
import { getRole, getUserId } from "../auth/roleAccess.js";
import "../styles/favorites.css";

export default function ProductCard({ product }) {
  const image = product.image || product.images?.[0];
  const price = Number(product.price || 0);

  const [added, setAdded] = useState(false);
  const [message, setMessage] = useState("");

  const [isFavorite, setIsFavorite] = useState(false);
  const [favoriteLoading, setFavoriteLoading] = useState(false);
  const [favoriteMessage, setFavoriteMessage] = useState("");

  const canFavorite =
    !!getUserId() &&
    ["Buyer", "Seller"].includes(getRole()) &&
    !!product._id;

  useEffect(() => {
    const updateCartStatus = () => {
      const exists = getCartItems().some(
        (item) => String(item._id) === String(product._id)
      );

      setAdded(exists);
    };

    updateCartStatus();

    window.addEventListener("campusbazaar-cart-updated", updateCartStatus);

    return () => {
      window.removeEventListener(
        "campusbazaar-cart-updated",
        updateCartStatus
      );
    };
  }, [product._id]);

  useEffect(() => {
    let cancelled = false;

    if (!canFavorite) {
      setIsFavorite(false);
      return;
    }

    getFavoriteIds()
      .then((ids) => {
        if (!cancelled) {
          setIsFavorite(ids.has(String(product._id)));
        }
      })
      .catch((error) => {
        console.error(
          "Unable to load favorite status:",
          error.response?.data?.message || error.message
        );
      });

    const updateFavoriteStatus = (event) => {
      if (
        event.detail?.productId &&
        String(event.detail.productId) === String(product._id)
      ) {
        setIsFavorite(event.detail.isFavorite);
      }
    };

    window.addEventListener(
      "campusbazaar-favorites-updated",
      updateFavoriteStatus
    );

    return () => {
      cancelled = true;

      window.removeEventListener(
        "campusbazaar-favorites-updated",
        updateFavoriteStatus
      );
    };
  }, [product._id, canFavorite]);

  const handleAddToCart = () => {
    const result = addToCart(product);

    setMessage(result.message);

    if (result.success) {
      setAdded(true);
    }

    window.setTimeout(() => setMessage(""), 2500);
  };

  const handleFavorite = async () => {
    if (!canFavorite || favoriteLoading) return;

    try {
      setFavoriteLoading(true);
      setFavoriteMessage("");

      const updatedStatus = await toggleFavorite(product);

      setIsFavorite(updatedStatus);
      setFavoriteMessage(
        updatedStatus
          ? "Added to favorites"
          : "Removed from favorites"
      );
    } catch (error) {
      setFavoriteMessage(
        error.response?.data?.message ||
        "Unable to update favorites. Please try again."
      );
    } finally {
      setFavoriteLoading(false);
      window.setTimeout(() => setFavoriteMessage(""), 2500);
    }
  };

  return (
    <div className="product-card">
      <div className="product-card-img">
        {image ? (
          <img src={image} alt={product.title} />
        ) : (
          <i className="bi bi-image product-placeholder-icon"></i>
        )}

        {canFavorite && (
          <button
            type="button"
            className={`product-favorite-btn ${
              isFavorite ? "active" : ""
            }`}
            onClick={handleFavorite}
            disabled={favoriteLoading}
            title={
              isFavorite
                ? "Remove from Favorites"
                : "Add to Favorites"
            }
            aria-label={
              isFavorite
                ? "Remove from Favorites"
                : "Add to Favorites"
            }
          >
            <i
              className={`bi ${
                isFavorite ? "bi-heart-fill" : "bi-heart"
              }`}
            ></i>
          </button>
        )}
      </div>

      <div className="product-card-body">
        <span className="product-category">{product.category}</span>

        <h6 className="product-title">{product.title}</h6>

        <span className="product-price">
          Rs {price.toLocaleString()}
        </span>

        <button
          type="button"
          className={`product-add-cart-btn ${added ? "added" : ""}`}
          onClick={handleAddToCart}
          disabled={!product._id || added}
        >
          <i
            className={`bi ${
              added ? "bi-check2" : "bi-cart-plus"
            }`}
          ></i>

          {added ? "Added to Cart" : "Add to Cart"}
        </button>

        {message && (
          <p className="product-cart-message" role="status">
            {message}
          </p>
        )}

        {favoriteMessage && (
          <p className="product-favorite-message" role="status">
            {favoriteMessage}
          </p>
        )}
      </div>
    </div>
  );
}