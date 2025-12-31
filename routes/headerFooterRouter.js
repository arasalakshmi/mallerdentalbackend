const express = require("express");
const router = express.Router();
const HeaderFooter = require("../models/headerFooter");
const upload = require("../middleware/upload");

// POST header + footer + menus + services
router.post("/", upload.single("logo"), async (req, res) => {
  try {
    const data = new HeaderFooter({
      clinicName: req.body.clinicName,
      tagline: req.body.tagline,
      address: req.body.address,
      phone: req.body.phone,
      whatsapp: req.body.whatsapp,
      email: req.body.email,
      copyRights:req.body.copyRights,
      socialIcon:JSON.parse(req.body.socialIcon || "[]"),
      navMenu: JSON.parse(req.body.navMenu || "[]"),
      footerMenu: JSON.parse(req.body.footerMenu || "[]"),
      services: JSON.parse(req.body.services || "[]"),

      logo: req.file ? req.file.path : ""
    });

    await data.save();
    res.status(201).json({ message: "Header & Footer with menus saved" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET header + footer
router.get("/", async (req, res) => {
  const data = await HeaderFooter.findOne().sort({ createdAt: -1 });
  res.json(data);
});

module.exports = router;
