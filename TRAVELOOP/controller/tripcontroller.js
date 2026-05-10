const express = require("express");

const router = express.Router();

const {
  createTrip,
  getTrips,
  deleteTrip
} = require("../controllers/tripController");

router.post("/", createTrip);

router.get("/:userId", getTrips);

router.delete("/:id", deleteTrip);

module.exports = router;