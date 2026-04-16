const router = require("express").Router();
const express = require("express");
const {
  createPaymentIntent,
  handleWebhook,
} = require("../controllers/paymentController");
const protect = require("../middleware/auth");

// Webhook route — uses raw body for Stripe signature verification
// This must NOT go through express.json() middleware
router.post(
  "/webhook",
  express.raw({ type: "application/json" }),
  handleWebhook
);

// Protected route — requires authenticated user
router.post("/create-intent", protect, createPaymentIntent);

module.exports = router;
