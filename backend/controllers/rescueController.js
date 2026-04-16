const RescueCase = require("../models/RescueCase");

// ─── POST /api/v1/rescue ────────────────────────────────────────────────────
exports.createCase = async (req, res, next) => {
  try {
    const {
      title, description, animalType, urgency,
      longitude, latitude, address, images, contactPhone,
    } = req.body;

    const rescueCase = await RescueCase.create({
      reportedBy: req.user._id,
      title,
      description,
      animalType,
      urgency: urgency || "MEDIUM",
      location: {
        type: "Point",
        coordinates: [parseFloat(longitude), parseFloat(latitude)],
      },
      address,
      images: images || [],
      contactPhone,
      status: "REPORTED",
      statusHistory: [
        {
          status: "REPORTED",
          updatedBy: req.user._id,
          note: "Case reported",
          timestamp: new Date(),
        },
      ],
    });

    res.status(201).json({
      success: true,
      message: "Rescue case reported successfully",
      data: { rescueCase },
    });
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/v1/rescue ──────────────────────────────────────────────────────
exports.getAllCases = async (req, res, next) => {
  try {
    const { status, animalType, urgency, page = 1, limit = 20 } = req.query;

    const filter = {};
    if (status) filter.status = status;
    if (animalType) filter.animalType = animalType;
    if (urgency) filter.urgency = urgency;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [cases, total] = await Promise.all([
      RescueCase.find(filter)
        .populate("reportedBy", "name email avatar")
        .populate("assignedTo", "name email")
        .populate("assignedVet", "clinicName ownerName")
        .populate("assignedNgo", "orgName")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      RescueCase.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: {
        cases,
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

// ─── GET /api/v1/rescue/:id ─────────────────────────────────────────────────
exports.getCaseById = async (req, res, next) => {
  try {
    const rescueCase = await RescueCase.findById(req.params.id)
      .populate("reportedBy", "name email avatar phone")
      .populate("assignedTo", "name email role")
      .populate("assignedVet", "clinicName ownerName phone email")
      .populate("assignedNgo", "orgName founderName phone email")
      .populate("statusHistory.updatedBy", "name role");

    if (!rescueCase) {
      return res.status(404).json({
        success: false,
        message: "Rescue case not found",
      });
    }

    res.json({
      success: true,
      data: { rescueCase },
    });
  } catch (error) {
    next(error);
  }
};

// ─── PUT /api/v1/rescue/:id/status ──────────────────────────────────────────
exports.updateStatus = async (req, res, next) => {
  try {
    const { status, note } = req.body;

    const validStatuses = ["REPORTED", "IN_PROGRESS", "TREATED", "SHELTERED", "ADOPTED"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Must be one of: ${validStatuses.join(", ")}`,
      });
    }

    const rescueCase = await RescueCase.findById(req.params.id);

    if (!rescueCase) {
      return res.status(404).json({
        success: false,
        message: "Rescue case not found",
      });
    }

    // Update status
    rescueCase.status = status;
    rescueCase.statusHistory.push({
      status,
      updatedBy: req.user._id,
      note: note || `Status updated to ${status}`,
      timestamp: new Date(),
    });

    await rescueCase.save();

    res.json({
      success: true,
      message: `Case status updated to ${status}`,
      data: { rescueCase },
    });
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/v1/rescue/nearby ──────────────────────────────────────────────
exports.getNearbyCases = async (req, res, next) => {
  try {
    const { lng, lat, maxDistance = 10000, status } = req.query;

    if (!lng || !lat) {
      return res.status(400).json({
        success: false,
        message: "Longitude (lng) and latitude (lat) are required",
      });
    }

    const filter = {
      location: {
        $near: {
          $geometry: {
            type: "Point",
            coordinates: [parseFloat(lng), parseFloat(lat)],
          },
          $maxDistance: parseInt(maxDistance),
        },
      },
    };

    if (status) filter.status = status;

    const cases = await RescueCase.find(filter)
      .populate("reportedBy", "name avatar")
      .limit(50);

    res.json({
      success: true,
      data: { cases, count: cases.length },
    });
  } catch (error) {
    next(error);
  }
};

// ─── PUT /api/v1/rescue/:id/assign ──────────────────────────────────────────
exports.assignCase = async (req, res, next) => {
  try {
    const { assignedTo, assignedVet, assignedNgo } = req.body;

    const rescueCase = await RescueCase.findById(req.params.id);

    if (!rescueCase) {
      return res.status(404).json({
        success: false,
        message: "Rescue case not found",
      });
    }

    if (assignedTo) rescueCase.assignedTo = assignedTo;
    if (assignedVet) rescueCase.assignedVet = assignedVet;
    if (assignedNgo) rescueCase.assignedNgo = assignedNgo;

    // Auto-update status to IN_PROGRESS if still REPORTED
    if (rescueCase.status === "REPORTED") {
      rescueCase.status = "IN_PROGRESS";
      rescueCase.statusHistory.push({
        status: "IN_PROGRESS",
        updatedBy: req.user._id,
        note: "Case assigned and moved to in-progress",
        timestamp: new Date(),
      });
    }

    await rescueCase.save();

    res.json({
      success: true,
      message: "Case assigned successfully",
      data: { rescueCase },
    });
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/v1/rescue/my ──────────────────────────────────────────────────
exports.getMyCases = async (req, res, next) => {
  try {
    const cases = await RescueCase.find({ reportedBy: req.user._id })
      .populate("assignedVet", "clinicName ownerName")
      .populate("assignedNgo", "orgName")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: { cases, count: cases.length },
    });
  } catch (error) {
    next(error);
  }
};
