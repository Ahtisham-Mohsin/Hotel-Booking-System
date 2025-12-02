import mongoose from "mongoose";

let roomSchema = new mongoose.Schema({
roomNo: {
    type: String,
    required: true,
},
roomType: {
    type: String,
    required: true,
},
totalRooms: {
    type: Number,
    required: true,
},
freeRooms: {
    type: Number,
    required: true,
},
capacity: {
    type: Number,
    required: true,
},
price: {
    type: Number,
    required: true,
},
hotelId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "hotels",
    required: true,
},
});

const roomModel = mongoose.model("rooms", roomSchema);
export default roomModel;
