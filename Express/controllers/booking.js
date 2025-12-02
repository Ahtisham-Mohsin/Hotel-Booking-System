import bookingModel from "../models/booking.js";
import roomModel from "../models/room.js";
import sendEmail from "../utils/sendemail.js";

// 📦 Create a new booking
let postbooking = async (req, res) => {
  try {
    if (req.user.role !== "user") {
      return res.status(403).json({ message: "Only users can create bookings", success: false });
    }

    const {
      guestname,
      guestemail,
      guestnum,
      guestrequest,
      checkin,
      checkout,
      totalamount,
      roomid,
      hotelid
    } = req.body;

    if (!guestname || !guestemail || !guestnum || !checkin || !checkout || !totalamount || !roomid || !hotelid) {
      return res.status(400).json({ message: "All required fields must be filled", success: false });
    }

    // ✅ Email & phone validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(guestemail)) {
      return res.status(400).json({ message: "Invalid email format", success: false });
    }

    const phoneRegex = /^[0-9]{10,15}$/;
    if (!phoneRegex.test(guestnum)) {
      return res.status(400).json({ message: "Invalid phone number (10-15 digits)", success: false });
    }

    // ✅ Date validation
    const checkinDate = new Date(checkin);
    const checkoutDate = new Date(checkout);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (checkinDate < today) {
      return res.status(400).json({ message: "Check-in date cannot be in the past", success: false });
    }

    if (checkoutDate <= checkinDate) {
      return res.status(400).json({ message: "Check-out date must be after check-in date", success: false });
    }

    // ✅ Check room availability
    const room = await roomModel.findById(roomid);
    if (!room) {
      return res.status(404).json({ message: "Room not found", success: false });
    }

    if (room.freeRooms <= 0) {
      return res.status(400).json({ message: "No rooms available", success: false });
    }

    // ✅ Check if room belongs to the correct hotel
    if (room.hotelId.toString() !== hotelid) {
      return res.status(400).json({ message: "Room does not belong to this hotel", success: false });
    }

    // ✅ Create booking
    const newbooking = new bookingModel({
      guestname,
      guestemail,
      guestnum,
      guestrequest,
      checkin: checkinDate,
      checkout: checkoutDate,
      totalamount,
      bookingstatus: "Pending",
      roomid,
      userid: req.user._id,
      hotelid,
    });

    await newbooking.save();

    // ✅ Decrease room availability
    room.freeRooms -= 1;
    await room.save();

    // ✅ Send confirmation email
    await sendEmail(
      guestemail,
      "Booking Confirmed",
      `Hi ${guestname},\n\nThank you for booking a room in our hotel!\n\nBooking Details:\n- Check-in: ${checkinDate.toDateString()}\n- Check-out: ${checkoutDate.toDateString()}\n- Total Amount: ${totalamount}\n- Status: Pending\n\nBest Regards,\nHotel Management Team`
    );

    return res.status(201).json({ message: "Booking created successfully", success: true, newbooking });

  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error", success: false, error: error.message });
  }
};

let getbookings = async (req, res) => {
  try {
    res.set('Cache-Control', 'no-store');

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    let filter = {};

    // Role-based filtering
    if (req.user.role === "admin") {
      filter = {};
    } else if (req.user.role === "receptionist") {
      const hotelId = req.user.hotel._id ? req.user.hotel._id : req.user.hotel;
      filter = { hotelid: hotelId.toString() };
    } else if (req.user.role === "user") {
      filter = { userid: req.user._id.toString() };
    }

    // ✅ FIX: Use correct field names from your schemas
    const bookings = await bookingModel
      .find(filter)
      .sort({ checkin: -1 })
      .skip(skip)
      .limit(limit)
      .populate("roomid", "roomNo roomType price capacity") // ✅ Correct fields
      .populate("userid", "name email")
      .populate("hotelid", "hotelname address phoneno"); // ✅ Correct fields

    const totalBookings = await bookingModel.countDocuments(filter);
    const totalPages = Math.ceil(totalBookings / limit);

    return res.status(200).json({
      message: "Bookings fetched successfully",
      success: true,
      page,
      totalPages,
      totalBookings,
      bookings
    });

  } catch (error) {
    console.error("Error fetching bookings:", error);
    return res.status(500).json({
      message: "Internal Server Error",
      success: false,
      error: error.message
    });
  }
};

// ✅ OPTIMIZED: Get booking by ID
let getbookingbyid = async (req, res) => {
  try {
    const bookingid = req.params.id;
    
    // ✅ Use correct field names
    const booking = await bookingModel
      .findById(bookingid)
      .populate("roomid", "roomNo roomType price capacity")
      .populate("userid", "name email")
      .populate("hotelid", "hotelname address phoneno cityId");

    if (!booking) {
      return res.status(404).json({ message: "Booking not found", success: false });
    }

    // Access control checks
    if (req.user.role === "user" && booking.userid._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Access denied", success: false });
    }

    if (req.user.role === "receptionist") {
      const userHotelId = req.user.hotel._id ? req.user.hotel._id : req.user.hotel;
      if (booking.hotelid._id.toString() !== userHotelId.toString()) {
        return res.status(403).json({ message: "Access denied", success: false });
      }
    }

    return res.status(200).json({ 
      message: "Booking fetched successfully", 
      success: true, 
      booking 
    });

  } catch (error) {
    console.error("Error fetching booking:", error);
    return res.status(500).json({ 
      message: "Internal Server Error", 
      success: false, 
      error: error.message 
    });
  }
};

