const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const db = require('./config/db');
const User = require('./models/User');
const Inventory = require('./models/Inventory');
const BloodRequest = require('./models/BloodRequest');
const Donation = require('./models/Donation');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/inventory', require('./routes/inventoryRoutes'));
app.use('/api/requests', require('./routes/requestRoutes'));

app.get('/', (req, res) => {
    res.send('Blood Bank API is running');
});

// Database Connection and Server Start
const PORT = process.env.PORT || 5000;

db.authenticate()
    .then(() => {
        console.log('Database connected...');
        return db.sync(); // Sync models
    })
    .then(() => {
        app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    })
    .catch(err => console.log('Error: ' + err));
