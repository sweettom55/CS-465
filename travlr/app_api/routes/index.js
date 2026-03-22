var express = require('express');
var router = express.Router();
var mongoose = require('mongoose');

var Trip = mongoose.model('Trip');

router.get('/trips', function(req, res) {
  Trip.find({})
    .then(function(trips) {
      res.status(200).json(trips);
    })
    .catch(function(err) {
      res.status(500).json(err);
    });
});

module.exports = router;