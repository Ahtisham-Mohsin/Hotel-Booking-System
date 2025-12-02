import cityModel from "../models/city.js";
import mongoose from "mongoose";
let postcity = async (req, res) => {
  console.log("Request body:", req.body);
  try {
    let { cityname } = req.body; 
    if (!cityname) {
      return res.status(400).json({ message: "City name is required", success: false });
    }


    const allowedCities = ["Lahore", "Karachi", "Islamabad"];
    if (!allowedCities.includes(cityname)) {
      return res.status(400).json({ message: "Only Lahore, Karachi, or Islamabad are allowed", success: false });
    }

    let newcity = new cityModel({ cityname });
    await newcity.save();

    return res.status(201).json({ message: "City added successfully", success: true, newcity });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error", success: false, error: error.message });
  }
};

let getcities = async (req, res) => {
  try {
    let cities = await cityModel.find();
    return res.status(200).json({ message: "Cities fetched successfully", success: true, cities });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error", success: false, error: error.message });
  }
};

let getcitybyid = async (req, res) => {
  try {
    let cityid = req.params.id;
    let city = await cityModel.findById(cityid);
    return res.status(200).json({ message: "City fetched successfully", success: true, city });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error", success: false, error: error.message });
  }
};


let updatecity = async (req, res) => {
  try {
    const cityid = req.params.id;
    const { cityname } = req.body;

    // Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(cityid)) {
      return res.status(400).json({ message: "Invalid city ID", success: false });
    }

    // Validate allowed cities
    const allowedCities = ["Lahore", "Karachi", "Islamabad"];
    if (cityname && !allowedCities.includes(cityname)) {
      return res.status(400).json({ message: "Only Lahore, Karachi, or Islamabad are allowed", success: false });
    }

    // Check if cityname already exists
    if (cityname) {
      const existingCity = await cityModel.findOne({ cityname });
      if (existingCity && existingCity._id.toString() !== cityid) {
        return res.status(400).json({ message: `City "${cityname}" already exists`, success: false });
      }
    }

    // Update city
    const updatedcity = await cityModel.findByIdAndUpdate(
      cityid,
      { cityname },
      { new: true }
    );

    if (!updatedcity) {
      return res.status(404).json({ message: "City not found", success: false });
    }

    return res.status(200).json({
      message: "City updated successfully",
      success: true,
      updatedcity,
    });
  } catch (error) {
    console.error("Update city error:", error);
    return res.status(500).json({
      message: "Internal Server Error",
      success: false,
      error: error.message,
    });
  }
};
let deletecity = async (req, res) => {
  try {
    let cityid = req.params.id;
    let deletedcity = await cityModel.findByIdAndDelete(cityid);
    return res.status(200).json({ message: "City deleted successfully", success: true, deletedcity });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error", success: false, error: error.message });
  }
};

export { postcity, getcities, getcitybyid, updatecity, deletecity };
