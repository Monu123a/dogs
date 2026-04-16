const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
      maxlength: 200,
    },
    description: {
      type: String,
      maxlength: 2000,
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: 0,
    },
    originalPrice: {
      type: Number,
      min: 0,
    },
    category: {
      type: String,
      enum: ["DOGS", "PET_ESSENTIALS"],
      required: true,
    },
    subCategory: {
      type: String,
      default: "",
      // For DOGS: breed info. For PET_ESSENTIALS: Food, Toys, Accessories, Grooming, Beds, Tech, Treats
    },
    images: [
      {
        url: String,
        uploadedAt: { type: Date, default: Date.now },
      },
    ],
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    stock: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },
    inStock: {
      type: Boolean,
      default: true,
    },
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
    // Dog-specific fields
    breed: String,
    age: String,
    gender: {
      type: String,
      enum: ["MALE", "FEMALE", ""],
      default: "",
    },
    vaccinated: {
      type: Boolean,
      default: false,
    },
    neutered: {
      type: Boolean,
      default: false,
    },
    location: String, // City for dogs
    tags: {
      type: [String],
      default: [],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

productSchema.index({ category: 1 });
productSchema.index({ seller: 1 });
productSchema.index({ price: 1 });

module.exports = mongoose.model("Product", productSchema);
