const express = require("express");

const router = express.Router();

const {
  addNote,
  getNotes
} = require("../controllers/notesController");

router.post("/", addNote);

router.get("/:tripId", getNotes);

module.exports = router;