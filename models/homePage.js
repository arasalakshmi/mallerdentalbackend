const mongoose = require("mongoose");

const homeSchema = new mongoose.Schema({
  heroTitle: String,
  heroSubtitle: String,
  heroVideo: String,

  doctorName: String,
  doctorQualification: String,
  doctorPosition: String,
  doctorImage: String,
  splitImage: String
});

module.exports = mongoose.model("Home", homeSchema);
