require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

app.use("/uploads", express.static("uploads"));

// connect db
connectDB();

// routes
app.use("/api/header-footer", require("./routes/headerFooterRouter"));
app.use("/api/appointments", require("./routes/appointmentRoutes"));
app.use("/api/treatments", require("./routes/serviceRoutes"));
app.use("/api/home", require("./routes/homePageRouter"));
// connect database


// test route
app.get("/", (req, res) => {
  res.send("Backend is running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on port ${PORT}`)
);
