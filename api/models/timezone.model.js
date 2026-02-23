const { DataTypes } = require('sequelize');

module.exports = model;

function model(sequelize) {
  const attributes = {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    country: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    time_zone: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    gmt_offset: {
      type: DataTypes.STRING(10),
      allowNull: false,
    },
    display_name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
  };

  const options = {
    tableName: 'time_zones',
    timestamps: false, // No created_at/updated_at columns
  };

  return sequelize.define('TimeZone', attributes, options);
}