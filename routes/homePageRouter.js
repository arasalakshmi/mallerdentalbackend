const express = require("express");
const router = express.Router();
const Home = require("../models/homePage");
const upload = require("../middleware/upload");

/* GET home data */
router.get("/", async (req, res) => {
  const home = await Home.findOne();
  res.json(home);
});

/* POST / UPDATE home data */
router.post(
  "/",
  upload.fields([
    { name: "heroVideo", maxCount: 1 },
    { name: "doctorImage", maxCount: 1 },
    { name: "splitImage", maxCount: 1 }
  ]),
  async (req, res) => {
    await Home.deleteMany(); // keep only ONE document

    const home = new Home({
      heroTitle: req.body.heroTitle,
      heroSubtitle: req.body.heroSubtitle,
      heroVideo: req.files.heroVideo?.[0]?.path,

      doctorName: req.body.doctorName,
      doctorQualification: req.body.doctorQualification,
      doctorPosition: req.body.doctorPosition,
      doctorImage: req.files.doctorImage?.[0]?.path,
      splitImage: req.files.splitImage?.[0]?.path
    });

    await home.save();
    res.json({ message: "Home page updated" });
  }
);

module.exports = router;
