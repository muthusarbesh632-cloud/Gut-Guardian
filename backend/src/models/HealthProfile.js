
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const HealthProfile = sequelize.define("HealthProfile", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    unique: true,
  },
  ibsType: {
    type: DataTypes.STRING(30),
    allowNull: true,
  },
  symptoms: {
    type: DataTypes.JSON,
    allowNull: false,
    defaultValue: [],
  },
  suspectedTriggers: {
    type: DataTypes.JSON,
    allowNull: false,
    defaultValue: [],
  },
  mealsPerDay: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  eatingOut: {
    type: DataTypes.STRING(30),
    allowNull: true,
  },
  routine: {
    type: DataTypes.STRING(100),
    allowNull: true,
  },
  activity: {
    type: DataTypes.STRING(50),
    allowNull: true,
  },
  stress: {
    type: DataTypes.STRING(30),
    allowNull: true,
  },
});

module.exports = HealthProfile;