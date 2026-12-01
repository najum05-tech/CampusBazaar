import express from "express";
import { requireAuth, authorize } from "../Middleware/authMiddleware.js";

import {
  getFavorites,
  getFavoriteIds,
  addFavorite,
  removeFavorite,
} from "../Controller/favoriteController.js";

const router = express.Router();

router.get(
  "/Favorites/Ids",
  requireAuth,
  authorize("Buyer", "Seller"),
  getFavoriteIds
);

router.get(
  "/Favorites",
  requireAuth,
  authorize("Buyer", "Seller"),
  getFavorites
);

router.post(
  "/Favorites/:productId",
  requireAuth,
  authorize("Buyer", "Seller"),
  addFavorite
);

router.delete(
  "/Favorites/:productId",
  requireAuth,
  authorize("Buyer", "Seller"),
  removeFavorite
);

export default router;