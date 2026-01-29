const { DataTypes } = require('sequelize');
const db = require('../config/db');
const User = require('./User');

const BloodRequest = db.define('BloodRequest', {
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
    reason: {
        type: DataTypes.STRING,
        allowNull: true
    },
    status: {
        type: DataTypes.ENUM('pending', 'approved', 'rejected', 'fulfilled'),
        defaultValue: 'pending'
    },
    needed_by: {
        type: DataTypes.DATEONLY,
        allowNull: true
    }
});

BloodRequest.belongsTo(User, { foreignKey: 'userId' });
User.hasMany(BloodRequest, { foreignKey: 'userId' });

module.exports = BloodRequest;
