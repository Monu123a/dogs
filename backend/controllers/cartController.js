const Cart = require("../models/Cart");

// ─── GET /api/v1/cart ────────────────────────────────────────────────────────
exports.getCart = async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id })
      .populate("items.product", "name price originalPrice images stock inStock category");

    if (!cart) {
      cart = await Cart.create({ user: req.user._id, items: [] });
    }

    // Calculate totals
    let totalItems = 0;
    let totalAmount = 0;

    cart.items.forEach((item) => {
      if (item.product) {
        totalItems += item.quantity;
        totalAmount += item.product.price * item.quantity;
      }
    });

    res.json({
      success: true,
      data: {
        cart,
        summary: {
          totalItems,
          totalAmount: Math.round(totalAmount * 100) / 100,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

// ─── POST /api/v1/cart ──────────────────────────────────────────────────────
exports.addToCart = async (req, res, next) => {
  try {
    const { productId, quantity = 1 } = req.body;

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: "Product ID is required",
      });
    }

    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      cart = await Cart.create({
        user: req.user._id,
        items: [{ product: productId, quantity: parseInt(quantity) }],
      });
    } else {
      // Check if product already in cart
      const existingItem = cart.items.find(
        (item) => item.product.toString() === productId
      );

      if (existingItem) {
        existingItem.quantity += parseInt(quantity);
      } else {
        cart.items.push({ product: productId, quantity: parseInt(quantity) });
      }

      await cart.save();
    }

    // Populate and return
    cart = await Cart.findOne({ user: req.user._id })
      .populate("items.product", "name price images stock inStock");

    res.json({
      success: true,
      message: "Item added to cart",
      data: { cart },
    });
  } catch (error) {
    next(error);
  }
};

// ─── PUT /api/v1/cart/:productId ────────────────────────────────────────────
exports.updateCartItem = async (req, res, next) => {
  try {
    const { quantity } = req.body;
    const { productId } = req.params;

    if (!quantity || quantity < 1) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be at least 1",
      });
    }

    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    const item = cart.items.find(
      (item) => item.product.toString() === productId
    );

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found in cart",
      });
    }

    item.quantity = parseInt(quantity);
    await cart.save();

    const updatedCart = await Cart.findOne({ user: req.user._id })
      .populate("items.product", "name price images stock inStock");

    res.json({
      success: true,
      message: "Cart item updated",
      data: { cart: updatedCart },
    });
  } catch (error) {
    next(error);
  }
};

// ─── DELETE /api/v1/cart/:productId ─────────────────────────────────────────
exports.removeFromCart = async (req, res, next) => {
  try {
    const { productId } = req.params;

    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    cart.items = cart.items.filter(
      (item) => item.product.toString() !== productId
    );

    await cart.save();

    const updatedCart = await Cart.findOne({ user: req.user._id })
      .populate("items.product", "name price images stock inStock");

    res.json({
      success: true,
      message: "Item removed from cart",
      data: { cart: updatedCart },
    });
  } catch (error) {
    next(error);
  }
};

// ─── DELETE /api/v1/cart ────────────────────────────────────────────────────
exports.clearCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });

    if (cart) {
      cart.items = [];
      await cart.save();
    }

    res.json({
      success: true,
      message: "Cart cleared",
    });
  } catch (error) {
    next(error);
  }
};
