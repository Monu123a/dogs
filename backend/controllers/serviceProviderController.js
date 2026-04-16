const ServiceProvider = require("../models/ServiceProvider");

// ─── POST /api/v1/services ──────────────────────────────────────────────────
exports.registerProvider = async (req, res, next) => {
  try {
    const {
      name, serviceType, description, phone, email,
      address, city, pincode, longitude, latitude,
      openTime, closeTime, pricing, tags,
    } = req.body;

    // Check if provider profile already exists for this user
    const existing = await ServiceProvider.findOne({ user: req.user._id });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: "Service provider profile already exists for this user",
      });
    }

    const provider = await ServiceProvider.create({
      user: req.user._id,
      name,
      serviceType,
      description,
      phone,
      email,
      address,
      city,
      pincode,
      location: {
        type: "Point",
        coordinates: [parseFloat(longitude), parseFloat(latitude)],
      },
      operatingHours: {
        openTime: openTime || "09:00",
        closeTime: closeTime || "18:00",
      },
      pricing: pricing || "",
      tags: tags || [],
    });

    res.status(201).json({
      success: true,
      message: "Service provider profile created — pending verification",
      data: { provider },
    });
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/v1/services ───────────────────────────────────────────────────
exports.getAllProviders = async (req, res, next) => {
  try {
    const { city, serviceType, page = 1, limit = 20 } = req.query;

    const filter = { verificationStatus: "VERIFIED" };

    if (city) filter.city = new RegExp(city, "i");
    if (serviceType) filter.serviceType = serviceType;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [providers, total] = await Promise.all([
      ServiceProvider.find(filter)
        .populate("user", "name email avatar")
        .sort({ rating: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      ServiceProvider.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: {
        providers,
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

// ─── GET /api/v1/services/:id ───────────────────────────────────────────────
exports.getProviderById = async (req, res, next) => {
  try {
    const provider = await ServiceProvider.findById(req.params.id)
      .populate("user", "name email avatar");

    if (!provider) {
      return res.status(404).json({
        success: false,
        message: "Service provider not found",
      });
    }

    res.json({
      success: true,
      data: { provider },
    });
  } catch (error) {
    next(error);
  }
};

// ─── PUT /api/v1/services/:id ───────────────────────────────────────────────
exports.updateProvider = async (req, res, next) => {
  try {
    let provider = await ServiceProvider.findById(req.params.id);

    if (!provider) {
      return res.status(404).json({
        success: false,
        message: "Service provider not found",
      });
    }

    // Only owner or admin can update
    if (provider.user.toString() !== req.user._id.toString() && req.user.role !== "ADMIN") {
      return res.status(403).json({
        success: false,
        message: "Not authorized to update this profile",
      });
    }

    // If coordinates provided, rebuild location
    if (req.body.longitude && req.body.latitude) {
      req.body.location = {
        type: "Point",
        coordinates: [parseFloat(req.body.longitude), parseFloat(req.body.latitude)],
      };
    }

    // If operating hours provided, rebuild
    if (req.body.openTime || req.body.closeTime) {
      req.body.operatingHours = {
        openTime: req.body.openTime || provider.operatingHours.openTime,
        closeTime: req.body.closeTime || provider.operatingHours.closeTime,
      };
    }

    provider = await ServiceProvider.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.json({
      success: true,
      message: "Service provider profile updated",
      data: { provider },
    });
  } catch (error) {
    next(error);
  }
};

// ─── DELETE /api/v1/services/:id ────────────────────────────────────────────
exports.deleteProvider = async (req, res, next) => {
  try {
    const provider = await ServiceProvider.findById(req.params.id);

    if (!provider) {
      return res.status(404).json({
        success: false,
        message: "Service provider not found",
      });
    }

    await ServiceProvider.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Service provider profile deleted",
    });
  } catch (error) {
    next(error);
  }
};
