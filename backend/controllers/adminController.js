const User = require("../models/User");
const Vet = require("../models/Vet");
const Ngo = require("../models/Ngo");
const ServiceProvider = require("../models/ServiceProvider");
const RescueCase = require("../models/RescueCase");
const Order = require("../models/Order");
const Product = require("../models/Product");

// ─── GET /api/v1/admin/users ────────────────────────────────────────────────
exports.getAllUsers = async (req, res, next) => {
  try {
    const { role, search, page = 1, limit = 20 } = req.query;

    const filter = {};
    if (role) filter.role = role;
    if (search) {
      filter.$or = [
        { name: new RegExp(search, "i") },
        { email: new RegExp(search, "i") },
      ];
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [users, total] = await Promise.all([
      User.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      User.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: {
        users,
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

// ─── PUT /api/v1/admin/users/:id/role ───────────────────────────────────────
exports.updateUserRole = async (req, res, next) => {
  try {
    const { role } = req.body;

    const validRoles = ["USER", "VET", "NGO", "RESCUER", "SERVICE_PROVIDER", "SELLER", "ADMIN"];
    if (!validRoles.includes(role)) {
      return res.status(400).json({
        success: false,
        message: `Invalid role. Must be one of: ${validRoles.join(", ")}`,
      });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.json({
      success: true,
      message: `User role updated to ${role}`,
      data: { user },
    });
  } catch (error) {
    next(error);
  }
};

// ─── PUT /api/v1/admin/verify/:type/:id ─────────────────────────────────────
// type: vet | ngo | service
exports.verifyEntity = async (req, res, next) => {
  try {
    const { type, id } = req.params;
    const { verificationStatus } = req.body;

    const validStatuses = ["PENDING", "VERIFIED", "REJECTED"];
    if (!validStatuses.includes(verificationStatus)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Must be one of: ${validStatuses.join(", ")}`,
      });
    }

    let entity;
    let Model;

    switch (type) {
      case "vet":
        Model = Vet;
        break;
      case "ngo":
        Model = Ngo;
        break;
      case "service":
        Model = ServiceProvider;
        break;
      default:
        return res.status(400).json({
          success: false,
          message: "Invalid entity type. Must be: vet, ngo, or service",
        });
    }

    entity = await Model.findByIdAndUpdate(
      id,
      { verificationStatus },
      { new: true }
    );

    if (!entity) {
      return res.status(404).json({
        success: false,
        message: `${type} not found`,
      });
    }

    // If verified, also update the user's isVerified flag
    if (verificationStatus === "VERIFIED" && entity.user) {
      await User.findByIdAndUpdate(entity.user, { isVerified: true });
    }

    res.json({
      success: true,
      message: `${type} verification status updated to ${verificationStatus}`,
      data: { entity },
    });
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/v1/admin/stats ────────────────────────────────────────────────
exports.getDashboardStats = async (req, res, next) => {
  try {
    const [
      totalUsers,
      totalVets,
      pendingVets,
      totalNgos,
      pendingNgos,
      totalProviders,
      pendingProviders,
      totalCases,
      activeCases,
      totalOrders,
      paidOrders,
      totalProducts,
    ] = await Promise.all([
      User.countDocuments(),
      Vet.countDocuments(),
      Vet.countDocuments({ verificationStatus: "PENDING" }),
      Ngo.countDocuments(),
      Ngo.countDocuments({ verificationStatus: "PENDING" }),
      ServiceProvider.countDocuments(),
      ServiceProvider.countDocuments({ verificationStatus: "PENDING" }),
      RescueCase.countDocuments(),
      RescueCase.countDocuments({ status: { $in: ["REPORTED", "IN_PROGRESS"] } }),
      Order.countDocuments(),
      Order.countDocuments({ paymentStatus: "PAID" }),
      Product.countDocuments({ isActive: true }),
    ]);

    // Calculate total revenue from paid orders
    const revenueResult = await Order.aggregate([
      { $match: { paymentStatus: "PAID" } },
      { $group: { _id: null, totalRevenue: { $sum: "$totalAmount" } } },
    ]);

    const totalRevenue = revenueResult.length > 0 ? revenueResult[0].totalRevenue : 0;

    // User breakdown by role
    const usersByRole = await User.aggregate([
      { $group: { _id: "$role", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    // Rescue cases by status
    const casesByStatus = await RescueCase.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);

    res.json({
      success: true,
      data: {
        users: { total: totalUsers, byRole: usersByRole },
        vets: { total: totalVets, pending: pendingVets },
        ngos: { total: totalNgos, pending: pendingNgos },
        serviceProviders: { total: totalProviders, pending: pendingProviders },
        rescueCases: { total: totalCases, active: activeCases, byStatus: casesByStatus },
        orders: { total: totalOrders, paid: paidOrders },
        products: { total: totalProducts },
        revenue: { total: Math.round(totalRevenue * 100) / 100 },
      },
    });
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/v1/admin/pending ──────────────────────────────────────────────
exports.getPendingVerifications = async (req, res, next) => {
  try {
    const [pendingVets, pendingNgos, pendingProviders] = await Promise.all([
      Vet.find({ verificationStatus: "PENDING" })
        .populate("user", "name email")
        .sort({ createdAt: -1 }),
      Ngo.find({ verificationStatus: "PENDING" })
        .populate("user", "name email")
        .sort({ createdAt: -1 }),
      ServiceProvider.find({ verificationStatus: "PENDING" })
        .populate("user", "name email")
        .sort({ createdAt: -1 }),
    ]);

    res.json({
      success: true,
      data: {
        vets: pendingVets,
        ngos: pendingNgos,
        serviceProviders: pendingProviders,
        totalPending: pendingVets.length + pendingNgos.length + pendingProviders.length,
      },
    });
  } catch (error) {
    next(error);
  }
};
