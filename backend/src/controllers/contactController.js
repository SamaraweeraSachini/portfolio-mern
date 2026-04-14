const Contact = require("../models/Contact");

const submitContact = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const savedMessage = await Contact.create({
      name,
      email,
      subject,
      message,
    });

    res.status(201).json({
      message: "Message sent successfully",
      data: savedMessage,
      });
  } catch (error) {
    res.status(500).json({ message: "Failed to submit contact form", error: error.message });
  }
};

module.exports = {
  submitContact,
};