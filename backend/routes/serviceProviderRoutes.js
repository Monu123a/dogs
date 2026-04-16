const router = require("express").Router();
const {
  registerProvider,
  getAllProviders,
  getProviderById,
  updateProvider,
  deleteProvider,
} = require("../controllers/serviceProviderController");
const protect = require("../middleware/auth");
const authorize = require("../middleware/roleCheck");

// Public routes
router.get("/", getAllProviders);
router.get("/:id", getProviderById);

// Protected routes
router.post("/", protect, authorize("SERVICE_PROVIDER", "ADMIN"), registerProvider);
router.put("/:id", protect, authorize("SERVICE_PROVIDER", "ADMIN"), updateProvider);
router.delete("/:id", protect, authorize("ADMIN"), deleteProvider);

module.exports = router;
