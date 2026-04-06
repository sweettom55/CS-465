var express = require('express');
var router = express.Router();
const ctrlTrips = require('../controllers/trips');

router.route('/trips')
  .get(ctrlTrips.tripsList)
  .post(ctrlTrips.tripsAddTrip);

router.route('/trips/:tripId')
  .get(ctrlTrips.tripsFindById)
  .put(ctrlTrips.tripsUpdateTrip)
  .delete(ctrlTrips.tripsDeleteTrip);

const jwt = require('jsonwebtoken');

const SECRET = "mysecret123"; // simple for class

router.post('/login', (req, res) => {
  const { username, password } = req.body;

  // simple hardcoded user for assignment
  if (username === "admin" && password === "password") {
    const token = jwt.sign({ username }, SECRET, { expiresIn: '1h' });
    res.json({ token });
  } else {
    res.status(401).json({ message: "Invalid credentials" });
  }
});

module.exports = router;