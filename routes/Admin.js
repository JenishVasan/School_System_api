const express = require("express");
const router = express.Router();
const {AdminDashboard } = require("../controllers/controller");
const { auth, authorize } = require("../middleware/dashboard");


router.get('/dashboard',auth,authorize(["Admin"]),AdminDashboard);

module.exports = router;
