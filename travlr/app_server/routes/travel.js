const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

const Trip = mongoose.model('Trip');

router.get('/', function(req, res) {
  Trip.find({})
    .then(function(trips) {
      res.render('travel', { trips: trips });
    })
    .catch(function(err) {
      console.log(err);
      res.status(500).send(err);
    });
});

module.exports = router;