const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const Trip = require('./travlr');

const dbURI = 'mongodb://127.0.0.1/travlr';

const data = fs.readFileSync(
    path.join(__dirname, '../../data/trips.json'),
    'utf8'
);

const trips = JSON.parse(data);

async function seedDatabase() {
    try {
        await mongoose.connect(dbURI);
        console.log('Connected to MongoDB');

        for (const trip of trips) {
            await Trip.updateOne(
                { code: trip.code },
                { $set: trip },
                { upsert: true, runValidators: true }
            );
        }

        console.log('Trip data loaded successfully');
    } catch (err) {
        console.log('Error loading trips:', err);
    } finally {
        await mongoose.disconnect();
    }
}

seedDatabase();