const mongoose = require("mongoose");

const rescueCaseSchema = new mongoose.Schema(
  {
    reportedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: 200,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      maxlength: 2000,
    },
    animalType: {
      type: String,
      enum: ["DOG", "CAT", "BIRD", "COW", "OTHER"],
      required: true,
    },
    urgency: {
      type: String,
      enum: ["LOW", "MEDIUM", "HIGH", "CRITICAL"],
      default: "MEDIUM",
    },
    location: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point",
      },
      coordinates: {
        type: [Number],
        required: true,
      },
    },
    address: {
      type: String,
      required: true,
    },
    images: [
      {
        url: String,
        uploadedAt: { type: Date, default: Date.now },
      },
    ],
    status: {
      type: String,
      enum: ["REPORTED", "IN_PROGRESS", "TREATED", "SHELTERED", "ADOPTED"],
      default: "REPORTED",
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    assignedVet: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vet",
      default: null,
    },
    assignedNgo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Ngo",
      default: null,
    },
    statusHistory: [
      {
        status: {
          type: String,
          enum: ["REPORTED", "IN_PROGRESS", "TREATED", "SHELTERED", "ADOPTED"],
        },
        updatedBy: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        note: String,
        timestamp: { type: Date, default: Date.now },
      },
    ],
    contactPhone: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

rescueCaseSchema.index({ location: "2dsphere" });
rescueCaseSchema.index({ status: 1 });
rescueCaseSchema.index({ reportedBy: 1 });

module.exports = mongoose.model("RescueCase", rescueCaseSchema);
