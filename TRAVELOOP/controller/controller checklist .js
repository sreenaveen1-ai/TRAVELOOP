const db = require("../config/db");

exports.addChecklist = (req, res) => {

  const { trip_id, item } = req.body;

  const sql =
    "INSERT INTO checklist(trip_id,item) VALUES(?,?)";

  db.query(
    sql,
    [trip_id, item],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Checklist Item Added"
      });
    }
  );
};

exports.getChecklist = (req, res) => {

  const sql =
    "SELECT * FROM checklist WHERE trip_id=?";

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