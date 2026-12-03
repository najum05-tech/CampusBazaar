import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

//API k naam se axios ka instance ban raha hai jiske thru yeh sb apas mei connected hain
const API = axios.create({
  baseURL: API_URL,
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = error.config?.url || "";

    if (
      error.response?.status === 401 &&
      !url.includes("/Login") &&
      !url.includes("/Signup")
    ) {
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      localStorage.removeItem("userId");

      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  }
);

// Signup
export async function handleMySignupFunction(data) {
  console.log("Signup request received:");
  return await API.post("/pages/Signup", data);
}

// Login
export async function handleMyLoginFunction(data) {
  console.log("Login request received:");
  return await API.post("/pages/Login", data);
}

// Add Product
export async function handleMyAddProductFunction(data) {
  console.log("Add Product request received:");
  return await API.post("/pages/AddProduct", data);
}

// Edit Product
export async function handleEditProductFunction(id, data) {
  return await API.put(`/pages/EditProduct/${id}`, data);
}

// Delete Product
export async function handleDeleteProductFunction(id) {
  return await API.delete(`/pages/DeleteProduct/${id}`);
}

export async function handleGetProductsFunction(params = {}) {
  return await API.get("/pages/Products", { params });
}

export async function handleGetMyProductsFunction() {
  return await API.get("/pages/MyProducts");
}

export async function handleGetProductFunction(id) {
  return await API.get(`/pages/Product/${id}`);
}

// Favorites
export async function handleGetFavoritesFunction() {
  return await API.get("/pages/Favorites");
}

export async function handleGetFavoriteIdsFunction() {
  return await API.get("/pages/Favorites/Ids");
}

export async function handleAddFavoriteFunction(productId) {
  return await API.post(`/pages/Favorites/${productId}`);
}

export async function handleRemoveFavoriteFunction(productId) {
  return await API.delete(`/pages/Favorites/${productId}`);
}

export async function handleGetLandingContentFunction() {
  return await API.get('/pages/Public/Landing');
}

export async function handleGetAboutContentFunction() {
  return await API.get('/pages/Public/About');
}

export async function handleGetLandingStatsFunction() {
  return await API.get('/pages/Public/Stats');
}

export async function handleGetProfileFunction(id) {
  return await API.get(`/pages/Profile/${id}`);
}

export async function handleUpdateProfileFunction(id, data) {
  return await API.put(`/pages/Profile/${id}`, data);
}

// Contact
export async function handleContactFunction(data) {
  return await API.post('/pages/Contact', data);
}

// Admin Users
export async function handleAdminUsersFunction() {
  return await API.get('/pages/Admin/Users');
}

export async function handleAdminUserFunction(data) {
  return await API.post('/pages/Admin/Users', data);
}

export async function handleUpdateAdminUserFunction(id, data) {
  return await API.put(`/pages/Admin/Users/${id}`, data);
}

export async function handleDeleteAdminUserFunction(id) {
  return await API.delete(`/pages/Admin/Users/${id}`);
}

export async function handleGetAdminUserFunction(id) {
  return await API.get(`/pages/Admin/Users/${id}`);
}

// Admin Messages
export async function handleAdminMessagesFunction() {
  return await API.get('/pages/Admin/Messages');
}

// Admin Content
export async function handleAdminContentFunction(type) {
  return await API.get(`/pages/Admin/${type}`);
}

export async function handleGetAdminContentItemFunction(type, id) {
  return await API.get(`/pages/Admin/${type}/${id}`);
}

export async function handleAddAdminContentFunction(type, data) {
  return await API.post(`/pages/Admin/${type}`, data);
}

export async function handleUpdateAdminContentFunction(type, id, data) {
  return await API.put(`/pages/Admin/${type}/${id}`, data);
}

export async function handleDeleteAdminContentFunction(type, id) {
  return await API.delete(`/pages/Admin/${type}/${id}`);
}

export default API;