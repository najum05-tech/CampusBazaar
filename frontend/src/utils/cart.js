import { getUserId } from "../auth/roleAccess.js";

const getCartKey = () => {
  const userId = getUserId();
  return `campusbazaar-cart-${userId || "guest"}`;
};

export function getCartItems() {
  try {
    const cart = JSON.parse(localStorage.getItem(getCartKey()) || "[]");
    return Array.isArray(cart) ? cart : [];
  } catch {
    return [];
  }
}

function saveCartItems(items) {
  localStorage.setItem(getCartKey(), JSON.stringify(items));

  // Notify Navbar and other components in this tab.
  window.dispatchEvent(new Event("campusbazaar-cart-updated"));
}

export function addToCart(product) {
  if (!product?._id) {
    return { success: false, message: "This product cannot be added to cart." };
  }

  const cart = getCartItems();

  const alreadyAdded = cart.some(
    (item) => String(item._id) === String(product._id)
  );

  if (alreadyAdded) {
    return { success: false, message: "This item is already in your cart." };
  }

  const cartItem = {
    _id: product._id,
    title: product.title,
    category: product.category,
    price: Number(product.price || 0),
    image: product.image || product.images?.[0] || "",
    listingType: product.listingType || "Sell",
  };

  saveCartItems([...cart, cartItem]);

  return { success: true, message: "Added to your cart!" };
}

export function removeFromCart(productId) {
  const updatedCart = getCartItems().filter(
    (item) => String(item._id) !== String(productId)
  );

  saveCartItems(updatedCart);
  return updatedCart;
}

export function getCartCount() {
  return getCartItems().length;
}