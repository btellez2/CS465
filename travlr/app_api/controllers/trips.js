const mongoose = require('mongoose');
const Trip = mongoose.model('trips');

// Retrieve all trips
const tripsList = async (req, res) => {
    try {
        const trips = await Trip.find({});
        return res.status(200).json(trips);
    } catch (error) {
        return res.status(500).json({
            message: 'Unable to retrieve trips'
        });
    }
};

// Retrieve a specific trip
const tripsFindByCode = async (req, res) => {
    try {
        const trip = await Trip.findOne({
            code: req.params.tripCode
        });

        if (!trip) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        return res.status(200).json(trip);
    } catch (error) {
        return res.status(500).json({
            message: 'Unable to retrieve trip'
        });
    }
};

// Add a new trip
const tripsAddTrip = async (req, res) => {
    try {
        const existingTrip = await Trip.findOne({
            code: req.body.code
        });

        if (existingTrip) {
            return res.status(409).json({
                message: 'Trip code already exists'
            });
        }

        const trip = await Trip.create(req.body);
        return res.status(201).json(trip);
    } catch (error) {
        return res.status(400).json({
            message: error.message
        });
    }
};

// Update an existing trip
const tripsUpdateTrip = async (req, res) => {
    try {
        const trip = await Trip.findOneAndUpdate(
            { code: req.params.tripCode },
            { $set: {
                name: req.body.name,
                length: req.body.length,
                start: req.body.start,
                resort: req.body.resort,
                perPerson: req.body.perPerson,
                image: req.body.image,
                description: req.body.description
            }},
            { returnDocument: 'after', runValidators: true }
        );

        if (!trip) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        return res.status(200).json(trip);
    } catch (error) {
        return res.status(400).json({
            message: error.message
        });
    }
};

// Delete an existing trip
const tripsDeleteTrip = async (req, res) => {
    try {
        const trip = await Trip.findOneAndDelete({
            code: req.params.tripCode
        });

        if (!trip) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        return res.status(200).json({
            message: 'Trip deleted successfully'
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Unable to delete trip'
        });
    }
};

module.exports = {
    tripsList,
    tripsFindByCode,
    tripsAddTrip,
    tripsUpdateTrip,
    tripsDeleteTrip
};
