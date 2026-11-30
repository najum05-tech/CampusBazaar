export const ROLES = { BUYER: 'Buyer', SELLER: 'Seller', ADMIN: 'Admin' };

export const getToken = () => localStorage.getItem('token');
export const getRole = () => localStorage.getItem('role');

const decodeTokenPayload = (token) => {
  try {
    const base64Url = token.split('.')[1];
    if (!base64Url) return null;
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
    return JSON.parse(atob(padded));
  } catch {
    return null;
  }
};

export const getUserId = () => {
  const token = localStorage.getItem('token');
  const payload = token ? decodeTokenPayload(token) : null;
  const tokenId = payload?.id || payload?.sub;
  if (tokenId) return String(tokenId);
  return localStorage.getItem('userId');
};

export const dashboardFor = (role) =>
  role === ROLES.ADMIN ? '/admin'
  : role === ROLES.SELLER ? '/seller/dashboard'
  : '/buyer/dashboard';

// Own profile: always allowed.
// Buyer/Seller profiles: visible to everyone (including Admin), read-only.
// Admin profiles: only that Admin's own profile.
export const canViewProfile = (profileRole, isSelf) =>
  isSelf || profileRole !== ROLES.ADMIN;
