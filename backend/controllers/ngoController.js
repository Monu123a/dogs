const Ngo = require("../models/Ngo");

// ─── POST /api/v1/ngos ──────────────────────────────────────────────────────
exports.registerNgo = async (req, res, next) => {
  try {
    const {
      orgName, registrationNumber, founderName, email, phone,
      website, address, city, pincode, longitude, latitude,
      services, yearEstablished, description, volunteerCount, animalsHelped,
    } = req.body;

    // Check if NGO profile already exists for this user
    const existingNgo = await Ngo.findOne({ user: req.user._id });
    if (existingNgo) {
      return res.status(400).json({
        success: false,
        message: "NGO profile already exists for this user",
      });
    }

    const ngo = await Ngo.create({
      user: req.user._id,
      orgName,
      registrationNumber,
      founderName,
      email,
      phone,
      website: website || "",
      address,
      city,
      pincode,
      location: {
        type: "Point",
        coordinates: [parseFloat(longitude), parseFloat(latitude)],
      },
      services: services || [],
      yearEstablished: yearEstablished ? parseInt(yearEstablished) : undefined,
      description,
      volunteerCount: volunteerCount ? parseInt(volunteerCount) : 0,
      animalsHelped: animalsHelped ? parseInt(animalsHelped) : 0,
    });

    res.status(201).json({
      success: true,
      message: "NGO profile created — pending verification",
      data: { ngo },
    });
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/v1/ngos ────────────────────────────────────────────────────────
exports.getAllNgos = async (req, res, next) => {
  try {
    const { city, service, page = 1, limit = 20 } = req.query;

    const filter = { verificationStatus: "VERIFIED" };

    if (city) filter.city = new RegExp(city, "i");
    if (service) filter.services = service;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [ngos, total] = await Promise.all([
      Ngo.find(filter)
        .populate("user", "name email avatar")
        .sort({ rating: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      Ngo.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: {
        ngos,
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

// ─── GET /api/v1/ngos/:id ───────────────────────────────────────────────────
exports.getNgoById = async (req, res, next) => {
  try {
    const ngo = await Ngo.findById(req.params.id).populate("user", "name email avatar");

    if (!ngo) {
      return res.status(404).json({
        success: false,
        message: "NGO not found",
      });
    }

    res.json({
      success: true,
      data: { ngo },
    });
  } catch (error) {
    next(error);
  }
};

// ─── PUT /api/v1/ngos/:id ───────────────────────────────────────────────────
exports.updateNgo = async (req, res, next) => {
  try {
    let ngo = await Ngo.findById(req.params.id);

    if (!ngo) {
      return res.status(404).json({
        success: false,
        message: "NGO not found",
      });
    }

    // Only the NGO owner or admin can update
    if (ngo.user.toString() !== req.user._id.toString() && req.user.role !== "ADMIN") {
      return res.status(403).json({
        success: false,
        message: "Not authorized to update this profile",
      });
    }

    // If coordinates are provided, rebuild location object
    if (req.body.longitude && req.body.latitude) {
      req.body.location = {
        type: "Point",
        coordinates: [parseFloat(req.body.longitude), parseFloat(req.body.latitude)],
      };
    }

    ngo = await Ngo.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.json({
      success: true,
      message: "NGO profile updated",
      data: { ngo },
    });
  } catch (error) {
    next(error);
  }
};

// ─── DELETE /api/v1/ngos/:id ────────────────────────────────────────────────
exports.deleteNgo = async (req, res, next) => {
  try {
    const ngo = await Ngo.findById(req.params.id);

    if (!ngo) {
      return res.status(404).json({
        success: false,
        message: "NGO not found",
      });
    }

    await Ngo.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "NGO profile deleted",
    });
  } catch (error) {
    next(error);
  }
};