// Update booking (admin/receptionist)
let updatebooking = async (req, res) => {
  try {
    const bookingId = req.params.id;
    const updatedData = req.body;

    const booking = await bookingModel.findById(bookingId);
    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
        success: false,
      });
    }

    const { role, _id: userId, hotel: userHotel } = req.user;

    // ==========================
    // USER ROLE: Can only cancel their own booking
    // ==========================
    if (role === "user") {
      // Ownership check
      if (booking.userid.toString() !== userId.toString()) {
        return res.status(403).json({
          message: "You can only cancel your own bookings",
          success: false,
        });
      }

      // Only allow cancellation
      if (updatedData.bookingstatus !== "Cancelled") {
        return res.status(403).json({
          message: "Users can only cancel bookings",
          success: false,
        });
      }

      // Prevent modifying other fields
      const allowedKeys = ["bookingstatus"];
      const invalidKeys = Object.keys(updatedData).filter(
        (key) => !allowedKeys.includes(key)
      );
      if (invalidKeys.length > 0) {
        return res.status(403).json({
          message: "Users can only change booking status to Cancelled",
          success: false,
        });
      }

      // Prevent double cancellation
      if (booking.bookingstatus === "Cancelled") {
        return res.status(400).json({
          message: "This booking is already cancelled",
          success: false,
        });
      }
    }

    // ==========================
    // RECEPTIONIST ROLE: Can only manage bookings from their hotel
    // ==========================
    if (role === "receptionist") {
      const userHotelId = userHotel._id ? userHotel._id : userHotel;
      if (booking.hotelid.toString() !== userHotelId.toString()) {
        return res.status(403).json({
          message: "You can only manage bookings from your hotel",
          success: false,
        });
      }
    }

    // ==========================
    // HANDLE ROOM AVAILABILITY
    // ==========================
    if (
      updatedData.bookingstatus &&
      updatedData.bookingstatus !== booking.bookingstatus
    ) {
      const room = await roomModel.findById(booking.roomid);
      if (!room) {
        return res.status(404).json({
          message: "Associated room not found",
          success: false,
        });
      }

      // Restore room if booking is cancelled
      if (
        updatedData.bookingstatus === "Cancelled" &&
        booking.bookingstatus !== "Cancelled"
      ) {
        room.freeRooms += 1;
        await room.save();
      }

      // Note: Confirmation decrease handled at creation
    }

    // ==========================
    // UPDATE BOOKING
    // ==========================
    const updatedBooking = await bookingModel
      .findByIdAndUpdate(bookingId, updatedData, { new: true })
      .populate("roomid", "roomNo roomType price")
      .populate("hotelid", "hotelname address");

    // ==========================
    // SEND STATUS UPDATE EMAIL
    // ==========================
    const emailSubject =
      updatedData.bookingstatus === "Cancelled"
        ? "Booking Cancelled"
        : "Booking Status Updated";

    const emailBody = `Hi ${updatedBooking.guestname},

Your booking status has been updated to: ${updatedBooking.bookingstatus}

Booking Details:
- Hotel: ${updatedBooking.hotelid?.hotelname || "N/A"}
- Room: ${updatedBooking.roomid?.roomNo || "N/A"}
- Check-in: ${new Date(updatedBooking.checkin).toDateString()}
- Check-out: ${new Date(updatedBooking.checkout).toDateString()}
- Total Amount: Rs ${updatedBooking.totalamount}

Best Regards,
Hotel Management Team`;

    await sendEmail(updatedBooking.guestemail, emailSubject, emailBody);

    return res.status(200).json({
      message: "Booking updated successfully",
      success: true,
      booking: updatedBooking,
    });
  } catch (error) {
    console.error("Error updating booking:", error);
    return res.status(500).json({
      message: "Internal Server Error",
      success: false,
      error: error.message,
    });
  }
};

// Delete booking (admin only)
let deletebooking = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Only admin can delete bookings", success: false });
    }

    const bookingid = req.params.id;
    const deletedbooking = await bookingModel.findById(bookingid);

    if (!deletedbooking) {
      return res.status(404).json({ message: "Booking not found", success: false });
    }

    // Restore room if booking wasn't cancelled
    if (deletedbooking.bookingstatus !== "Cancelled") {
      const room = await roomModel.findById(deletedbooking.roomid);
      if (room) {
        room.freeRooms += 1;
        await room.save();
      }
    }

    await bookingModel.findByIdAndDelete(bookingid);

    return res.status(200).json({ message: "Booking deleted successfully", success: true, deletedbooking });

  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error", success: false, error: error.message });
  }
};

export {
  postbooking,
  getbookings,
  getbookingbyid,
  updatebooking,
  deletebooking
};
