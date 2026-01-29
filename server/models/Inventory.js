const { DataTypes } = require('sequelize');
const db = require('../config/db');

const Inventory = db.define('Inventory', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    blood_group: {
        type: DataTypes.STRING,
        allowNull: false
    },
    quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1 // Number of units/bags
    },
    storage_area: {
        type: DataTypes.STRING,
        allowNull: true
    },
    date_of_storage: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        defaultValue: DataTypes.NOW
    },
    expiry_date: {
        type: DataTypes.DATEONLY,
        allowNull: true
    }
});

module.exports = Inventory;
