const { DataTypes } = require('sequelize');
const db = require('../config/db');

const BloodStock = db.define('BloodStock', {
    blood_group: {
        type: DataTypes.STRING,
        primaryKey: true,
        allowNull: false
    },
    quantity: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    }
});

module.exports = BloodStock;
