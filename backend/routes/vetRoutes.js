const router = require("express").Router();
const {
  registerVet,
  getAllVets,
  getVetById,
  updateVet,
  deleteVet,
} = require("../controllers/vetController");
const protect = require("../middleware/auth");
const authorize = require("../middleware/roleCheck");

// Public routes
router.get("/", getAllVets);
router.get("/:id", getVetById);

// Protected routes
router.post("/", protect, authorize("VET", "ADMIN"), registerVet);
router.put("/:id", protect, authorize("VET", "ADMIN"), updateVet);
router.delete("/:id", protect, authorize("ADMIN"), deleteVet);

module.exports = router;
