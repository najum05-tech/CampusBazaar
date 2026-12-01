import mongoose from "mongoose";
import Favorite from "../Models/Favorite.js";
import Product from "../Models/product.js";

// Get all favorites of the logged-in user
export const getFavorites = async (req, res) => {
  try {
    const favorites = await Favorite.find({ user: req.user.id })
      .populate({
        path: "product",
        select: "title category condition listingType price city university campus location description images owner",
      })
      .sort({ createdAt: -1 })
      .lean();

    // Ignore products that have been deleted
    const availableFavorites = favorites.filter(
      (favorite) => favorite.product
    );

    res.status(200).json(availableFavorites);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get only favorite product IDs
export const getFavoriteIds = async (req, res) => {
  try {
    const favorites = await Favorite.find({ user: req.user.id })
      .select("product")
      .lean();

    const productIds = favorites.map((favorite) =>
      String(favorite.product)
    );

    res.status(200).json(productIds);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add product to favorites
export const addFavorite = async (req, res) => {
  try {
    const { productId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({ message: "Invalid product ID." });
    }

    const product = await Product.findById(productId).select("owner");

    if (!product) {
      return res.status(404).json({ message: "Product not found." });
    }

    // Users cannot favorite their own products
    if (String(product.owner) === String(req.user.id)) {
      return res.status(400).json({
        message: "You cannot add your own product to favorites.",
      });
    }

    const existingFavorite = await Favorite.findOne({
      user: req.user.id,
      product: productId,
    });

    if (existingFavorite) {
      return res.status(200).json({
        message: "Product is already in your favorites.",
      });
    }

    await Favorite.create({
      user: req.user.id,
      product: productId,
    });

    res.status(201).json({
      message: "Product added to favorites successfully.",
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(200).json({
        message: "Product is already in your favorites.",
      });
    }

    res.status(500).json({ message: error.message });
  }
};

// Remove product from favorites
export const removeFavorite = async (req, res) => {
  try {
    const { productId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({ message: "Invalid product ID." });
    }

    await Favorite.findOneAndDelete({
      user: req.user.id,
      product: productId,
    });

    res.status(200).json({
      message: "Product removed from favorites.",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};