const mongoose = require("mongoose");

const menuSchema = new mongoose.Schema({
  title: String,
  route: String
});
const socialSchema = new mongoose.Schema({
  title: String,
  url: String
});

const serviceSchema = new mongoose.Schema({
  name: String,
  route: String
});

const headerFooterSchema = new mongoose.Schema(
  {
    // header
    clinicName: String,
    tagline: String,
    logo: String,

    navMenu: [menuSchema],   // header navigation

    // footer
    address: String,
    phone: String,
    whatsapp: String,
    email: String,
    copyRights:String,
    socialIcon:[socialSchema],//social Icon


    footerMenu: [menuSchema], // footer links
    services: [serviceSchema] // treatment list
  },
  { timestamps: true }
);

module.exports = mongoose.model("HeaderFooter", headerFooterSchema);
