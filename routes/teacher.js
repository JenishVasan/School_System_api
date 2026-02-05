const express = require("express");
const router = express.Router();
const { TeacherDashboard, createteacher, viewteacher, deleteteacher, updateTeacher ,viewSubjects, viewStandard} = require("../controllers/controller");
const { auth, authorize } = require("../middleware/dashboard");

router.get('/dashboard', auth, authorize(["Admin", "teacher"]), TeacherDashboard);
router.post('/create', auth, authorize(["Admin"]), createteacher);
router.get('/allteacher', auth, authorize(["Admin"]), viewteacher);
router.patch('/updateTeacher/:id' , auth  , authorize(["Admin"]) , updateTeacher)
router.delete('/delete/:id', auth, authorize(["Admin"]), deleteteacher);
router.get('/allSubjects', auth , authorize(["Admin" , "teacher"]) , viewSubjects)
router.get('/allStandard', auth , authorize(["Admin" , "teacher"]) , viewStandard)

module.exports = router;
