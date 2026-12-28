'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class WorkshopRegistration extends Model {}
  WorkshopRegistration.init({
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    email: { type: DataTypes.STRING(254), allowNull: false, unique: true },
    application: { type: DataTypes.JSON, allowNull: false },
    status: { type: DataTypes.STRING(24), allowNull: false, defaultValue: 'pending' },
  }, { sequelize, modelName: 'WorkshopRegistration', tableName: 'workshop_registrations', timestamps: true });
  return WorkshopRegistration;
};
