const express = require("express");
const authMiddleware = require("../../middlewares/auth.middleware");
const getMyComplaints = require("../../controllers/complaint/getMyComplaints");

const router = express.Router();

router.get("/my", authMiddleware, getMyComplaints);

module.exports = router;
