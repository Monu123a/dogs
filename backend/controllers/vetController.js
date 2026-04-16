const Vet = require("../models/Vet");

// ─── POST /api/v1/vets ──────────────────────────────────────────────────────
exports.registerVet = async (req, res, next) => {
  try {
    const {
      clinicName, ownerName, license, specializations, experience,
      description, phone, email, address, city, pincode,
      longitude, latitude, openTime, closeTime, emergency24x7, homeVisit,
    } = req.body;

    // Check if vet profile already exists for this user
    const existingVet = await Vet.findOne({ user: req.user._id });
    if (existingVet) {
      return res.status(400).json({
        success: false,
        message: "Vet profile already exists for this user",
      });
    }

    const vet = await Vet.create({
      user: req.user._id,
      clinicName,
      ownerName,
      license,
      specializations: specializations || [],
      experience,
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
      emergency24x7: emergency24x7 || false,
      homeVisit: homeVisit || false,
    });

    res.status(201).json({
      success: true,
      message: "Vet profile created — pending verification",
      data: { vet },
    });
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/v1/vets ────────────────────────────────────────────────────────
exports.getAllVets = async (req, res, next) => {
  try {
    const { city, specialization, emergency, page = 1, limit = 20 } = req.query;

    const filter = { verificationStatus: "VERIFIED" };

    if (city) filter.city = new RegExp(city, "i");
    if (specialization) filter.specializations = specialization;
    if (emergency === "true") filter.emergency24x7 = true;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [vets, total] = await Promise.all([
      Vet.find(filter)
        .populate("user", "name email avatar")
        .sort({ rating: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      Vet.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: {
        vets,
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

// ─── GET /api/v1/vets/:id ───────────────────────────────────────────────────
exports.getVetById = async (req, res, next) => {
  try {
    const vet = await Vet.findById(req.params.id).populate("user", "name email avatar");

    if (!vet) {
      return res.status(404).json({
        success: false,
        message: "Vet not found",
      });
    }

    res.json({
      success: true,
      data: { vet },
    });
  } catch (error) {
    next(error);
  }
};

// ─── PUT /api/v1/vets/:id ───────────────────────────────────────────────────
exports.updateVet = async (req, res, next) => {
  try {
    let vet = await Vet.findById(req.params.id);

    if (!vet) {
      return res.status(404).json({
        success: false,
        message: "Vet not found",
      });
    }

    // Only the vet owner or admin can update
    if (vet.user.toString() !== req.user._id.toString() && req.user.role !== "ADMIN") {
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

    // If operating hours provided, rebuild
    if (req.body.openTime || req.body.closeTime) {
      req.body.operatingHours = {
        openTime: req.body.openTime || vet.operatingHours.openTime,
        closeTime: req.body.closeTime || vet.operatingHours.closeTime,
      };
    }

    vet = await Vet.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.json({
      success: true,
      message: "Vet profile updated",
      data: { vet },
    });
  } catch (error) {
    next(error);
  }
};

// ─── DELETE /api/v1/vets/:id ────────────────────────────────────────────────
exports.deleteVet = async (req, res, next) => {
  try {
    const vet = await Vet.findById(req.params.id);

    if (!vet) {
      return res.status(404).json({
        success: false,
        message: "Vet not found",
      });
    }

    await Vet.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Vet profile deleted",
    });
  } catch (error) {
    next(error);
  }
};
