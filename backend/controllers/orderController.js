const Order = require("../models/Order");
const Cart = require("../models/Cart");
const Product = require("../models/Product");

// ─── POST /api/v1/orders ────────────────────────────────────────────────────
exports.createOrder = async (req, res, next) => {
  try {
    const { shippingAddress } = req.body;

    if (!shippingAddress || !shippingAddress.fullName || !shippingAddress.address ||
        !shippingAddress.city || !shippingAddress.pincode || !shippingAddress.phone) {
      return res.status(400).json({
        success: false,
        message: "Complete shipping address is required (fullName, address, city, pincode, phone)",
      });
    }

    // Get user's cart
    const cart = await Cart.findOne({ user: req.user._id })
      .populate("items.product", "name price images stock inStock");

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Cart is empty",
      });
    }

    // Build order items and calculate total
    let totalAmount = 0;
    const orderItems = [];

    for (const item of cart.items) {
      if (!item.product) continue;

      // Check stock
      if (!item.product.inStock || item.product.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `${item.product.name} is out of stock or insufficient quantity`,
        });
      }

      const itemTotal = item.product.price * item.quantity;
      totalAmount += itemTotal;

      orderItems.push({
        product: item.product._id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
        image: item.product.images?.[0]?.url || "",
      });
    }

    // Create order
    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      totalAmount: Math.round(totalAmount * 100) / 100,
      shippingAddress,
      statusHistory: [
        {
          status: "PLACED",
          timestamp: new Date(),
          note: "Order placed",
        },
      ],
    });

    // Reduce stock for each product (atomic $inc to prevent race conditions)
    for (const item of cart.items) {
      if (!item.product) continue;
      await Product.findByIdAndUpdate(item.product._id, {
        $inc: { stock: -item.quantity },
      });
      // Update inStock flag
      const product = await Product.findById(item.product._id);
      if (product.stock <= 0) {
        product.inStock = false;
        await product.save();
      }
    }

    // Clear the cart
    cart.items = [];
    await cart.save();

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      data: { order },
    });
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/v1/orders/my ──────────────────────────────────────────────────
exports.getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate("items.product", "name images category")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: { orders, count: orders.length },
    });
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/v1/orders/:id ────────────────────────────────────────────────
exports.getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("user", "name email")
      .populate("items.product", "name images category");

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    // Only the order owner or admin can view
    if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== "ADMIN") {
      return res.status(403).json({
        success: false,
        message: "Not authorized to view this order",
      });
    }

    res.json({
      success: true,
      data: { order },
    });
  } catch (error) {
    next(error);
  }
};

// ─── PUT /api/v1/orders/:id/status ──────────────────────────────────────────
exports.updateOrderStatus = async (req, res, next) => {
  try {
    const { status, note } = req.body;

    const validStatuses = ["PLACED", "CONFIRMED", "SHIPPED", "DELIVERED", "CANCELLED"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Must be one of: ${validStatuses.join(", ")}`,
      });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    order.orderStatus = status;
    order.statusHistory.push({
      status,
      timestamp: new Date(),
      note: note || `Order ${status.toLowerCase()}`,
    });

    // If cancelled, refund stock
    if (status === "CANCELLED" && order.orderStatus !== "CANCELLED") {
      for (const item of order.items) {
        await Product.findByIdAndUpdate(item.product, {
          $inc: { stock: item.quantity },
          inStock: true,
        });
      }
    }

    await order.save();

    res.json({
      success: true,
      message: `Order status updated to ${status}`,
      data: { order },
    });
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/v1/orders (Admin) ─────────────────────────────────────────────
exports.getAllOrders = async (req, res, next) => {
  try {
    const { paymentStatus, orderStatus, page = 1, limit = 20 } = req.query;

    const filter = {};
    if (paymentStatus) filter.paymentStatus = paymentStatus;
    if (orderStatus) filter.orderStatus = orderStatus;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [orders, total] = await Promise.all([
      Order.find(filter)
        .populate("user", "name email")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      Order.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: {
        orders,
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
