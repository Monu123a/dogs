const Product = require("../models/Product");

// ─── POST /api/v1/products ──────────────────────────────────────────────────
exports.createProduct = async (req, res, next) => {
  try {
    const {
      name, description, price, originalPrice, category, subCategory,
      images, stock, breed, age, gender, vaccinated, neutered, location, tags,
    } = req.body;

    const product = await Product.create({
      name,
      description,
      price,
      originalPrice,
      category,
      subCategory: subCategory || "",
      images: images || [],
      seller: req.user._id,
      stock: stock || 0,
      inStock: stock > 0,
      breed,
      age,
      gender: gender || "",
      vaccinated: vaccinated || false,
      neutered: neutered || false,
      location: location || "",
      tags: tags || [],
    });

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: { product },
    });
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/v1/products ───────────────────────────────────────────────────
exports.getAllProducts = async (req, res, next) => {
  try {
    const {
      category, subCategory, minPrice, maxPrice,
      search, sortBy = "createdAt", order = "desc",
      page = 1, limit = 20,
    } = req.query;

    const filter = { isActive: true };

    if (category) filter.category = category;
    if (subCategory) filter.subCategory = new RegExp(subCategory, "i");
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = parseFloat(minPrice);
      if (maxPrice) filter.price.$lte = parseFloat(maxPrice);
    }
    if (search) {
      filter.$or = [
        { name: new RegExp(search, "i") },
        { description: new RegExp(search, "i") },
        { tags: new RegExp(search, "i") },
      ];
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const sortOptions = {};
    sortOptions[sortBy] = order === "asc" ? 1 : -1;

    const [products, total] = await Promise.all([
      Product.find(filter)
        .populate("seller", "name email avatar")
        .sort(sortOptions)
        .skip(skip)
        .limit(parseInt(limit)),
      Product.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: {
        products,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / parseInt(limit)),
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/v1/products/:id ───────────────────────────────────────────────
exports.getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate("seller", "name email avatar");

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.json({
      success: true,
      data: { product },
    });
  } catch (error) {
    next(error);
  }
};

// ─── PUT /api/v1/products/:id ───────────────────────────────────────────────
exports.updateProduct = async (req, res, next) => {
  try {
    let product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // Only seller owner or admin can update
    if (product.seller.toString() !== req.user._id.toString() && req.user.role !== "ADMIN") {
      return res.status(403).json({
        success: false,
        message: "Not authorized to update this product",
      });
    }

    // Auto-set inStock based on stock
    if (req.body.stock !== undefined) {
      req.body.inStock = req.body.stock > 0;
    }

    product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.json({
      success: true,
      message: "Product updated",
      data: { product },
    });
  } catch (error) {
    next(error);
  }
};

// ─── DELETE /api/v1/products/:id ────────────────────────────────────────────
exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // Only seller owner or admin can delete
    if (product.seller.toString() !== req.user._id.toString() && req.user.role !== "ADMIN") {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete this product",
      });
    }

    // Soft delete
    product.isActive = false;
    await product.save();

    res.json({
      success: true,
      message: "Product deleted",
    });
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/v1/products/seller/me ─────────────────────────────────────────
exports.getMyProducts = async (req, res, next) => {
  try {
    const products = await Product.find({ seller: req.user._id })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: { products, count: products.length },
    });
  } catch (error) {
    next(error);
  }
};
