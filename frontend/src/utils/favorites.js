import {
  handleGetFavoriteIdsFunction,
  handleAddFavoriteFunction,
  handleRemoveFavoriteFunction,
} from "../api.js";

import { getUserId } from "../auth/roleAccess.js";

let cachedUserId = null;
let cachedPromise = null;
let cachedIds = new Set();

export async function getFavoriteIds() {
  const userId = getUserId();

  if (!userId) {
    cachedUserId = null;
    cachedPromise = null;
    cachedIds = new Set();
    return new Set();
  }

  if (cachedUserId !== userId) {
    cachedUserId = userId;
    cachedIds = new Set();

    cachedPromise = handleGetFavoriteIdsFunction()
      .then(({ data }) => {
        cachedIds = new Set((data || []).map(String));
        return cachedIds;
      })
      .catch((error) => {
        cachedPromise = null;
        throw error;
      });
  }

  if (cachedPromise) {
    await cachedPromise;
  }

  return new Set(cachedIds);
}

export async function toggleFavorite(product) {
  const productId = String(product._id);
  const ids = await getFavoriteIds();

  let isFavorite;

  if (ids.has(productId)) {
    await handleRemoveFavoriteFunction(productId);
    cachedIds.delete(productId);
    isFavorite = false;
  } else {
    await handleAddFavoriteFunction(productId);
    cachedIds.add(productId);
    isFavorite = true;
  }

  window.dispatchEvent(
    new CustomEvent("campusbazaar-favorites-updated", {
      detail: {
        productId,
        isFavorite,
      },
    })
  );

  return isFavorite;
}

export function notifyFavoritesUpdated() {
  cachedPromise = null;

  window.dispatchEvent(
    new Event("campusbazaar-favorites-updated")
  );
}