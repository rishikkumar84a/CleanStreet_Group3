const express = require("express");
const authMiddleware = require("../../middlewares/auth.middleware");
const updateProfile = require("../../controllers/user/updateProfile");

const router = express.Router();

router.put("/profile", authMiddleware, updateProfile);

module.exports = router;
