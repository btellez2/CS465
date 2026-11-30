// REST API endpoint
const tripsEndpoint = 'http://localhost:3000/api/trips';

// Retrieve trips from the REST API
const travel = async (req, res, next) => {
    try {
        const response = await fetch(tripsEndpoint);

        if (!response.ok) {
            throw new Error(
                `API request failed: ${response.status}`
            );
        }

        const trips = await response.json();

        res.render('travel', {
            title: 'Travlr Getaways',
            layout: false,
            trips
        });

    } catch (error) {
        console.error('Error retrieving travel data:', error);
        next(error);
    }
};

module.exports = { travel };
