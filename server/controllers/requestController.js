const BloodRequest = require('../models/BloodRequest');
const User = require('../models/User');
const Donation = require('../models/Donation');
const { Op } = require('sequelize');

// Create a blood request
exports.createRequest = async (req, res) => {
    try {
        const { blood_group, quantity, reason, needed_by } = req.body;
        const newRequest = await BloodRequest.create({
            userId: req.user.id,
            blood_group,
            quantity,
            reason,
            needed_by
        });
        res.json(newRequest);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Get all requests (for donors to see)
exports.getRequests = async (req, res) => {
    try {
        const requests = await BloodRequest.findAll({
            include: [{ model: User, attributes: ['name', 'email', 'contact'] }]
        });
        res.json(requests);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Find Donors by Blood Group
exports.findDonors = async (req, res) => {
    try {
        const { blood_group } = req.query; // ?blood_group=A+

        const whereClause = { role: 'donor' };
        if (blood_group) {
            whereClause.blood_group = blood_group;
        }

        const donors = await User.findAll({
            where: whereClause,
            attributes: ['id', 'name', 'blood_group', 'contact', 'address']
        });

        res.json(donors);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
