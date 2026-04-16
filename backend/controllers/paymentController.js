const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
const Order = require("../models/Order");

// ─── POST /api/v1/payments/create-intent ────────────────────────────────────
exports.createPaymentIntent = async (req, res, next) => {
  try {
    const { orderId } = req.body;

    if (!orderId) {
      return res.status(400).json({
        success: false,
        message: "Order ID is required",
      });
    }

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    // Ensure user owns this order
    if (order.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to pay for this order",
      });
    }

    if (order.paymentStatus === "PAID") {
      return res.status(400).json({
        success: false,
        message: "Order is already paid",
      });
    }

    // Create Stripe PaymentIntent (amount in smallest currency unit: paisa for INR)
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(order.totalAmount * 100),
      currency: "inr",
      metadata: {
        orderId: order._id.toString(),
        userId: order.user.toString(),
      },
    });

    // Store paymentIntentId on the order
    order.paymentIntentId = paymentIntent.id;
    await order.save();

    res.json({
      success: true,
      data: {
        clientSecret: paymentIntent.client_secret,
        paymentIntentId: paymentIntent.id,
        amount: order.totalAmount,
      },
    });
  } catch (error) {
    next(error);
  }
};

// ─── POST /api/v1/payments/webhook ──────────────────────────────────────────
// This endpoint uses express.raw() — mounted before express.json() in server.js
exports.handleWebhook = async (req, res) => {
  const sig = req.headers["stripe-signature"];
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error("❌ Webhook signature verification failed:", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  switch (event.type) {
    case "payment_intent.succeeded": {
      const paymentIntent = event.data.object;
      console.log(`✅ PaymentIntent succeeded: ${paymentIntent.id}`);

      // Find order by paymentIntentId and update
      const order = await Order.findOne({
        paymentIntentId: paymentIntent.id,
      });

      if (order) {
        order.paymentStatus = "PAID";
        order.orderStatus = "CONFIRMED";
        order.statusHistory.push({
          status: "CONFIRMED",
          timestamp: new Date(),
          note: "Payment confirmed via Stripe",
        });
        await order.save();
        console.log(`📦 Order ${order._id} marked as PAID`);
      }
      break;
    }

    case "payment_intent.payment_failed": {
      const paymentIntent = event.data.object;
      console.log(`❌ PaymentIntent failed: ${paymentIntent.id}`);

      const order = await Order.findOne({
        paymentIntentId: paymentIntent.id,
      });

      if (order) {
        order.paymentStatus = "FAILED";
        await order.save();
      }
      break;
    }

    default:
      console.log(`ℹ️ Unhandled event type: ${event.type}`);
  }

  // Acknowledge receipt
  res.json({ received: true });
};
