const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/auth/auth.routes");
const complaintRoutes = require("./routes/complaint/complaint.routes");
const userRoutes = require("./routes/user/user.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/complaints", complaintRoutes);
app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
  res.json({ message: "CleanStreet API running" });
});

module.exports = app;
