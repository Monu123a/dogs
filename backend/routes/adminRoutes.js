const router = require("express").Router();
const {
  getAllUsers,
  updateUserRole,
  verifyEntity,
  getDashboardStats,
  getPendingVerifications,
} = require("../controllers/adminController");
const protect = require("../middleware/auth");
const authorize = require("../middleware/roleCheck");

// All admin routes are protected + ADMIN only
router.use(protect);
router.use(authorize("ADMIN"));

router.get("/users", getAllUsers);
router.put("/users/:id/role", updateUserRole);
router.put("/verify/:type/:id", verifyEntity);
router.get("/stats", getDashboardStats);
router.get("/pending", getPendingVerifications);

module.exports = router;
