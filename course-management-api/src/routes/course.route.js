const express = require("express");
const router = express.Router();
const courseControl = require("../controller/course.controller");

router.get("/settings", courseControl.getSettings)

module.exports = router;