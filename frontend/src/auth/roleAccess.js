export const ROLES = { BUYER: 'Buyer', SELLER: 'Seller', ADMIN: 'Admin' };

export const getToken = () => localStorage.getItem('token');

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

const normalizeRole = (role) => {
  const value = String(role || '').trim().toLowerCase();
  if (value === 'seller') return ROLES.SELLER;
  if (value === 'admin') return ROLES.ADMIN;
  if (value === 'buyer') return ROLES.BUYER;
  return role || null;
};

export const getRole = () => {
  const token = localStorage.getItem('token');
  const payload = token ? decodeTokenPayload(token) : null;
  return normalizeRole(payload?.role || localStorage.getItem('role'));
};

export const getUserId = () => {
  const token = localStorage.getItem('token');
  const payload = token ? decodeTokenPayload(token) : null;
  const tokenId = payload?.id || payload?.sub;
  if (tokenId) return String(tokenId);
  return localStorage.getItem('userId');
};

export const getUserName = () => localStorage.getItem('userName') || '';

export const dashboardFor = (role) =>
  role === ROLES.ADMIN ? '/admin'
  : role === ROLES.SELLER ? '/seller/dashboard'
  : '/buyer/dashboard';

// Own profile: always allowed.
// Buyer/Seller profiles: visible to everyone (including Admin), read-only.
// Admin profiles: only that Admin's own profile.
export const canViewProfile = (profileRole, isSelf) =>
  isSelf || profileRole !== ROLES.ADMIN;
