const supabase = require("../config/supabase");

// Helper: generate a unique filename
const generateFileName = (originalName) => {
  const ext = originalName.split(".").pop();
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 8);
  return `${timestamp}-${random}.${ext}`;
};

// ─── POST /api/v1/upload/image ──────────────────────────────────────────────
exports.uploadImage = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file provided",
      });
    }

    const bucket = process.env.SUPABASE_BUCKET || "pawrescue-uploads";
    const fileName = `images/${generateFileName(req.file.originalname)}`;

    // Upload to Supabase Storage
    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(fileName, req.file.buffer, {
        contentType: req.file.mimetype,
        cacheControl: "3600",
        upsert: false,
      });

    if (error) {
      console.error("Supabase upload error:", error);
      return res.status(500).json({
        success: false,
        message: "Failed to upload image",
        error: error.message,
      });
    }

    // Get public URL
    const { data: urlData } = supabase.storage
      .from(bucket)
      .getPublicUrl(fileName);

    res.json({
      success: true,
      message: "Image uploaded successfully",
      data: {
        url: urlData.publicUrl,
        path: fileName,
        originalName: req.file.originalname,
        size: req.file.size,
        mimetype: req.file.mimetype,
      },
    });
  } catch (error) {
    next(error);
  }
};

// ─── POST /api/v1/upload/document ───────────────────────────────────────────
exports.uploadDocument = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file provided",
      });
    }

    const { docType } = req.body; // license, degree, registration_cert, pan_card, etc.

    const bucket = process.env.SUPABASE_BUCKET || "pawrescue-uploads";
    const fileName = `documents/${req.user._id}/${docType || "general"}/${generateFileName(req.file.originalname)}`;

    // Upload to Supabase Storage
    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(fileName, req.file.buffer, {
        contentType: req.file.mimetype,
        cacheControl: "3600",
        upsert: false,
      });

    if (error) {
      console.error("Supabase upload error:", error);
      return res.status(500).json({
        success: false,
        message: "Failed to upload document",
        error: error.message,
      });
    }

    // Get public URL
    const { data: urlData } = supabase.storage
      .from(bucket)
      .getPublicUrl(fileName);

    res.json({
      success: true,
      message: "Document uploaded successfully",
      data: {
        url: urlData.publicUrl,
        path: fileName,
        docType: docType || "general",
        originalName: req.file.originalname,
        size: req.file.size,
        mimetype: req.file.mimetype,
      },
    });
  } catch (error) {
    next(error);
  }
};
