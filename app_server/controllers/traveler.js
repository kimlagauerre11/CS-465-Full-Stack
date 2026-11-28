const travel = async (req, res, next) => {
    try {
        const response = await fetch('http://localhost:3000/api/trips');

        if (!response.ok) {
            throw new Error(`Could not load trips (${response.status})`);
        }

        const trips = await response.json();
        res.render('travel', {
            title: 'Travlr Getaways',
            trips: trips
        });
    } catch (error) {
        next(error);
    }
};

module.exports = { travel };