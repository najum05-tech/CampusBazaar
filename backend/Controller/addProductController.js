import Product from "../Models/product.js";

// Add product
export const addProductController = async (req, res) => {
  try {
    const {
      title,
      category,
      condition,
      listingType,
      price,
      city,
      university,
      campus,
      location,
      description,
      images,
    } = req.body;

    const newProduct = new Product({
      owner: req.user.id,
      title,
      category,
      condition,
      listingType,
      price,
      city,
      university,
      campus,
      location,
      description,
      images,
    });

    await newProduct.save();

    res.status(201).json({
      message: "Product added successfully",
      product: newProduct,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error adding product",
      error: error.message,
    });
  }
};

// Edit product
export const editProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).select('owner');
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    if (req.user.role !== "Admin" && product.owner?.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not allowed" });
    }

    const { owner, _id, ...allowedUpdates } = req.body;
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      allowedUpdates,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      message: "Product updated successfully",
      product: updatedProduct,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete product
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).select('owner');
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    if (req.user.role !== "Admin" && product.owner?.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not allowed" });
    }

    await product.deleteOne();

    res.status(200).json({
      message: "Product deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getProducts = async (req, res) => {
  try {
    const filter = {};
    if (req.query.category) filter.category = req.query.category;

    const query = Product.find(filter)
      .sort({ _id: -1 })
      .select({ images: { $slice: 1 } })
      .lean();
    const requestedLimit = Number.parseInt(req.query.limit, 10);
    if (Number.isInteger(requestedLimit) && requestedLimit > 0) {
      query.limit(Math.min(requestedLimit, 50));
    }

    const products = await query;
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyProducts = async (req, res) => {
  try {
    const products = await Product.find({ owner: req.user.id })
      .sort({ _id: -1 })
      .select({ images: { $slice: 1 } })
      .lean();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).lean();

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
