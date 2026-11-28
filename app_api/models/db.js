const mongoose = require('mongoose');

const host = process.env.DB_HOST || '127.0.0.1';
const dbURI = `mongodb://${host}/travlr`;

// Connect to MongoDB
mongoose.connect(dbURI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log('MongoDB connection error:', err));

// Monitor connection
mongoose.connection.on('disconnected', () => {
    console.log('MongoDB disconnected');
});

// Load the trip schema
require('./travlr');

module.exports = mongoose;