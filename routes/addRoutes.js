const express = require("express");
const router = express.Router();
const { auth, authorize } = require("../middleware/dashboard");
const {addStandard,addSubject} = require("../controllers/controller")

router.post("/standard" ,auth ,authorize(["Admin"]) , addStandard );
router.post("/subject" ,auth ,authorize(["Admin"]) , addSubject )

module.exports = router;
