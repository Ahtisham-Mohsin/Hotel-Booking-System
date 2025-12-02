import usermodel from "../models/user.js";
import bcrypt from "bcryptjs";

// ✅ Create a new user (Admin only)
let postuser = async (req, res) => {
  try {
    const { name, email, password, role, hotel } = req.body; // include hotel
  

    // Check required fields
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required", success: false });
    }

    // Check if user already exists
    const existinguser = await usermodel.findOne({ email });
    if (existinguser) {
      return res
        .status(409)
        .json({ message: "User already exists", success: false });
    }

    // Validate role
    const allowedRoles = ["admin", "user", "receptionist"];
    if (role && !allowedRoles.includes(role)) {
      return res
        .status(400)
        .json({ message: "Invalid role", success: false });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user object, include hotel if provided
    const newuser = new usermodel({
      name,
      email,
      password: hashedPassword,
      role,
      ...(hotel && { hotel }), // only add hotel if it exists
    });

    await newuser.save();

    // Exclude password from response
    const { password: pwd, ...userWithoutPassword } = newuser._doc;
    return res.status(201).json({
      message: "User created successfully",
      success: true,
      user: userWithoutPassword,
    });
  } catch (error) {
    console.error("Error creating user:", error); // log full error
    return res.status(500).json({
      message: "Internal Server Error",
      success: false,
      error: error.message,
    });
  }
};

//  Get all users (Admin only)
let getusers = async (req, res) => {
  try {
    let users = await usermodel.find()
      .populate("hotel", "hotelname")
      .select("-password");

    return res.status(200).json({
      message: "Users fetched successfully",
      success: true,
      users
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
      success: false,
      error: error.message
    });
  }
};


let getuserbyid = async (req, res) => {
try {
    const userid = req.params.id;


    if (req.user.role === "user" && req.user._id.toString() !== userid) {
    return res.status(403).json({ message: "Forbidden: cannot access other user's data" });
    }

    const user = await usermodel.findById(userid).select("-password");
    if (!user) {
    return res.status(404).json({ message: "User not found", success: false });
    }

    return res.status(200).json({ message: "User fetched successfully", success: true, user });
} catch (error) {
    return res.status(500).json({ message: "Internal Server Error", success: false, error: error.message });
}
};

let updateuser = async (req, res) => {
  console.log("Update user request body:", req.body);
  try {
    const userid = req.params.id;
    const updateddata = { ...req.body };

    if (req.user.role === "user" && req.user._id.toString() !== userid) {
      return res.status(403).json({
        message: "Forbidden: cannot update other user's data"
      });
    }

    if (updateddata.password) {
      updateddata.password = await bcrypt.hash(updateddata.password, 10);
    }

    const allowedRoles = ["admin", "user", "receptionist"];
    if (updateddata.role && !allowedRoles.includes(updateddata.role)) {
      return res.status(400).json({
        message: "Invalid role",
        success: false
      });
    }

    const updateduser = await usermodel
      .findByIdAndUpdate(userid, updateddata, { new: true })
      .populate("hotel", "hotelname")
      .select("-password");

    if (!updateduser) {
      return res.status(404).json({
        message: "User not found",
        success: false
      });
    }

    return res.status(200).json({
      message: "User updated successfully",
      success: true,
      user: updateduser
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
      success: false,
      error: error.message
    });
  }
};

let deleteuser = async (req, res) => {
try {
    const userid = req.params.id;
    const deleteduser = await usermodel.findByIdAndDelete(userid).select("-password");

    if (!deleteduser) {
    return res.status(404).json({ message: "User not found", success: false });
    }

    return res.status(200).json({ message: "User deleted successfully", success: true, user: deleteduser });
} catch (error) {
    return res.status(500).json({ message: "Internal Server Error", success: false, error: error.message });
}
};

export { postuser, getusers, getuserbyid, updateuser, deleteuser };