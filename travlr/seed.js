const mongoose = require('mongoose');
const Trip = require('./app_api/models/trips');
const trips = require('./data/trips.json');

async function seedDatabase() {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/travlr');

    console.log('Connected to MongoDB');

    for (const trip of trips) {
      await Trip.updateOne(
        { name: trip.name },
        { $set: trip },
        { upsert: true, runValidators: true }
      );

      console.log(`Updated trip: ${trip.name}`);
    }

    console.log('Trips successfully populated using Mongoose!');
  } catch (error) {
    console.error('Error populating database:', error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedDatabase();
