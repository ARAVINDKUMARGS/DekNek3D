const Booking = require("../models/Booking");
const asyncHandler = require("../utils/asyncHandler");

const createBooking = asyncHandler(async (req, res) => {
  const { title, status, scheduledAt } = req.body;

  const booking = await Booking.create({
    user: req.user._id,
    title,
    status,
    scheduledAt
  });

  res.status(201).json({
    message: "Booking created successfully",
    booking
  });
});

const getMyBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({ user: req.user._id }).sort({ createdAt: -1 });

  res.status(200).json({
    count: bookings.length,
    bookings
  });
});

module.exports = { createBooking, getMyBookings };
