const express = require('express'); // Add package.json for server with initial dependencies and scripts
const mongoose = require('mongoose'); // Bring in Mongoose so we can save and read data from MongoDB
const cors = require('cors'); // Add CORS to allow cross-origin requests, so the browser lets our React app talk to this server

const app = express(); // Create an Express app

app.use(cors()); // Enable CORS for all routes

app.use(express.json()); // Enable JSON parsing for incoming requests

// Connect to MongoDB
const MONGODB_URI = 'mongodb+srv://msizi93_db_user:w4zUPGEr8KFTwHT6@cluster0.mfinhgn.mongodb.net/calculator_db?retryWrites=true&w=majority';