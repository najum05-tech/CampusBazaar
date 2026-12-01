import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer.jsx";

import { getCartItems, removeFromCart } from "../utils/cart.js";

import "../styles/cart.css";

export default function Cart() {
  const [cartItems, setCartItems] = useState(() => getCartItems());

  useEffect(() => {
    const updateCart = () => {
      setCartItems(getCartItems());
    };

    window.addEventListener("campusbazaar-cart-updated", updateCart);

    return () => {
      window.removeEventListener("campusbazaar-cart-updated", updateCart);
    };
  }, []);

  const handleRemove = (productId) => {
    const updatedCart = removeFromCart(productId);
    setCartItems(updatedCart);
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + Number(item.price || 0),
    0
  );

  return (
    <>
      <Navbar />

      <main className="cart-page">
        <section className="cart-hero">
          <div className="container">
            <span className="section-label">YOUR CART</span>

            <h1 className="section-title">Shopping Cart</h1>

            <p className="section-subtitle">
              Review the products you have selected from CampusBazaar.
            </p>
          </div>
        </section>

        <section className="cart-section">
          <div className="container">
            {cartItems.length === 0 ? (
              <div className="cart-empty">
                <div className="cart-empty-icon">
                  <i className="bi bi-cart3"></i>
                </div>

                <h2>Your cart is empty</h2>

                <p>
                  You haven't added any products yet. Explore the marketplace
                  and find something useful for your campus life.
                </p>

                <Link to="/browse" className="cart-shop-btn">
                  <i className="bi bi-arrow-left"></i>
                  Browse Products
                </Link>
              </div>
            ) : (
              <div className="cart-grid">
                {/* CART ITEMS */}
                <div className="cart-items-card">
                  <h2>Cart Items ({cartItems.length})</h2>

                  <div className="cart-items-list">
                    {cartItems.map((item) => (
                      <div className="cart-item" key={item._id}>
                        <div className="cart-item-image">
                          {item.image ? (
                            <img src={item.image} alt={item.title} />
                          ) : (
                            <i className="bi bi-image"></i>
                          )}
                        </div>

                        <div className="cart-item-info">
                          <span className="cart-item-category">
                            {item.category}
                          </span>

                          <h3>{item.title}</h3>

                          <strong>
                            Rs {Number(item.price).toLocaleString()}
                          </strong>
                        </div>

                        <button
                          type="button"
                          className="cart-item-remove"
                          title="Remove from cart"
                          aria-label={`Remove ${item.title} from cart`}
                          onClick={() => handleRemove(item._id)}
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="cart-summary-row">
                    <span>Subtotal</span>

                    <strong>Rs {subtotal.toLocaleString()}</strong>
                  </div>

                  <Link to="/browse" className="cart-continue-shopping">
                    <i className="bi bi-arrow-left"></i>
                    Continue Shopping
                  </Link>
                </div>

                {/* ORDER SUMMARY */}
                <div className="checkout-form-card cart-order-summary">
                  <h2>Order Summary</h2>

                  <p>Review your selected items before proceeding.</p>

                  <div className="cart-summary-detail">
                    <span>Items</span>
                    <strong>{cartItems.length}</strong>
                  </div>

                  <div className="cart-summary-detail">
                    <span>Subtotal</span>
                    <strong>Rs {subtotal.toLocaleString()}</strong>
                  </div>

                  <div className="cart-summary-total">
                    <span>Total</span>
                    <strong>Rs {subtotal.toLocaleString()}</strong>
                  </div>

                  <button
                    type="button"
                    className="checkout-submit-btn"
                    disabled
                  >
                    Checkout Coming Soon
                  </button>

                  <p className="cart-checkout-note">
                    Order placement and payment will be enabled in a future
                    update.
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}