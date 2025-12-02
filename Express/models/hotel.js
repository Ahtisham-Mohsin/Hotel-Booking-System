import mongoose from "mongoose";

let hotelSchema = new mongoose.Schema({
    hotelname:{
        type:String,
        required:true,
    },
    address:{
        type:String,
        required:true,
    },
    phoneno:{
        type:String,
        required:true,
    },
    cityId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"cities",
        required:true,
    },
});

const hotelmodel=mongoose.model("hotels",hotelSchema);
export default hotelmodel;