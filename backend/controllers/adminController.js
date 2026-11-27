import Booking from "../models/Booking.js";
import User from "../models/User.js";
import Service from "../models/Service.js";
import Barber from "../models/Barber.js";
import { sendAdminDirectEmail } from "../utils/emailService.js";

// @desc    Get dashboard statistics for admin
// @route   GET /api/admin/stats
// @access  Private/Admin
export const getAdminStats = async (req, res, next) => {
  try {
    const [
      totalBookings,
      pendingBookings,
      confirmedBookings,
      completedBookings,
      cancelledBookings,
      totalUsers,
      totalBarbers,
      totalServices,
      recentBookings,
    ] = await Promise.all([
      Booking.countDocuments(),
      Booking.countDocuments({ status: "pending" }),
      Booking.countDocuments({ status: "confirmed" }),
      Booking.countDocuments({ status: "completed" }),
      Booking.countDocuments({ status: "cancelled" }),
      User.countDocuments({ role: "customer" }),
      Barber.countDocuments(),
      Service.countDocuments(),
      Booking.find()
        .populate("user", "name email phone")
        .sort({ createdAt: -1 })
        .limit(5),
    ]);

    // Calculate estimated revenue from completed or active bookings
    const bookings = await Booking.find({ status: { $in: ["confirmed", "completed"] } });
    const services = await Service.find();
    const servicePriceMap = {};
    services.forEach((s) => {
      servicePriceMap[s.name] = s.price;
    });

    let totalRevenue = 0;
    bookings.forEach((b) => {
      if (servicePriceMap[b.service]) {
        totalRevenue += servicePriceMap[b.service];
      }
    });

    return res.status(200).json({
      success: true,
      stats: {
        totalBookings,
        pendingBookings,
        confirmedBookings,
        completedBookings,
        cancelledBookings,
        totalUsers,
        totalBarbers,
        totalServices,
        totalRevenue,
      },
      emailConfig: {
        service: process.env.EMAIL_SERVICE || "gmail",
        adminEmail: process.env.EMAIL_USER || "admin@barbershop.com",
        emailFrom: process.env.EMAIL_FROM || "",
        isConfigured: Boolean(process.env.EMAIL_USER && process.env.EMAIL_PASS),
      },
      recentBookings,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all registered users
// @route   GET /api/admin/users
// @access  Private/Admin
export const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find({ role: { $ne: "admin" } }).select("-password").sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Send custom email directly from Admin to a Customer
// @route   POST /api/admin/send-email
// @access  Private/Admin
export const sendEmailToCustomer = async (req, res, next) => {
  try {
    const { to, customerName, subject, message, bookingId } = req.body;

    if (!to || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: "Please provide customer email, subject, and message",
      });
    }

    let bookingDetails = null;
    if (bookingId) {
      const booking = await Booking.findById(bookingId);
      if (booking) {
        bookingDetails = {
          service: booking.service,
          barber: booking.barber,
          date: booking.date,
          time: booking.time,
          status: booking.status,
        };
      }
    }

    const adminEmail = process.env.EMAIL_USER || req.user.email;
    const adminName = req.user.name || "Barber Shop Admin";

    const emailResult = await sendAdminDirectEmail({
      to,
      customerName: customerName || "Valued Client",
      adminName,
      adminEmail,
      subject,
      message,
      bookingDetails,
    });

    if (!emailResult.success) {
      return res.status(400).json({
        success: false,
        message: emailResult.error || "Failed to send email to customer",
        details: emailResult,
      });
    }

    return res.status(200).json({
      success: true,
      message: `Email successfully sent from admin (${adminEmail}) to customer (${to})`,
      from: adminEmail,
      to,
      result: emailResult,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get current email configuration & admin sender info
// @route   GET /api/admin/email-config
// @access  Private/Admin
export const getEmailConfig = async (req, res, next) => {
  try {
    return res.status(200).json({
      success: true,
      emailConfig: {
        service: process.env.EMAIL_SERVICE || "gmail",
        adminEmail: process.env.EMAIL_USER || "admin@barbershop.com",
        emailFrom: process.env.EMAIL_FROM || "",
        isConfigured: Boolean(process.env.EMAIL_USER && process.env.EMAIL_PASS),
      },
    });
  } catch (error) {
    next(error);
  }
};
