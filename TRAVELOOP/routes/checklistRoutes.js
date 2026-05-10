const express = require("express");

const router = express.Router();

const {
  addChecklist,
  getChecklist
} = require("../controllers/checklistController");

router.post("/", addChecklist);

router.get("/:tripId", getChecklist);

module.exports = router;