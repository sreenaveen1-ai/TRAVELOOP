const express = require("express");

const router = express.Router();

const {
  addItinerary,
  getItinerary
} = require("../controllers/itineraryController");

router.post("/", addItinerary);

router.get("/:tripId", getItinerary);

module.exports = router;