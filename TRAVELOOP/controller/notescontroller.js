const db = require("../config/db");

exports.addNote = (req, res) => {

  const { trip_id, note } = req.body;

  const sql =
    "INSERT INTO notes(trip_id,note) VALUES(?,?)";

  db.query(
    sql,
    [trip_id, note],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Note Added"
      });
    }
  );
};

exports.getNotes = (req, res) => {

  const sql =
    "SELECT * FROM notes WHERE trip_id=?";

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