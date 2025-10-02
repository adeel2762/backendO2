const express = require('express'); 
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();   // <- important line

const app = express();
const userRoutes = require('./src/routes/userroute');
const connectDB = require('./src/configration/Connection');

// Middleware
app.use(cors("*"));
app.use(bodyParser.json());

// Routes
app.use('/api/users', userRoutes);

// Connect to DB
connectDB();

// Default route
app.get('/', (req, res) => {
    res.send('Server is running...');
});

// Server listen
const PORT = process.env.PORT ;
app.listen(PORT, () => console.log(`🚀 Server started on port ${PORT}`));
