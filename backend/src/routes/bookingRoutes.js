const express = require("express");
const { body } = require("express-validator");
const { createBooking, getMyBookings } = require("../controllers/bookingController");
const { protect } = require("../middleware/authMiddleware");
const validateRequest = require("../middleware/validateRequest");

const router = express.Router();

router.get("/my", protect, getMyBookings);

router.post(
  "/",
  protect,
  [
    body("title")
      .trim()
      .notEmpty()
      .withMessage("Booking title is required")
      .isLength({ max: 120 })
      .withMessage("Booking title cannot exceed 120 characters"),
    body("status")
      .optional()
      .isIn(["pending", "confirmed", "cancelled"])
      .withMessage("Status must be one of: pending, confirmed, cancelled"),
    body("scheduledAt")
      .optional()
      .isISO8601()
      .withMessage("scheduledAt must be a valid ISO date")
  ],
  validateRequest,
  createBooking
);

module.exports = router;
