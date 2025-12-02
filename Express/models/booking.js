import mongoose from "mongoose";

let bookingSchema = new mongoose.Schema({
guestname:{
    type:String,
    required: true,
},
guestemail:{
    type:String,
    required: true,
},
guestnum:{
    type:String,
    required: true,
},
guestrequest:{
    type:String,
},
checkin: {
    type: Date,
    required: true,
},
checkout: {
    type: Date,
    required: true,
},
totalamount: {
    type: Number,
    required: true,
},
bookingstatus: {
    type: String,
    enum: ["Pending", "Confirmed", "Cancelled"],
    default: "Pending",
},
bookingdate: {
    type: Date,
    default: Date.now,
  },
  roomid: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "rooms",
    required: true,
  },
  userid: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
    required: true,
  },
  hotelid: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "hotels",
    required: true,
  },
});

const bookingModel = mongoose.model("bookings", bookingSchema);
export default bookingModel;
