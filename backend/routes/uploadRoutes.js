const router = require("express").Router();
const multer = require("multer");
const {
  uploadImage,
  uploadDocument,
} = require("../controllers/uploadController");
const protect = require("../middleware/auth");

// Multer config: memory storage (no disk writes, buffer goes to Supabase)
const storage = multer.memoryStorage();

const imageUpload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB max
  fileFilter: (req, file, cb) => {
    const allowed = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only JPEG, PNG, WebP, and GIF images are allowed"), false);
    }
  },
});

const docUpload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB max
  fileFilter: (req, file, cb) => {
    const allowed = [
      "image/jpeg", "image/png", "image/webp",
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only images, PDF, and Word documents are allowed"), false);
    }
  },
});

// All upload routes are protected
router.post("/image", protect, imageUpload.single("file"), uploadImage);
router.post("/document", protect, docUpload.single("file"), uploadDocument);

module.exports = router;
