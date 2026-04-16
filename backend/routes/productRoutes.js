const router = require("express").Router();
const {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getMyProducts,
} = require("../controllers/productController");
const protect = require("../middleware/auth");
const authorize = require("../middleware/roleCheck");

// Protected routes (specific paths before parameterized)
router.get("/seller/me", protect, authorize("SELLER", "ADMIN"), getMyProducts);
router.post("/", protect, authorize("SELLER", "ADMIN"), createProduct);

// Public routes
router.get("/", getAllProducts);
router.get("/:id", getProductById);

// Protected routes
router.put("/:id", protect, authorize("SELLER", "ADMIN"), updateProduct);
router.delete("/:id", protect, authorize("SELLER", "ADMIN"), deleteProduct);

module.exports = router;
