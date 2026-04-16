const router = require("express").Router();
const {
  createCase,
  getAllCases,
  getCaseById,
  updateStatus,
  getNearbyCases,
  assignCase,
  getMyCases,
} = require("../controllers/rescueController");
const protect = require("../middleware/auth");
const authorize = require("../middleware/roleCheck");

// Public routes
router.get("/", getAllCases);
router.get("/nearby", getNearbyCases);

// Protected routes (specific paths before parameterized)
router.post("/", protect, createCase);
router.get("/user/my", protect, getMyCases);

// Public (parameterized — must be after specific paths)
router.get("/:id", getCaseById);

// Protected (parameterized)
router.put("/:id/status", protect, authorize("VET", "NGO", "RESCUER", "ADMIN"), updateStatus);
router.put("/:id/assign", protect, authorize("ADMIN", "NGO"), assignCase);

module.exports = router;
