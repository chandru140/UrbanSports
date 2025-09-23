import Booking from "../../models/booking.model.js";
import Turf from "../../models/turf.model.js";

// Get all bookings across all turfs (Admin function)
export const getAllBookings = async (req, res) => {
  try {
    // Optional query parameters for filtering
    const { 
      page = 1, 
      limit = 50, 
      status, 
      startDate, 
      endDate,
      turfId,
      userId 
    } = req.query;

    // Build match conditions
    const matchConditions = {};
    
    if (status) {
      matchConditions.status = status;
    }
    
    if (startDate || endDate) {
      matchConditions.createdAt = {};
      if (startDate) matchConditions.createdAt.$gte = new Date(startDate);
      if (endDate) matchConditions.createdAt.$lte = new Date(endDate);
    }
    
    if (turfId) {
      matchConditions.turf = turfId;
    }
    
    if (userId) {
      matchConditions.user = userId;
    }

    const bookings = await Booking.aggregate([
      {
        $match: matchConditions
      },
      {
        $lookup: {
          from: "users",
          localField: "user",
          foreignField: "_id",
          as: "user",
        },
      },
      {
        $lookup: {
          from: "turfs",
          localField: "turf",
          foreignField: "_id",
          as: "turf",
        },
      },
      {
        $lookup: {
          from: "timeslots",
          localField: "timeSlot",
          foreignField: "_id",
          as: "timeSlot",
        },
      },
      { $unwind: "$user" },
      { $unwind: "$turf" },
      { $unwind: "$timeSlot" },
      {
        $project: {
          _id: 1,
          bookingId: "$_id",
          
          // User Information
          user: {
            id: "$user._id",
            name: "$user.name",
            email: "$user.email",
            phone: "$user.phone"
          },
          
          // Turf Information
          turf: {
            id: "$turf._id",
            name: "$turf.name",
            location: "$turf.location",
            sportTypes: "$turf.sportTypes",
            pricePerHour: "$turf.pricePerHour"
          },
          
          // Owner Information removed since lookup is commented out
          
          // Booking Details
          totalPrice: 1,
          status: 1,
          paymentStatus: 1,
          bookingDate: "$createdAt",
          updatedAt: 1,
          
          // Time Slot Information
          timeSlot: {
            date: "$timeSlot.date",
            startTime: "$timeSlot.startTime",
            endTime: "$timeSlot.endTime",
            formattedStartTime: "$timeSlot.formattedStartTime",
            formattedEndTime: "$timeSlot.formattedEndTime",
            duration: {
              $divide: [
                { $subtract: ["$timeSlot.endTime", "$timeSlot.startTime"] },
                1000 * 60 * 60, // Convert milliseconds to hours
              ],
            }
          },
          
          // Additional fields if they exist in your model
          qrCode: 1,
          notes: 1,
          cancellationReason: 1
        },
      },
      { $sort: { bookingDate: -1 } },
      { $skip: (page - 1) * parseInt(limit) },
      { $limit: parseInt(limit) }
    ]);

    // Get total count for pagination
    const totalBookings = await Booking.countDocuments(matchConditions);
    const totalPages = Math.ceil(totalBookings / limit);

    console.log(`Found ${bookings.length} bookings out of ${totalBookings} total`);

    if (bookings.length === 0) {
      return res.status(200).json({
        success: true,
        message: "No bookings found",
        data: {
          bookings: [],
          pagination: {
            currentPage: parseInt(page),
            totalPages: 0,
            totalBookings: 0,
            hasNextPage: false,
            hasPrevPage: false
          }
        }
      });
    }

    return res.status(200).json({
      success: true,
      message: "Bookings retrieved successfully",
      data: {
        bookings,
        pagination: {
          currentPage: parseInt(page),
          totalPages,
          totalBookings,
          hasNextPage: page < totalPages,
          hasPrevPage: page > 1,
          limit: parseInt(limit)
        }
      }
    });

  } catch (error) {
    console.error("Error in getAllBookings:", error);
    res.status(500).json({ 
      success: false,
      message: "Error fetching all bookings", 
      error: error.message 
    });
  }
};