const router = require("express").Router();
const {
  registerNgo,
  getAllNgos,
  getNgoById,
  updateNgo,
  deleteNgo,
} = require("../controllers/ngoController");
const protect = require("../middleware/auth");
const authorize = require("../middleware/roleCheck");

// Public routes
router.get("/", getAllNgos);
router.get("/:id", getNgoById);

// Protected routes
router.post("/", protect, authorize("NGO", "ADMIN"), registerNgo);
router.put("/:id", protect, authorize("NGO", "ADMIN"), updateNgo);
router.delete("/:id", protect, authorize("ADMIN"), deleteNgo);

module.exports = router;
