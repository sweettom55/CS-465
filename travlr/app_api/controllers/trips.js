var mongoose = require('mongoose');
var Trip = mongoose.model('Trip');

var tripsList = function(req, res) {
  Trip.find({})
    .then(function(trips) {
      res.status(200).json(trips);
    })
    .catch(function(err) {
      res.status(500).json(err);
    });
};

var tripsFindByCode = function(req, res) {
  Trip.findOne({ name: req.params.tripCode })
    .then(function(trip) {
      if (!trip) {
        return res.status(404).json({ message: 'Trip not found' });
      }
      res.status(200).json(trip);
    })
    .catch(function(err) {
      res.status(500).json(err);
    });
};

module.exports = {
  tripsList,
  tripsFindByCode
};