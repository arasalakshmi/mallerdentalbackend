const express = require("express");
const router = express.Router();
const Service = require("../models/service");
const upload = require("../middleware/upload");

// POST – add service
router.post(
  "/",
  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "beforeImages", maxCount: 4 },
    { name: "afterImages", maxCount: 4 }
  ]),
  async (req, res) => {
    try {
      const beforeImages = req.files.beforeImages || [];
      const afterImages = req.files.afterImages || [];

      const beforeAfter = beforeImages.map((b, index) => ({
        before: b.path,
        after: afterImages[index]?.path || ""
      }));

      const service = new Service({
        name: req.body.name,
        slug: req.body.slug,
        shortDesc: req.body.shortDesc,
        longDesc: req.body.longDesc,
        image: req.files.image?.[0]?.path,
        beforeAfter
      });

      await service.save();
      res.json({ message: "Service added with before/after pairs" });

    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);


// GET – all services
router.get("/", async (req, res) => {
  const services = await Service.find();
  res.json(services);
});

// GET – single service by slug
router.get("/:slug", async (req, res) => {
  const service = await Service.findOne({ slug: req.params.slug });
  res.json(service);
});

module.exports = router;
