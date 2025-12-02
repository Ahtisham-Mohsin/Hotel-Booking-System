import hotelModel from "../models/hotel.js";


// 🏨 1. Add a new hotel
let posthotel = async (req, res) => {
  console.log("Add hotel request body:", req.body);

  try {
  
    let { hotelname, address, phoneno, cityId } = req.body;

    // Check if all fields are provided
    if (!hotelname || !address || !phoneno || !cityId) {
      return res.status(400).json({
        message: "All fields are required",
        success: false,
      });
    }

    // Create new hotel (match field names with model)
    let newhotel = new hotelModel({
      hotelname,
      address,
      phoneno,
      cityId,
    });

    // Save hotel in MongoDB
    await newhotel.save();

    return res.status(201).json({
      message: "Hotel added successfully",
      success: true,
      newhotel,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
      success: false,
      error: error.message,
    });
  }
};


// 📋 2. Get all hotels
let gethotels = async (req, res) => {
  try {
    let hotels = await hotelModel.find().populate("cityId");
    return res.status(200).json({
      message: "Hotels fetched successfully",
      success: true,
      hotels,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
      success: false,
      error: error.message,
    });
  }
};


// 🔍 3. Get hotel by ID
let gethotelbyid = async (req, res) => {
  try {
    let hotelid = req.params.id;
    let hotel = await hotelModel.findById(hotelid).populate("cityId");
    return res.status(200).json({
      message: "Hotel fetched successfully",
      success: true,
      hotel,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
      success: false,
      error: error.message,
    });
  }
};


// ✏️ 4. Update hotel by ID
let updatehotel = async (req, res) => {
  console.log("Update hotel request body:", req.body);
  try {
    let hotelid = req.params.id;
    let updateddata = req.body;
    let updatedhotel = await hotelModel.findByIdAndUpdate(
      hotelid,
      updateddata,
      { new: true }
    );
    return res.status(200).json({
      message: "Hotel updated successfully",
      success: true,
      updatedhotel,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
      success: false,
      error: error.message,
    });
  }
};


// ❌ 5. Delete hotel by ID
let deletehotel = async (req, res) => {
  try {
    let hotelid = req.params.id;
    let deletedhotel = await hotelModel.findByIdAndDelete(hotelid);
    return res.status(200).json({
      message: "Hotel deleted successfully",
      success: true,
      deletedhotel,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
      success: false,
      error: error.message,
    });
  }
};

export { posthotel, gethotels, gethotelbyid, updatehotel, deletehotel };
