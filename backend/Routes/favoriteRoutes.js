
import express from "express";
import { requireAuth } from "../Middleware/authMiddleware.js";

import {
  getFavorites,
  getFavoriteIds,
  addFavorite,
  removeFavorite,
} from "../Controller/favoriteController.js";

const router = express.Router();

router.get("/Favorites/Ids", requireAuth, getFavoriteIds);

router.get("/Favorites", requireAuth, getFavorites);

router.post("/Favorites/:productId", requireAuth, addFavorite);

router.delete("/Favorites/:productId", requireAuth, removeFavorite);

export default router;
