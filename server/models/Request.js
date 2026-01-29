const { DataTypes } = require('sequelize');
const db = require('../config/db');
const User = require('./User');

const Request = db.define('Request', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    blood_group: {
        type: DataTypes.STRING,
        allowNull: false
    },
    units: {
        type: DataTypes.INTEGER,
        defaultValue: 1
    },
    reason: {
        type: DataTypes.STRING,
        allowNull: true
    },
    status: {
        type: DataTypes.ENUM('pending', 'approved', 'rejected'),
        defaultValue: 'pending'
    }
});

Request.belongsTo(User, { as: 'patient', foreignKey: 'patientId' });

module.exports = Request;
