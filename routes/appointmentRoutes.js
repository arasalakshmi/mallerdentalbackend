const express = require("express");
const router = express.Router();
const Appointment = require("../models/appointment");
const transporter = require("../config/mail");

// POST appointment + send email
router.post("/", async (req, res) => {
  try {
    const { name, phone, email, treatment, date, time } = req.body;

    // 1️⃣ Save to DB
    const appointment = new Appointment({
      name,
      phone,
      email,
      treatment,
      date,
      time
    });
    await appointment.save();

    // 2️⃣ Send email to clinic
    await transporter.sendMail({
      from: `"Maller Dental Clinic" <${process.env.MAIL_USER}>`,
      to: "thirumalaivelu26@gmail.com", // clinic email
      subject: "New Appointment Booking",
      html: `
        <h3>New Appointment</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Treatment:</strong> ${treatment}</p>
        <p><strong>Date:</strong> ${date}</p>
        <p><strong>Time:</strong> ${time}</p>
      `
    });

    res.status(201).json({ message: "Appointment booked & email sent" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
