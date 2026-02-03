const express = require("express");
const router = express.Router();
const authRoutes = require("./auth");
const AdminRoutes = require("./Admin");
const teacherRoutes = require("./teacher");
const studentRoutes = require("./student");
const addRoutes = require("./addRoutes")

router.use("/auth", authRoutes);
router.use("/Admin", AdminRoutes);
router.use("/teacher", teacherRoutes);
router.use("/student", studentRoutes);
router.use("/add" , addRoutes)

module.exports = router;