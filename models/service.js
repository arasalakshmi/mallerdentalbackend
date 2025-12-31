const mongoose = require("mongoose");

// before–after PAIR schema
const beforeAfterSchema = new mongoose.Schema({
  before: {
    type: String,
    required: true
  },
  after: {
    type: String,
    required: true
  }
});

const serviceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    slug: {
      type: String,
      required: true,
      unique: true
    },
    shortDesc: {
      type: String
    },
    longDesc: {
      type: String
    },
    image: {
      type: String
    },

    // ⭐ THIS WAS MISSING
    beforeAfter: [beforeAfterSchema]
  },
  { timestamps: true }
);

module.exports = mongoose.model("Service", serviceSchema);
