import roomModel from "../models/room.js";

let postroom = async (req, res) => {
  try {
    let { roomNo, roomType, totalRooms, freeRooms, capacity, price, hotelId } = req.body;
    if (req.user.role === "receptionist" && req.user.hotel.toString() !== hotelId) {
     return res.status(403).json({ message: "Receptionists can only manage rooms for their assigned hotel", success: false });
     }

    if (!roomNo || !roomType || !totalRooms || !freeRooms || !capacity || !price || !hotelId) {
      return res.status(400).json({ message: "All fields are required", success: false });
    }
    
    let newroom = new roomModel({ roomNo, roomType, totalRooms, freeRooms, capacity, price, hotelId });
    await newroom.save();
    return res.status(201).json({ message: "Room added successfully", success: true, newroom });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error", success: false, error: error.message });
  }
};

let getrooms = async (req, res) => {
  try {
    let rooms = await roomModel.find().populate("hotelId");
    return res.status(200).json({ message: "Rooms fetched successfully", success: true, rooms });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error", success: false, error: error.message });
  }
};

let getroombyid = async (req, res) => {
  try {
    let roomid = req.params.id;
    let room = await roomModel.findById(roomid).populate("hotelId");
    return res.status(200).json({ message: "Room fetched successfully", success: true, room });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error", success: false, error: error.message });
  }
};

let updateroom = async (req, res) => {
  try {
    let roomid = req.params.id;
    let updateddata = req.body;
    let updatedroom = await roomModel.findByIdAndUpdate(roomid, updateddata, { new: true });
    return res.status(200).json({ message: "Room updated successfully", success: true, updatedroom });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error", success: false, error: error.message });
  }
};

let deleteroom = async (req, res) => {
  try {
    let roomid = req.params.id;
    let deletedroom = await roomModel.findByIdAndDelete(roomid);
    return res.status(200).json({ message: "Room deleted successfully", success: true, deletedroom });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error", success: false, error: error.message });
  }
};

export { postroom, getrooms, getroombyid, updateroom, deleteroom };
