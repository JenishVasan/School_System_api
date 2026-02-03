const express = require("express");
const router = express.Router();
const { StudentDashboard, createstudent, viewstudent, deletestudent } = require("../controllers/controller");
const { auth, authorize } = require("../middleware/dashboard");

router.get('/dashboard', auth, authorize(["Admin", "teacher", "student"]), StudentDashboard);
router.post('/create', auth, authorize(["Admin", "teacher"]), createstudent);
router.get('/allstudent', auth, authorize(["Admin", "teacher"]), viewstudent);
router.delete('/delete/:id', auth, authorize(["Admin", "teacher"]), deletestudent);

module.exports = router;
