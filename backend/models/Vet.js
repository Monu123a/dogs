const mongoose = require("mongoose");

const vetSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    clinicName: {
      type: String,
      required: [true, "Clinic name is required"],
      trim: true,
    },
    ownerName: {
      type: String,
      required: [true, "Owner name is required"],
      trim: true,
    },
    license: {
      type: String,
      required: [true, "License number is required"],
      unique: true,
    },
    specializations: {
      type: [String],
      default: [],
    },
    experience: {
      type: String,
      enum: ["0-2", "3-5", "6-10", "10+"],
    },
    description: {
      type: String,
      maxlength: 2000,
    },
    phone: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    city: {
      type: String,
      required: true,
    },
    pincode: {
      type: String,
      required: true,
    },
    location: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point",
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        required: true,
      },
    },
    operatingHours: {
      openTime: { type: String, default: "09:00" },
      closeTime: { type: String, default: "18:00" },
    },
    emergency24x7: {
      type: Boolean,
      default: false,
    },
    homeVisit: {
      type: Boolean,
      default: false,
    },
    verificationStatus: {
      type: String,
      enum: ["PENDING", "VERIFIED", "REJECTED"],
      default: "PENDING",
    },
    documents: [
      {
        name: String,
        url: String,   // Supabase URL
        type: String,  // license, degree, registration
        uploadedAt: { type: Date, default: Date.now },
      },
    ],
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    reviewCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// 2dsphere index for geospatial queries
vetSchema.index({ location: "2dsphere" });

module.exports = mongoose.model("Vet", vetSchema);
