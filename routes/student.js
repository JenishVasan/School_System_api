const express = require("express");
const router = express.Router();
const { StudentDashboard, createstudent, viewAllStudent, deletestudent ,viewStudent,markAttendence } = require("../controllers/controller");
const { auth, authorize } = require("../middleware/dashboard");

router.get('/dashboard', auth, authorize(["Admin", "teacher", "student"]), StudentDashboard);
router.post('/create', auth, authorize(["Admin", "teacher"]), createstudent);
router.get('/allstudent', auth, authorize(["Admin"]), viewAllStudent);
router.delete('/delete/:id', auth, authorize(["Admin", "teacher"]), deletestudent);
router.get("/view" , auth , authorize(["admin" ,"teacher"]) , viewStudent)
router.post("/attendance", auth , authorize(["Admin", "teacher"] ) , markAttendence)

module.exports = router;
