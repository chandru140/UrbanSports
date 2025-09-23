import adjustTime from "../../utils/adjustTime.js";
import razorpay from "../../config/razorpay.js";
import crypto from "crypto";
import Booking from "../../models/booking.model.js";
import TimeSlot from "../../models/timeSlot.model.js";
import generateQRCode from "../../utils/generateQRCode.js";
import Turf from "../../models/turf.model.js";
import generateEmail, { generateHTMLContent } from "../../utils/generateEmail.js";
import User from "../../models/user.model.js";
import { format, parseISO, isValid } from "date-fns";
import mongoose from "mongoose";

/**
 * Create Razorpay Order
 */
export const createOrder = async (req, res) => {
  try {
    const userId = req.user?.user;
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized: No user in token" });
    }

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ success: false, message: "Invalid user ID" });
    }

    const { totalPrice } = req.body;
    if (!totalPrice || isNaN(totalPrice) || totalPrice <= 0) {
      return res.status(400).json({ success: false, message: "Invalid or missing totalPrice" });
    }

    const user = await User.findById(userId).select("name email");
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const options = {
      amount: Math.round(totalPrice * 100), // convert to paise
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    };

    let order;
    try {
      order = await razorpay.orders.create(options);
    } catch (err) {
      console.error("❌ Razorpay order creation failed:", err);
      return res.status(502).json({ success: false, message: "Payment gateway error" });
    }

    return res.status(200).json({ success: true, order, user });
  } catch (error) {
    console.error("❌ Error in createOrder:", error);
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
};

/**
 * Verify Razorpay Payment and Create Booking
 */
export const verifyPayment = async (req, res) => {
  try {
    const userId = req.user?.user;
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized: No user in token" });
    }

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ success: false, message: "Invalid user ID" });
    }

    const {
      id: turfId,
      startTime,
      endTime,
      selectedTurfDate,
      totalPrice,
      paymentId,
      orderId,
      razorpay_signature,
    } = req.body;

    if (!turfId || !startTime || !endTime || !selectedTurfDate || !paymentId || !orderId || !razorpay_signature) {
      return res.status(400).json({ success: false, message: "Missing required fields" });
    }

    if (!mongoose.Types.ObjectId.isValid(turfId)) {
      return res.status(400).json({ success: false, message: "Invalid turf ID" });
    }

    // Parse dates
    const parsedStart = parseISO(startTime);
    const parsedEnd = parseISO(endTime);
    const parsedDate = parseISO(selectedTurfDate);

    if (!isValid(parsedStart) || !isValid(parsedEnd) || !isValid(parsedDate)) {
      return res.status(400).json({ success: false, message: "Invalid date/time format" });
    }

    const formattedStartTime = format(parsedStart, "hh:mm a");
    const formattedEndTime = format(parsedEnd, "hh:mm a");
    const formattedDate = format(parsedDate, "d MMM yyyy");

    // Verify Razorpay signature
    const hmac = crypto.createHmac("sha256", process.env.RAZORPAY_KEY_SECRET);
    hmac.update(`${orderId}|${paymentId}`);
    const generatedSignature = hmac.digest("hex");

    if (generatedSignature !== razorpay_signature) {
      console.warn("❌ Payment verification failed for user:", userId);
      return res.status(400).json({ success: false, message: "Payment verification failed" });
    }

    // Fetch user + turf
    const [user, turf] = await Promise.all([
      User.findById(userId),
      Turf.findById(turfId),
    ]);

    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    if (!turf) return res.status(404).json({ success: false, message: "Turf not found" });

    // Generate QR code
    const QRcode = await generateQRCode(
      totalPrice,
      formattedStartTime,
      formattedEndTime,
      formattedDate,
      turf.name,
      turf.location
    );

    // Adjust time for DB storage
    const adjustedStartTime = adjustTime(startTime, selectedTurfDate);
    const adjustedEndTime = adjustTime(endTime, selectedTurfDate);

    // Create timeSlot + booking
    let timeSlot, booking;
    try {
      timeSlot = await TimeSlot.create({
        turf: turfId,
        startTime: adjustedStartTime,
        endTime: adjustedEndTime,
      });

      booking = await Booking.create({
        user: userId,
        turf: turfId,
        timeSlot: timeSlot._id,
        totalPrice,
        qrCode: QRcode,
        payment: { orderId, paymentId },
      });
    } catch (err) {
      console.error("❌ Booking creation failed:", err);
      return res.status(500).json({ success: false, message: "Failed to create booking" });
    }

    // Link booking to user
    await User.findByIdAndUpdate(userId, { $push: { bookings: booking._id } });

    // Send confirmation email
    try {
      const htmlContent = generateHTMLContent(
        turf.name,
        turf.location,
        formattedDate,
        formattedStartTime,
        formattedEndTime,
        totalPrice,
        QRcode
      );
      await generateEmail(user.email, "Booking Confirmation", htmlContent);
      console.log("Email send succesfully")
    } catch (err) {
      console.error("⚠️ Email sending failed:", err);
      // Not critical → booking is still successful
    }

    return res.status(200).json({
      success: true,
      message: "Booking successful! Check your email for receipt.",
      bookingId: booking._id,
    });
  } catch (error) {
    console.error("❌ Error in verifyPayment:", error);
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
};

/**
 * Get All Bookings for Logged-in User
 */
export const getBookings = async (req, res) => {
  try {
    const userId = req.user?.user;
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized: No user in token" });
    }

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ success: false, message: "Invalid user ID" });
    }

    const bookings = await Booking.find({ user: userId })
      .sort({ createdAt: -1 })
      .select("qrCode totalPrice createdAt")
      .populate("timeSlot", "startTime endTime")
      .populate("turf", "name location");

    return res.status(200).json({ success: true, bookings });
  } catch (error) {
    console.error("❌ Error fetching bookings:", error);
    return res.status(500).json({ success: false, message: "Failed to fetch bookings" });
  }
};
