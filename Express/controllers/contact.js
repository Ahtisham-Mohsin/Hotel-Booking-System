import contactModel from "../models/contact.js";
import sendEmail from "../utils/sendemail.js";

let postContact = async (req, res) => {
try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
    return res.status(400).json({
        success: false,
        message: "All fields (name, email, message) are required.",
    });
    }
    const newContact = new contactModel({ name, email, message });
    await sendEmail(
    email,
    "Contact Us",
    `Hi ${name || "User"},\n\nThank you for Contacting us! You'r Query will entertain fastly.your Query is \n${message} \n\nBest Regards,\nHotel Management Team`
    );
    await newContact.save();

    return res.status(201).json({
    success: true,
    message: "Your message has been received successfully!",
    contact: newContact,
    });
} catch (error) {
    return res.status(500).json({
    success: false,
    message: "Internal Server Error",
    error: error.message,
    });
}
};

let getContacts = async (req, res) => {
try {
    const contacts = await contactModel.find();
    return res.status(200).json({
    success: true,
    message: "Contacts fetched successfully",
    contacts,
    });
} catch (error) {
    return res.status(500).json({
    success: false,
    message: "Internal Server Error",
    error: error.message,
    });
}
};
let getContactById = async (req, res) => {
try {
    const contactId = req.params.id;
    const contact = await contactModel.findById(contactId);

    if (!contact) {
    return res.status(404).json({
        success: false,
        message: "Contact not found",
    });
    }

    return res.status(200).json({
    success: true,
    message: "Contact fetched successfully",
    contact,
    });
} catch (error) {
    return res.status(500).json({
    success: false,
    message: "Internal Server Error",
    error: error.message,
    });
}
};

let deleteContact = async (req, res) => {
try {
    const contactId = req.params.id;
    const deletedContact = await contactModel.findByIdAndDelete(contactId);

    if (!deletedContact) {
    return res.status(404).json({
        success: false,
        message: "Contact not found",
    });
    }

    return res.status(200).json({
    success: true,
    message: "Contact deleted successfully",
    deletedContact,
    });
} catch (error) {
    return res.status(500).json({
    success: false,
    message: "Internal Server Error",
    error: error.message,
    });
}
};

export { postContact, getContacts, getContactById, deleteContact };
