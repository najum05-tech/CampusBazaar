import { useEffect, useState } from "react";
import { addToCart, getCartItems } from "../utils/cart.js";

export default function ProductCard({ product }) {
  const image = product.image || product.images?.[0];
  const price = Number(product.price || 0);

  const [added, setAdded] = useState(false);
  const [message, setMessage] = useState("");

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

  const handleAddToCart = () => {
    const result = addToCart(product);

    setMessage(result.message);

    if (result.success) {
      setAdded(true);
    }

    window.setTimeout(() => setMessage(""), 2500);
  };

  return (
    <div className="product-card">
      <div className="product-card-img">
        {image ? (
          <img src={image} alt={product.title} />
        ) : (
          <i className="bi bi-image product-placeholder-icon"></i>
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
          <i className={`bi ${added ? "bi-check2" : "bi-cart-plus"}`}></i>
          {added ? "Added to Cart" : "Add to Cart"}
        </button>

        {message && (
          <p className="product-cart-message" role="status">
            {message}
          </p>
        )}
      </div>
    </div>
  );
}