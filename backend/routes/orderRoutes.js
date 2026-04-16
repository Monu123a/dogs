const router = require("express").Router();
const {
  createOrder,
  getMyOrders,
  getOrderById,
  updateOrderStatus,
  getAllOrders,
} = require("../controllers/orderController");
const protect = require("../middleware/auth");
const authorize = require("../middleware/roleCheck");

// All routes are protected
router.use(protect);

router.post("/", createOrder);
router.get("/my", getMyOrders);
router.get("/all", authorize("ADMIN"), getAllOrders);
router.get("/:id", getOrderById);
router.put("/:id/status", authorize("ADMIN", "SELLER"), updateOrderStatus);

module.exports = router;
