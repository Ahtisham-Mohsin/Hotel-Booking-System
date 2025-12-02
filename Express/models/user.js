import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
name: {
    type: String,
    required: true,
},
email: {
    type: String,
    required: true,
    unique: [true, "Email already exists"],
},
password: {
    type: String,
    required: true,
    minlength: [8, "Password must be at least 8 characters long"],
},
role: {
    type: String,
    enum: ["admin", "user", "receptionist"],
    default: "user",
},
hotel: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "hotels",
    required: function () {
    return this.role === "receptionist";
    },
},
});

const userModel = mongoose.model("users", userSchema);
export default userModel;