const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

require('./trips');
const Trip = mongoose.model('Trip');

mongoose.connect('mongodb://127.0.0.1:27017/travlr');

const tripsPath = path.join(__dirname, '../../app_server/data/trips.json');
const trips = JSON.parse(fs.readFileSync(tripsPath, 'utf8'));

Trip.insertMany(trips)
  .then(() => {
    console.log('Database seeded!');
    mongoose.connection.close();
  })
  .catch(err => {
    console.log(err);
    mongoose.connection.close();
  });