import mongoose from "mongoose";

let cityScehma=new mongoose.Schema({
     cityname: {
    type: String,
    required: true,
    enum: ["Lahore", "Karachi", "Islamabad"], 
    unique: true,
  },
});

const citymodel=mongoose.model("cities",cityScehma);
export default citymodel;