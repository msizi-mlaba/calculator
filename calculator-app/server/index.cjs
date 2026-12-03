require('dotenv').config() // Load environment variables from a .env file into process.env
// import 'dotenv/config';

const express = require('express'); // Add package.json for server with initial dependencies and scripts
const mongoose = require('mongoose'); // Bring in Mongoose so we can save and read data from MongoDB
const cors = require('cors'); // Add CORS to allow cross-origin requests, so the browser lets our React app talk to this server

const Calculation = require('./models/calculation'); // Import the Calculation Schema

const app = express(); // Create an Express app
const PORT = process.env.PORT || 27017; // Use the PORT from environment variables or default to 27017

app.use(cors()); // Enable CORS for all routes
app.use(express.json()); // Enable JSON parsing for incoming requests

mongoose
.connect(process.env.MONGODB_URI)
.then(function () {
    console.log('Connected to MongoDB'); // happy message: connection works
})
.catch(function (error) {
    console.error('Database connection error:', error); // sad message: connection not working
});

// Route 1 get - send all saved math problems to the front end when react requests them
app.get('/history', async function (req, res) {
    try {
        const allCalculations = await Calculation.find().sort({_id : -1}); // Sort by most recent first
        res.json(allCalculations); // Send the calculations as JSON
    } catch (error) {
        res.status(500).json({ error: 'Could not load history'});
    }
});

// Route 2 post - save a new math problem to the database when react sends it
app.post('/history', async function (req, res) {
    try {
        const { problem, answer } = req.body; // Destructure problem and answer from the request body

        if (problem  === undefined || answer === undefined || problem === '' || answer === '') {
            return res.status(400).json({ error: 'Problem and answer are required' });
        }

        const savedItem = await Calculation.create({ problem, answer }); // Save the new calculation to the database
        res.status(201).json(savedItem); // Send the saved item back to react to confirm it worked
    } catch (error) {
        res.status(500).json({error: "Could not save calculation"});
    }
});

// Route 3 delete - delete a math problem from the database user clicks clear history
app.delete('/history', async function (req, res) {
    try{
        await Calculation.deleteMany({}); // Delete all calculations
        res.status(200).json({ message: 'History cleared' }); // Send confirmation message
    } catch (error) {
        res.status(500).json({ error: 'Could not clear history' });
    }
});

app.listen(PORT, function () {
    console.log(`Server is running on http://localhost:${PORT}`);
});