const mongoose = require('mongoose');

const dbURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/travlr';

mongoose.connect(dbURI)
  .then(() => console.log('Mongoose connected to Travlr database'))
  .catch(err => console.error('Mongoose connection error:', err));

mongoose.connection.on('disconnected', () => {
  console.log('Mongoose disconnected');
});

const gracefulShutdown = async (msg) => {
  try {
    await mongoose.connection.close();
    console.log(`Mongoose disconnected through ${msg}`);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

process.on('SIGINT', () => gracefulShutdown('app termination'));
process.on('SIGTERM', () => gracefulShutdown('app shutdown'));

require('./trips');
require('./user');
