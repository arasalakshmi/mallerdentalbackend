const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema(
  {
    name: String,
    phone: String,
    email: String,
    treatment: String,
    date: String,
    time: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("Appointment", appointmentSchema);
