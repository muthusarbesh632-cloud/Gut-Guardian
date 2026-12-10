const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = sequelize.define('User', {
  id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING(100), allowNull: false },
  email: { type: DataTypes.STRING(190), allowNull: false, unique: true, validate: { isEmail: true } },
  passwordHash: { type: DataTypes.STRING(255), allowNull: false }
});
const HealthProfile = sequelize.define('HealthProfile', {
  id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
  ibsType: { type: DataTypes.ENUM('unknown','IBS-C','IBS-D','IBS-M','not_diagnosed'), defaultValue: 'unknown' },
  symptoms: { type: DataTypes.JSON, allowNull: false, defaultValue: [] },
  suspectedTriggers: { type: DataTypes.JSON, allowNull: false, defaultValue: [] },
  dietaryPreference: { type: DataTypes.ENUM('vegetarian','non_vegetarian','vegan','other'), defaultValue: 'other' },
  routine: { type: DataTypes.JSON, allowNull: false, defaultValue: {} },
  notes: { type: DataTypes.STRING(1000), allowNull: true }
});
const MealLog = sequelize.define('MealLog', {
  id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
  mealType: { type: DataTypes.ENUM('breakfast','lunch','dinner','snack'), allowNull: false },
  foods: { type: DataTypes.JSON, allowNull: false, defaultValue: [] },
  portion: DataTypes.STRING(200), notes: DataTypes.STRING(1000),
  loggedAt: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW }
});
const SymptomLog = sequelize.define('SymptomLog', {
  id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
  symptom: { type: DataTypes.STRING(80), allowNull: false },
  severity: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1, max: 10 } },
  notes: DataTypes.STRING(1000), loggedAt: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW }
});
const StoolLog = sequelize.define('StoolLog', {
  id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
  bristolType: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1, max: 7 } },
  notes: DataTypes.STRING(1000), loggedAt: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW }
});
const ReminderSetting = sequelize.define('ReminderSetting', {
  id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
  kind: { type: DataTypes.ENUM('meal','water','symptom_log'), allowNull: false },
  label: { type: DataTypes.STRING(100), allowNull: false },
  time: { type: DataTypes.STRING(5), allowNull: false },
  enabled: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
  daysOfWeek: { type: DataTypes.JSON, allowNull: false, defaultValue: [0,1,2,3,4,5,6] }
});
const ChatMessage = sequelize.define('ChatMessage', {
  id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
  role: { type: DataTypes.ENUM('user','assistant'), allowNull: false },
  message: { type: DataTypes.TEXT, allowNull: false }
});
for (const Model of [HealthProfile, MealLog, SymptomLog, StoolLog, ReminderSetting, ChatMessage]) {
  User.hasMany(Model, { foreignKey: { name: 'userId', allowNull: false }, onDelete: 'CASCADE' });
  Model.belongsTo(User, { foreignKey: 'userId' });
}
module.exports = { sequelize, User, HealthProfile, MealLog, SymptomLog, StoolLog, ReminderSetting, ChatMessage };
