export const ROLES = { BUYER: 'Buyer', SELLER: 'Seller', ADMIN: 'Admin' };

export const getToken = () => localStorage.getItem('token');
export const getRole = () => localStorage.getItem('role');

const getUserIdFromToken = () => {
  try {
    const token = localStorage.getItem('token');
    if (!token) return null;
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    return payload.id || payload.sub || null;
  } catch {
    return null;
  }
};

export const getUserId = () => getUserIdFromToken() || localStorage.getItem('userId');

export const dashboardFor = (role) =>
  role === ROLES.ADMIN ? '/admin'
  : role === ROLES.SELLER ? '/seller/dashboard'
  : '/buyer/dashboard';

// Own profile: always allowed.
// Buyer/Seller profiles: visible to everyone (including Admin), read-only.
// Admin profiles: only that Admin's own profile.
export const canViewProfile = (profileRole, isSelf) =>
  isSelf || profileRole !== ROLES.ADMIN;
