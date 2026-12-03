const mongoose = require('mongoose'); // Connect to MongoDB using Mongoose

// A 'Schema' is like a blueprint for the data we want to save in MongoDB.
// Define a Mongoose schema for the math problems and answers
const CalculationSchema = new mongoose.Schema({
    problem: String,
    answer: String,
});

const Calculation = mongoose.model('Calculation', CalculationSchema); // Create a Mongoose model that saves items using our CalculationSchema rules

module.exports = Calculation; // Export the model so we can use it in other files 'server/index.js'