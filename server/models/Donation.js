const { DataTypes } = require('sequelize');
const db = require('../config/db');
const User = require('./User');

const Donation = db.define('Donation', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: User,
            key: 'id'
        }
    },
    blood_group: {
        type: DataTypes.STRING,
        allowNull: false
    },
    quantity: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    disease: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: 'None'
    },
    donation_date: {
        type: DataTypes.DATEONLY,
        defaultValue: DataTypes.NOW
    },
    status: {
        type: DataTypes.ENUM('pending', 'approved', 'rejected'),
        defaultValue: 'pending'
    }
});

Donation.belongsTo(User, { foreignKey: 'userId' });
User.hasMany(Donation, { foreignKey: 'userId' });

module.exports = Donation;
