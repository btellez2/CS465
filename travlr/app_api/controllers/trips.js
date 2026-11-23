const mongoose = require('mongoose');
const Trip = mongoose.model('trips');

// Retrieve all trips from MongoDB
const tripsList = async (req, res) => {
    try {
        const trips = await Trip.find({});

        return res.status(200).json(trips);
    } catch (error) {
        console.error('Error retrieving trips:', error);

        return res.status(500).json({
            message: 'Unable to retrieve trips',
            error: error.message
        });
    }
};

module.exports = {
    tripsList
};
