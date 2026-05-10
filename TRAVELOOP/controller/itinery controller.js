const db = require("../config/db");

exports.addItinerary = (req, res) => {

  const {
    trip_id,
    city,
    activity,
    activity_date,
    cost
  } = req.body;

  const sql = `
    INSERT INTO itinerary
    (trip_id,city,activity,activity_date,cost)
    VALUES(?,?,?,?,?)
  `;

  db.query(
    sql,
    [
      trip_id,
      city,
      activity,
      activity_date,
      cost
    ],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Itinerary Added"
      });
    }
  );
};

exports.getItinerary = (req, res) => {

  const sql =
    "SELECT * FROM itinerary WHERE trip_id=?";

  db.query(
    sql,
    [req.params.tripId],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);
    }
  );
};