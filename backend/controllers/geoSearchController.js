const Vet = require("../models/Vet");
const Ngo = require("../models/Ngo");
const ServiceProvider = require("../models/ServiceProvider");

// ─── GET /api/v1/search/nearby ──────────────────────────────────────────────
// Unified geo search across vets, NGOs, and service providers
// Query: ?lng=72.87&lat=19.07&maxDistance=5000&type=vet|ngo|service|all
exports.searchNearby = async (req, res, next) => {
  try {
    const { lng, lat, maxDistance = 10000, type = "all" } = req.query;

    if (!lng || !lat) {
      return res.status(400).json({
        success: false,
        message: "Longitude (lng) and latitude (lat) are required",
      });
    }

    const geoQuery = {
      location: {
        $near: {
          $geometry: {
            type: "Point",
            coordinates: [parseFloat(lng), parseFloat(lat)],
          },
          $maxDistance: parseInt(maxDistance),
        },
      },
      verificationStatus: "VERIFIED",
    };

    const results = {};

    // Search vets
    if (type === "all" || type === "vet") {
      results.vets = await Vet.find(geoQuery)
        .populate("user", "name email avatar")
        .limit(50);
    }

    // Search NGOs
    if (type === "all" || type === "ngo") {
      results.ngos = await Ngo.find(geoQuery)
        .populate("user", "name email avatar")
        .limit(50);
    }

    // Search service providers
    if (type === "all" || type === "service") {
      results.serviceProviders = await ServiceProvider.find(geoQuery)
        .populate("user", "name email avatar")
        .limit(50);
    }

    res.json({
      success: true,
      data: results,
      meta: {
        searchCenter: [parseFloat(lng), parseFloat(lat)],
        maxDistance: parseInt(maxDistance),
        type,
      },
    });
  } catch (error) {
    next(error);
  }
};
